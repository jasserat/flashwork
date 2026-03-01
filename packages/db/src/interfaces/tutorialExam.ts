import { Prisma } from "@prisma/client";

// -------------------------- Tutorial Exam / Assessment -------------------------

export type TTutorialExam = Prisma.TutorialExamGetPayload<undefined>;

export type TTutorialExamFull = Prisma.TutorialExamGetPayload<{
    include: {
        questions: {
            include: { choices: true };
        };
        attempts: true;
        tutorial: true;
    };
}>;

// User-safe exam payload (no isCorrect)
export type TTutorialExamForUser = Prisma.TutorialExamGetPayload<{
    include: {
        questions: {
            include: {
                choices: { select: { id: true; label: true; order: true } };
            };
        };
    };
}>;

export type TTutorialExamAttempt = Prisma.TutorialExamAttemptGetPayload<{
    include: { exam: true; user: true };
}>;

export type TSubmitTutorialExamAttemptInput = {
    tutorialId: string;
    userId: string;
    // map of questionId -> selected choiceIds
    answers: Record<string, string[] | string>;
};
