import { Prisma } from "@prisma/client";

// Basic Enterprise payload
export type TEnterprise = Prisma.EnterpriseGetPayload<{
    include: {
        responsables: true;
        Account: true;
    };
}>;

// Enterprise with related users (via UserEnterprise)
export type TEnterpriseWithUsers = Prisma.EnterpriseGetPayload<{
    include: {
        usersEnterprise: true;
    };
}>;

// Enterprise with Accounts (1:n relation)
export type TEnterpriseWithAccounts = Prisma.EnterpriseGetPayload<{
    include: {
        Account: true;
    };
}>;

// Enterprise with all related content (useful for admin dashboards)
export type TEnterpriseFull = Prisma.EnterpriseGetPayload<{
    include: {
        usersEnterprise: true;
        Account: true;
        documents: true;
        enterpriseNews: true;
        tutorials: true;
        tickets: true;
        picture?: true;
    };
}>;

// Minimal data needed to create an enterprise (can be used with Zod too)
export type TCreateEnterpriseInput = Pick<
    Prisma.EnterpriseCreateInput,
    "name" | "phone" | "email" | "address" | "registrationNumber" | "picture"
>;
