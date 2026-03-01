import { PrismaClient } from "@prisma/client";
import { TCreateTutorialInput, TTutorial } from "@repo/db";
import {
    TCreateTutorialWithFilesInput,
    TCreateUserProgressInput,
    TUserTutorialProgress,
} from ".././../interfaces";

const prisma = new PrismaClient();

export const getTutorialById = async (id: string): Promise<TTutorial | null> => {
    return prisma.tutorial.findUnique({
        where: { id },
        include: {
            files: true, // Includes TutoFiles[]
        },
    });
};

export const getAllTutorials = async (): Promise<TTutorial[]> => {
    return prisma.tutorial.findMany({
        include: {
            files: true, // Includes TutoFiles[]
        },
    });
};

export const getTutorialsByEnterpriseId = async (enterpriseId?: string): Promise<TTutorial[]> => {
    return prisma.tutorial.findMany({
        where: {
            OR: enterpriseId
                ? [{ enterpriseId }, { enterpriseId: null }]
                : [{ enterpriseId: null }], // Ensure no null values in the array
        },
        include: {
            files: true,
        },
    });
};

export const createTutorial = async (data: TCreateTutorialWithFilesInput): Promise<TTutorial> => {
    const { files, ...tutorialData } = data;
    return prisma.tutorial.create({
        data: {
            ...tutorialData,
            files: {
                create: files.map((file) => ({
                    link: file.link,
                    title: file.title,
                })),
            },
        },
    });
};

export const updateTutorial = async (
    id: string,
    data: Partial<TCreateTutorialInput>
): Promise<TTutorial> => {
    return prisma.tutorial.update({
        where: { id },
        data,
    });
};

export const userProgressionAll = async (): Promise<TUserTutorialProgress[]> => {
    return prisma.userTutorialProgress.findMany({
        include: {
            user: true,
            tutorial: {
                include: {
                    files: true,
                },
            },
        },
    });
};

export const userProgressionself = async (id: string): Promise<TUserTutorialProgress[]> => {
    return prisma.userTutorialProgress.findMany({
        where: {
            userId: id,
        },
        include: {
            user: true,
            tutorial: {
                include: {
                    files: true,
                },
            },
        },
    });
};

export const enterpriseUserProgression = async (enterpriseId: string): Promise<any[]> => {
    return await prisma.userTutorialProgress.findMany({
        where: {
            user: {
                enterpriseId: enterpriseId,
            },
        },
        include: {
            user: true,
            tutorial: {
                include: {
                    files: true,
                },
            },
        },
    });
};

export const deleteTutorial = async (id: string): Promise<TTutorial> => {
    return prisma.tutorial.delete({ where: { id } });
};

export const getTutorialFiles = async (tutorialId: string) => {
    return prisma.tutoFiles.findMany({ where: { tutorialId } });
};

export const getTutorialStatus = async (tutorialId: string) => {
    return prisma.tutorialStatus.findUnique({ where: { tutorialId } });
};

export const UserCreateTutorialProgress = async (data: TCreateUserProgressInput): Promise<any> => {
    return await prisma.userTutorialProgress.create({
        data: {
            user: { connect: { id: data.userId } },
            tutorial: { connect: { id: data.tutorialId } },
            progress: data.progress,
            completed: data.completed,
        },
    });
};

export const UserUpdateTutorialProgress = async (data: TCreateUserProgressInput): Promise<any> => {
    return await prisma.userTutorialProgress.update({
        where: {
            userId_tutorialId: {
                userId: data.userId,
                tutorialId: data.tutorialId,
            },
        },
        data: {
            progress: data.progress,
            completed: data.completed,
        },
    });
};

export const userprogressionbyid = async (
    userId: string,
    tutorialId: string
): Promise<TUserTutorialProgress | null> => {
    return await prisma.userTutorialProgress.findFirst({
        where: { userId, tutorialId },
        include: {
            user: true,
            tutorial: {
                include: {
                    files: true,
                },
            },
        },
    });
};
