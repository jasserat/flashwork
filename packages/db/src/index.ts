import type { Prisma, Role } from "@prisma/client";
import { PrismaClient } from "@prisma/client";
export * as P from "@prisma/client";
export * from "./interfaces";
export * from "./queries";
export type { Prisma, Role };
const prisma = new PrismaClient();
export default prisma;
