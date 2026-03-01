import { Prisma } from "@prisma/client"; // ✅ Best practice

export type TCode = Prisma.CodesGetPayload<undefined>;
