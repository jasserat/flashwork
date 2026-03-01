import { PrismaClient } from "@prisma/client";
import type {
    TAddTemplateToPosteParentInput,
    TCreatePosteParentInput,
    TPosteParent,
    TPosteParentFull,
    TReorderPosteParentTemplatesInput,
    TUpdatePosteParentInput,
} from "../../interfaces";

const prisma = new PrismaClient();

export const listPosteParents = async (enterpriseId?: string): Promise<TPosteParentFull[]> => {
    return prisma.posteParent.findMany({
        where: { enterpriseId: enterpriseId ?? undefined },
        include: {
            postes: true,
            documents: {
                include: { template: true },
                orderBy: { order: "asc" },
            },
        },
        orderBy: { name: "asc" },
    });
};

export const getPosteParentById = async (id: string): Promise<TPosteParentFull | null> => {
    return prisma.posteParent.findUnique({
        where: { id },
        include: {
            postes: true,
            documents: {
                include: { template: true },
                orderBy: { order: "asc" },
            },
        },
    });
};

export const createPosteParent = async (data: TCreatePosteParentInput): Promise<TPosteParent> => {
    return prisma.posteParent.create({
        data: {
            name: data.name,
            description: data.description ?? undefined,
            enterpriseId: data.enterpriseId ?? undefined,
        },
    });
};

export const updatePosteParent = async (
    id: string,
    data: TUpdatePosteParentInput
): Promise<TPosteParent> => {
    return prisma.posteParent.update({
        where: { id },
        data: {
            name: data.name ?? undefined,
            description: data.description ?? undefined,
            enterpriseId: data.enterpriseId ?? undefined,
        },
    });
};

export const deletePosteParent = async (id: string): Promise<TPosteParent> => {
    return prisma.posteParent.delete({ where: { id } });
};

export const addTemplateToPosteParent = async (data: TAddTemplateToPosteParentInput) => {
    return prisma.posteParentDocument.create({
        data: {
            posteParentId: data.posteParentId,
            templateId: data.templateId,
            required: data.required ?? true,
            order: data.order ?? 0,
        },
    });
};

export const removeTemplateFromPosteParent = async (posteParentId: string, templateId: string) => {
    // relies on @@unique([posteParentId, templateId]) in schema
    return prisma.posteParentDocument.delete({
        where: {
            posteParentId_templateId: {
                posteParentId,
                templateId,
            },
        },
    });
};

export const updatePosteParentTemplateLink = async (
    linkId: string,
    data: { required?: boolean; order?: number }
) => {
    return prisma.posteParentDocument.update({
        where: { id: linkId },
        data: {
            required: data.required ?? undefined,
            order: data.order ?? undefined,
        },
    });
};

export const reorderPosteParentTemplates = async (data: TReorderPosteParentTemplatesInput) => {
    return prisma.$transaction(
        data.items.map((it) =>
            prisma.posteParentDocument.update({
                where: { id: it.id },
                data: { order: it.order },
            })
        )
    );
};
