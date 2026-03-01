// interfaces/writtenWarnings.ts
import { Prisma } from "@prisma/client";

export type TWrittenWarning = Prisma.WrittenWarningGetPayload<undefined>;

export type TWrittenWarningWithAccount = Prisma.WrittenWarningGetPayload<{
    include: { account: true };
}>;

export type TCreateWrittenWarningInput = Pick<
    Prisma.WrittenWarningCreateInput,
    "title" | "description" | "fileUrl" | "account"
>;

export type TUpdateWrittenWarningInput = Pick<
    Prisma.WrittenWarningUpdateInput,
    "title" | "description" | "fileUrl"
>;
