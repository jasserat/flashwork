import { PrismaClient } from "@prisma/client";
import type {
    TCreatePosteInput,
    TPoste,
    TPosteWithParent,
    TUpdatePosteInput,
} from "../../interfaces";

const prisma = new PrismaClient();

export type ListPostesParams = {
    enterpriseId?: string;
    parentId?: string;
    search?: string;
};

export const listPostes = async (params: ListPostesParams = {}): Promise<TPosteWithParent[]> => {
    const { enterpriseId, parentId, search } = params;
    return prisma.poste.findMany({
        where: {
            enterpriseId: enterpriseId ?? undefined,
            parentId: parentId ?? undefined,
            OR: search
                ? [
                      { code: { contains: search, mode: "insensitive" } },
                      { description: { contains: search, mode: "insensitive" } },
                  ]
                : undefined,
        },
        include: { parent: true },
        orderBy: [{ code: "asc" }],
    });
};

export const getPosteById = async (id: string): Promise<TPosteWithParent | null> => {
    return prisma.poste.findUnique({ where: { id }, include: { parent: true } });
};

export const countUsersByPoste = async (posteId: string): Promise<number> => {
    return prisma.account.count({ where: { posteId } });
};

export const createPoste = async (data: TCreatePosteInput): Promise<TPoste> => {
    return prisma.poste.create({
        data: {
            code: data.code,
            description: data.description,
            div: data.div ?? undefined,
            serv: data.serv ?? undefined,
            dept: data.dept ?? undefined,
            sDept: data.sDept ?? undefined,
            enterpriseId: data.enterpriseId ?? undefined,
            parentId: data.parentId ?? undefined,
        },
    });
};

export const updatePoste = async (id: string, data: TUpdatePosteInput): Promise<TPoste> => {
    return prisma.poste.update({
        where: { id },
        data: {
            code: data.code ?? undefined,
            description: data.description ?? undefined,
            div: data.div ?? undefined,
            serv: data.serv ?? undefined,
            dept: data.dept ?? undefined,
            sDept: data.sDept ?? undefined,
            enterpriseId: data.enterpriseId ?? undefined,
            parentId: data.parentId ?? undefined,
        },
    });
};

// NOTE: With onDelete: Restrict on Account.posteId, this will throw if users are still assigned.
export const deletePoste = async (id: string): Promise<TPoste> => {
    return prisma.poste.delete({ where: { id } });
};

// Used by the "delete poste" warning modal to transition users before deletion.
export const transferUsersToPoste = async (fromPosteId: string, toPosteId: string) => {
    return prisma.account.updateMany({
        where: { posteId: fromPosteId },
        data: { posteId: toPosteId },
    });
};

export const setPosteParent = async (posteId: string, parentId: string | null) => {
    return prisma.poste.update({
        where: { id: posteId },
        data: { parentId: parentId ?? null },
    });
};
