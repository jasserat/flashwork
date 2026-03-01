import { PrismaClient } from "@prisma/client";
import type {
    TSubmitTutorialExamAttemptInput,
    TTutorialExamForUser,
    TTutorialExamFull,
} from "../../interfaces";

const prisma = new PrismaClient();

export const getTutorialExamFullByTutorialId = async (
    tutorialId: string
): Promise<TTutorialExamFull | null> => {
    return prisma.tutorialExam.findUnique({
        where: { tutorialId },
        include: {
            tutorial: true,
            questions: {
                orderBy: { order: "asc" },
                include: { choices: { orderBy: { order: "asc" } } },
            },
            attempts: true,
        },
    });
};

export const getTutorialExamForUser = async (
    tutorialId: string,
    userId: string
): Promise<TTutorialExamForUser | null> => {
    // Enforce: tutorial progress must be 100% before returning the exam.
    const prog = await prisma.userTutorialProgress.findUnique({
        where: { userId_tutorialId: { userId, tutorialId } },
        select: { progress: true },
    });

    if (!prog || (prog.progress ?? 0) < 100) return null;

    return prisma.tutorialExam.findUnique({
        where: { tutorialId },
        include: {
            questions: {
                orderBy: { order: "asc" },
                include: {
                    choices: {
                        orderBy: { order: "asc" },
                        select: { id: true, label: true, order: true },
                    },
                },
            },
        },
    });
};

export const upsertTutorialExam = async (tutorialId: string, data: any) => {
    // data is expected to contain: title, description?, passScore?, isActive?, questions[]
    // For full typing, define a Zod schema in your server layer.
    return prisma.tutorialExam.upsert({
        where: { tutorialId },
        create: {
            tutorialId,
            title: data.title,
            description: data.description ?? undefined,
            passScore: data.passScore ?? 70,
            isActive: data.isActive ?? true,
            questions: {
                create: (data.questions ?? []).map((q: any, idx: number) => ({
                    prompt: q.prompt,
                    order: q.order ?? idx,
                    multiple: q.multiple ?? false,
                    choices: {
                        create: (q.choices ?? []).map((c: any, cIdx: number) => ({
                            label: c.label,
                            order: c.order ?? cIdx,
                            isCorrect: !!c.isCorrect,
                        })),
                    },
                })),
            },
        },
        update: {
            title: data.title ?? undefined,
            description: data.description ?? undefined,
            passScore: data.passScore ?? undefined,
            isActive: data.isActive ?? undefined,
            // For update, the safest approach is: delete existing questions and recreate.
            // (You can optimize later with per-question updates.)
            questions: {
                deleteMany: {},
                create: (data.questions ?? []).map((q: any, idx: number) => ({
                    prompt: q.prompt,
                    order: q.order ?? idx,
                    multiple: q.multiple ?? false,
                    choices: {
                        create: (q.choices ?? []).map((c: any, cIdx: number) => ({
                            label: c.label,
                            order: c.order ?? cIdx,
                            isCorrect: !!c.isCorrect,
                        })),
                    },
                })),
            },
        },
        include: {
            questions: { include: { choices: true }, orderBy: { order: "asc" } },
        },
    });
};

export const deleteTutorialExam = async (tutorialId: string) => {
    return prisma.tutorialExam.delete({ where: { tutorialId } });
};

function normalizeAnswer(v: string[] | string | undefined): string[] {
    if (!v) return [];
    return Array.isArray(v) ? v : [v];
}

export const submitTutorialExamAttempt = async (input: TSubmitTutorialExamAttemptInput) => {
    const { tutorialId, userId, answers } = input;

    // 1) Progress gate
    const prog = await prisma.userTutorialProgress.findUnique({
        where: { userId_tutorialId: { userId, tutorialId } },
        select: { progress: true },
    });
    if (!prog || (prog.progress ?? 0) < 100) {
        throw new Error("TUTORIAL_NOT_COMPLETED");
    }

    // 2) Load exam with correct answers
    const exam = await prisma.tutorialExam.findUnique({
        where: { tutorialId },
        include: {
            questions: {
                include: { choices: true },
            },
        },
    });
    if (!exam) throw new Error("EXAM_NOT_FOUND");

    // 3) Compute score
    const total = exam.questions.length;
    if (total === 0) {
        // no questions => auto pass
        return prisma.tutorialExamAttempt.create({
            data: {
                examId: exam.id,
                userId,
                score: 100,
                passed: true,
                answers: answers as any,
            },
        });
    }

    let correctCount = 0;
    for (const q of exam.questions) {
        const selected = new Set(normalizeAnswer(answers?.[q.id] as any));
        const correct = q.choices.filter((c) => c.isCorrect).map((c) => c.id);
        const correctSet = new Set(correct);

        // exact match required (for both single and multiple)
        const isExact =
            selected.size === correctSet.size &&
            [...selected].every((id) => correctSet.has(id));
        if (isExact) correctCount += 1;
    }

    const score = Math.round((correctCount / total) * 100);
    const passed = score >= (exam.passScore ?? 70);

    // 4) Save attempt
    return prisma.tutorialExamAttempt.create({
        data: {
            examId: exam.id,
            userId,
            score,
            passed,
            answers: answers as any,
        },
    });
};

export const listMyExamAttempts = async (tutorialId: string, userId: string) => {
    const exam = await prisma.tutorialExam.findUnique({ where: { tutorialId }, select: { id: true } });
    if (!exam) return [];
    return prisma.tutorialExamAttempt.findMany({
        where: { examId: exam.id, userId },
        orderBy: { createdAt: "desc" },
    });
};
