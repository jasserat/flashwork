import { PrismaClient } from "@prisma/client";
import type {
    TCreateDocumentTemplateInput,
    TDocumentTemplate,
    TUpdateDocumentTemplateInput,
} from "../../interfaces";

const prisma = new PrismaClient();

export type ListDocumentTemplatesParams = {
    type?: any;
    language?: any;
    search?: string;
};

export const listDocumentTemplates = async (
    params: ListDocumentTemplatesParams = {}
): Promise<TDocumentTemplate[]> => {
    const { type, language, search } = params;
    return prisma.documentTemplate.findMany({
        where: {
            type: type ?? undefined,
            language: language ?? undefined,
            OR: search
                ? [
                      { name: { contains: search, mode: "insensitive" } },
                      { url: { contains: search, mode: "insensitive" } },
                  ]
                : undefined,
        },
        orderBy: [{ name: "asc" }],
    });
};

export const getDocumentTemplateById = async (id: string): Promise<TDocumentTemplate | null> => {
    return prisma.documentTemplate.findUnique({ where: { id } });
};

export const createDocumentTemplate = async (
    data: TCreateDocumentTemplateInput
): Promise<TDocumentTemplate> => {
    return prisma.documentTemplate.create({
        data: {
            name: data.name,
            type: data.type,
            language: data.language ?? undefined,
            url: data.url ?? undefined,
        },
    });
};

export const updateDocumentTemplate = async (
    id: string,
    data: TUpdateDocumentTemplateInput
): Promise<TDocumentTemplate> => {
    return prisma.documentTemplate.update({
        where: { id },
        data: {
            name: data.name ?? undefined,
            type: data.type ?? undefined,
            language: data.language ?? undefined,
            url: data.url ?? undefined,
        },
    });
};

export const deleteDocumentTemplate = async (id: string): Promise<TDocumentTemplate> => {
    return prisma.documentTemplate.delete({ where: { id } });
};
