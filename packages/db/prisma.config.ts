import {
  defineConfig as orm,
  postgres15,
  postgresDriver,
  prisma7Schema,
} from "@prisma/orm-postgres/config";
import { config } from "dotenv";
import { definePrismaConfig } from "prisma/config";

config({ path: [".env.local", ".env"] });

const url = process.env.DATABASE_URL;

export default definePrismaConfig({
  orm: orm({
    contract: prisma7Schema("prisma/schema.prisma", {
      requiredCapabilities: [...postgres15, ...postgresDriver],
    }),
    db: url ? { connection: url } : {},
    output: "src/prisma",
  }),
});
