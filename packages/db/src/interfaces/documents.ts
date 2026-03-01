import { Prisma } from "@prisma/client";

export type TDocument = Prisma.DocumentGetPayload<undefined>;

export type TDocumentWithAccount = Prisma.DocumentGetPayload<{
    include: { Account: true };
}>;

export type TDocumentWithEnterprise = Prisma.DocumentGetPayload<{
    include: { enterprise: true };
}>;

export type TDocumentWithUsers = Prisma.DocumentGetPayload<{
    include: { userDocuments: { include: { Account: true } } };
}>;

export type TCreateDocumentInput = Pick<
    Prisma.DocumentCreateInput,
    "name" | "signNeeded" | "status" | "type" | "url" | "Account" | "enterprise"
>;
export type TUpdateDocumentInput = Pick<
    Prisma.DocumentUpdateInput,
    "name" | "signNeeded" | "status" | "type" | "url" | "Account" | "enterprise"
>;
