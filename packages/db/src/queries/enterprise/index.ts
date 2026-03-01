import { PrismaClient } from "@prisma/client";
import { TCreateEnterpriseInput, TEnterprise, TEnterpriseWithUsers } from "@repo/db";

const prisma = new PrismaClient();

export const getEnterpriseById = async (id: string): Promise<TEnterprise | null> => {
    return prisma.enterprise.findUnique({
        where: { id },
        include: {
            responsables: {
                include: {
                    responsable: true,
                },
            },
            Account: true,
            usersEnterprise: {
                include: {
                    Account: true,
                },
            },
        },
    });
};

export const getAllEnterprises = async (): Promise<TEnterprise[]> => {
    return prisma.enterprise.findMany({
        include: {
            Account: true,
            responsables: {
                include: {
                    responsable: true,
                },
            },
        },
    });
};

export const createEnterprise = async (data: TCreateEnterpriseInput): Promise<TEnterprise> => {
    return prisma.enterprise.create({
        data,
        include: {
            responsables: {
                include: {
                    responsable: true,
                },
            },
            Account: true,
        },
    });
};

export const updateEnterprise = async (
    id: string,
    data: Partial<TCreateEnterpriseInput>
): Promise<TEnterprise> => {
    return prisma.enterprise.update({
        where: { id },
        data,
        include: {
            responsables: {
                include: {
                    responsable: true,
                },
            },
            Account: true,
        },
    });
};

export const updateTipPolicyUrl = async (
    id: string,
    tipPolicyUrl: string
): Promise<TEnterprise> => {
    return prisma.enterprise.update({
        where: { id },
        data: {
            tipPolicyUrl: tipPolicyUrl,
        },
        include: {
            responsables: {
                include: {
                    responsable: true,
                },
            },
            Account: true,
        },
    });
};

export const deleteEnterprise = async (id: string): Promise<TEnterprise> => {
    return prisma.enterprise.delete({
        where: { id },
        include: {
            responsables: {
                include: {
                    responsable: true,
                },
            },
            Account: true,
        },
    });
};

// -----------------------------
// USER ENTERPRISE RELATIONSHIP
// -----------------------------

export const addUserToEnterprise = async (
    userId: string,
    enterpriseId: string
): Promise<{ userId: string; enterpriseId: string; id: string }> => {
    return prisma.userEnterprise.create({
        data: {
            userId,
            enterpriseId,
        },
    });
};

export const removeUserFromEnterprise = async (
    userId: string,
    enterpriseId: string
): Promise<{ count: number }> => {
    return prisma.userEnterprise.deleteMany({
        where: {
            userId,
            enterpriseId,
        },
    });
};

export const getUsersByEnterprise = async (
    enterpriseId: string
): Promise<TEnterpriseWithUsers["usersEnterprise"]> => {
    return prisma.userEnterprise.findMany({
        where: { enterpriseId },
        include: {
            Account: true,
        },
    });
};
export const getEnterprisesByUser = async (userId: string): Promise<TEnterpriseWithUsers[]> => {
    const [asUser, asResponsable] = await Promise.all([
        prisma.userEnterprise.findMany({
            where: { userId },
            include: {
                enterprise: {
                    include: {
                        usersEnterprise: {
                            where: { userId },
                            select: { id: true, userId: true, enterpriseId: true },
                        },
                    },
                },
            },
        }),
        prisma.enterpriseResponsable.findMany({
            where: { responsableId: userId },
            include: {
                enterprise: {
                    include: {
                        usersEnterprise: {
                            select: { id: true, userId: true, enterpriseId: true },
                        },
                    },
                },
            },
        }),
    ]);

    // Merge and deduplicate by enterprise ID
    const allEnterprises = [
        ...asUser.map((u) => u.enterprise),
        ...asResponsable.map((r) => r.enterprise),
    ];
    const unique = new Map<string, TEnterpriseWithUsers>();

    for (const ent of allEnterprises) {
        unique.set(ent.id, ent);
    }

    return Array.from(unique.values());
};

export const isUserInEnterprise = async (
    userId: string,
    enterpriseId: string
): Promise<boolean> => {
    const rel = await prisma.userEnterprise.findFirst({
        where: { userId, enterpriseId },
    });
    return !!rel;
};
