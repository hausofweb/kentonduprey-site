import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";

import type { Contract } from "./prisma/contract.d.ts";
import contractJson from "./prisma/contract.json";

export const contract = contractFromJson<Contract>(contractJson);

const url = process.env.DATABASE_URL;

const createClient = () => postgres({ contract, ...(url ? { url } : {}) });

declare global {
  var prisma: ReturnType<typeof createClient> | undefined;
}

export const prisma = global.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") {
  global.prisma = prisma;
}
