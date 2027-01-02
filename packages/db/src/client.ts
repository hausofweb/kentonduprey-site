import type { SqlMiddleware } from "@prisma/orm-postgres/family-runtime";
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";

import type { Contract } from "./prisma/contract.d.ts";
import contractJson from "./prisma/contract.json";

export const contract = contractFromJson<Contract>(contractJson);

const statementSql = Symbol("query-log.sql");

// Logs every SQL statement (placeholders only, never bound values) with its
// duration. Vercel keeps console output, and Sentry's
// consoleLoggingIntegration forwards it to Sentry Logs.
/* oxlint-disable require-await -- SqlMiddleware types every hook as returning a promise */
const queryLog: SqlMiddleware = {
  async activityEnded(_activity, result, ctx) {
    if (result.kind !== "statement") {
      return;
    }

    const message = `prisma:query ${String(ctx.state(statementSql).sql)} (${result.latencyMs}ms)`;

    if (result.outcome === "failed") {
      console.warn(`${message} failed`);

      return;
    }

    console.info(message);
  },
  async beforeEncode(plan, ctx) {
    ctx.state(statementSql).sql = plan.sql;
  },
  familyId: "sql",
  name: "query-log",
};
/* oxlint-enable require-await */

const url = process.env.DATABASE_URL;

const createClient = () =>
  postgres({ contract, middleware: [queryLog], ...(url ? { url } : {}) });

declare global {
  var prisma: ReturnType<typeof createClient> | undefined;
}

export const prisma = global.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") {
  global.prisma = prisma;
}
