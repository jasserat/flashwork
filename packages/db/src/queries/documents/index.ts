import { PrismaClient } from "@prisma/client";
import { TCreateDocumentInput, TDocument, TDocumentWithUsers } from "@repo/db";

const prisma = new PrismaClient();

export const getDocumentById = async (id: string): Promise<TDocument | null> => {
    return prisma.document.findUnique({
        where: { id },
    });
};

export const getAllDocuments = async (userid: string): Promise<TDocument[]> => {
    return prisma.document.findMany({
        where: {
            AccountId: userid,
        },
        include: {
            enterprise: {
                include: {
                    responsables: {
                        include: {
                            responsable: true,
                        },
                    },
                },
            },
            Account: true,
        },
    });
};

export const getDocumentsByAccountId = async (accountId: string): Promise<TDocument[]> => {
    return prisma.document.findMany({
        where: { AccountId: accountId },
    });
};

export const getDocumentsByEnterpriseId = async (enterpriseId: string): Promise<TDocument[]> => {
    return prisma.document.findMany({
        where: { enterpriseId },
    });
};

export const createDocument = async (data: TCreateDocumentInput): Promise<TDocument> => {
    return prisma.document.create({
        data,
    });
};

export const updateDocument = async (
    id: string,
    data: Partial<TCreateDocumentInput>
): Promise<TDocument> => {
    return prisma.document.update({
        where: { id },
        data,
    });
};

export const deleteDocument = async (id: string): Promise<TDocument> => {
    return prisma.document.delete({
        where: { id },
    });
};

export const getUsersForDocument = async (
    documentId: string
): Promise<TDocumentWithUsers["userDocuments"]> => {
    return prisma.userDocument.findMany({
        where: { documentId },
        include: {
            Account: true,
        },
    });
};
