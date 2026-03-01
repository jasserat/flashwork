import { PrismaClient } from "@prisma/client";
import {
    TCreateWrittenWarningInput,
    TWrittenWarning,
    TWrittenWarningWithAccount,
} from ".././../interfaces";

const prisma = new PrismaClient();

export const createWrittenWarning = async (
    data: TCreateWrittenWarningInput
): Promise<TWrittenWarning> => {
    return await prisma.writtenWarning.create({
        data,
    });
};

export const getAllWrittenWarnings = async (): Promise<TWrittenWarningWithAccount[]> => {
    return await prisma.writtenWarning.findMany({
        include: {
            account: true,
        },
    });
};

export const getWrittenWarningsByAccount = async (
    accountId: string
): Promise<TWrittenWarning[]> => {
    return await prisma.writtenWarning.findMany({
        where: {
            accountId,
        },
        orderBy: {
            createdAt: "desc",
        },
    });
};

export const deleteWrittenWarning = async (id: string): Promise<TWrittenWarning> => {
    return await prisma.writtenWarning.delete({
        where: { id },
    });
};

export const updateWrittenWarning = async (
    id: string,
    data: Partial<TCreateWrittenWarningInput>
): Promise<TWrittenWarning> => {
    return await prisma.writtenWarning.update({
        where: { id },
        data,
    });
};
