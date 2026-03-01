// interfaces/news.ts
import { Prisma } from "@prisma/client";

export type TNews = Prisma.NewsGetPayload<{
    include: { Account: true; enterpriseNews: { include: { enterprise: true } } };
}>;

export type TNewsWithAccount = Prisma.NewsGetPayload<{
    include: { Account: true; enterpriseNews: { include: { enterprise: true } } };
}>;

export type TNewsWithEnterprise = Prisma.NewsGetPayload<{
    include: { enterpriseNews: { include: { enterprise: true } } };
}>;

export type TCreateNewsInput = Pick<
    Prisma.NewsCreateInput,
    "title" | "type" | "state" | "content" | "Account" | "enterpriseNews"
>;

export type TUpdateNewsInput = Pick<Prisma.NewsUpdateInput, "title" | "type" | "state" | "content">;
