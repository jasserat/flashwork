import { PrismaClient } from "@prisma/client";
import { TCreateNewsInput, TNews } from "@repo/db";

const prisma = new PrismaClient();

export const getNewsById = async (id: string): Promise<TNews | null> => {
    return prisma.news.findUnique({
        where: { id },
        include: {
            Account: true,
            enterpriseNews: { include: { enterprise: true } },
            recipients: { include: { Account: true } },
        },
    });
};

export const getAllNews = async (): Promise<TNews[]> => {
    return prisma.news.findMany({
        include: {
            Account: { include: { enterprise: true } },
            enterpriseNews: { include: { enterprise: true } },
            recipients: { include: { Account: true } },
        },
    });
};

export const getNewsByAccountId = async (accountId: string): Promise<TNews[]> => {
    return prisma.news.findMany({
        where: {
            OR: [{ AccountId: accountId }, { recipients: { some: { accountId } } }],
        },
        include: {
            Account: true,
            enterpriseNews: { include: { enterprise: true } },
            recipients: { include: { Account: true } },
        },
    });
};

export const getNewsByEnterpriseId = async (
    enterpriseId: string,
    accountId: string,
    role: "RESPONSABLE" | "USER"
): Promise<TNews[]> => {
    const baseInclude = {
        Account: true,
        enterpriseNews: { include: { enterprise: true } },
        recipients: { include: { Account: true } },
    };

    if (role === "RESPONSABLE") {
        return prisma.news.findMany({
            where: {
                OR: [{ recipients: { some: { accountId } } }, { recipients: { none: {} } }],
                AND: [
                    {
                        OR: [{ enterpriseNews: { enterpriseId } }, { enterpriseNews: null }],
                    },
                ],
            },
            include: baseInclude,
        });
    }

    if (role === "USER") {
        return prisma.news.findMany({
            where: {
                OR: [
                    { recipients: { some: { accountId } } }, // news targeted to this user
                    {
                        AND: [
                            { recipients: { none: {} } }, // public news
                            {
                                OR: [
                                    { enterpriseNews: { enterpriseId } },
                                    { enterpriseNews: null }, // public news with no enterprise
                                ],
                            },
                        ],
                    },
                ],
            },
            include: baseInclude,
        });
    }

    return [];
};

export const createNews = async (data: TCreateNewsInput): Promise<TNews> => {
    const { recipientIds, ...rest } = data as any;

    return prisma.news.create({
        data: {
            ...rest,
            recipients: recipientIds?.length
                ? {
                      create: recipientIds.map((id: string) => ({ accountId: id })),
                  }
                : undefined,
        },
        include: {
            Account: true,
            enterpriseNews: { include: { enterprise: true } },
            recipients: { include: { Account: true } },
        },
    });
};

export const updateNews = async (id: string, data: Partial<TCreateNewsInput>): Promise<TNews> => {
    const { recipientIds, ...rest } = data as any;

    if (recipientIds) {
        // Remove old recipients and add new ones
        await prisma.newsRecipient.deleteMany({ where: { newsId: id } });
    }

    return prisma.news.update({
        where: { id },
        data: {
            ...rest,
            ...(recipientIds && {
                recipients: {
                    create: recipientIds.map((id: string) => ({ accountId: id })),
                },
            }),
        },
        include: {
            Account: true,
            enterpriseNews: { include: { enterprise: true } },
            recipients: { include: { Account: true } },
        },
    });
};

export const deleteNews = async (id: string): Promise<TNews> => {
    // Delete dependent relations first
    await prisma.enterpriseNews.deleteMany({ where: { newsId: id } });
    await prisma.newsRecipient.deleteMany({ where: { newsId: id } });

    // Then delete the news itself
    return await prisma.news.delete({
        where: { id },
        include: {
            Account: true,
            enterpriseNews: { include: { enterprise: true } },
            recipients: { include: { Account: true } },
        },
    });
};
