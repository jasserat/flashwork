// interfaces/tutorials.ts
import { Prisma } from "@prisma/client";

export type TTutorial = Prisma.TutorialGetPayload<undefined>;

export type TTutorialWithEnterprise = Prisma.TutorialGetPayload<{
    include: { enterprise: true };
}>;

export type TTutorialWithFiles = Prisma.TutorialGetPayload<{
    include: { files: true };
}>;

export type TTutorialWithStatus = Prisma.TutorialGetPayload<{
    include: { tutorialStatus: true };
}>;

export type TTutorialFull = Prisma.TutorialGetPayload<{
    include: {
        enterprise: true;
        files: true;
        tutorialStatus: true;
    };
}>;

export type TCreateTutorialInput = Pick<
    Prisma.TutorialCreateInput,
    "link" | "title" | "desc" | "enterprise" | "files" | "tutorialStatus"
>;

export type TUpdateTutorialInput = Pick<
    Prisma.TutorialUpdateInput,
    "link" | "title" | "desc" | "enterprise" | "files" | "tutorialStatus"
>;

export type TUserTutorialProgress = Prisma.UserTutorialProgressGetPayload<{
    include: {
        user: true;
        tutorial: true;
    };
}>;

export type TEnterpriseUserProgress = Prisma.AccountGetPayload<{
    include: {
        UserTutorialProgress: {
            include: {
                user: true;
                tutorial: true;
            };
        };
    };
}>;

export type TCreateUserTutorialProgressInput = Pick<
    Prisma.UserTutorialProgressCreateInput,
    "user" | "tutorial" | "progress" | "completed"
>;

export type TUpdateUserTutorialProgressInput = Pick<
    Prisma.UserTutorialProgressUpdateInput,
    "progress" | "completed"
>;

export type TCreateTutorialWithFilesInput = {
    link: string;
    title: string;
    desc: string;
    enterpriseId?: string;
    files: {
        link: string;
        title: string;
    }[];
    status: number;
};
export type TCreateUserProgressInput = {
    userId: string;
    tutorialId: string;
    progress?: number;
    completed?: boolean;
};

export type TUpdateUserProgressInput = {
    userId: string;
    tutorialId: string;
    progress?: number;
    completed?: boolean;
};
