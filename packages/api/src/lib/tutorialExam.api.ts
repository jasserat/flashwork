import type { TTutorialExamForUser } from "@repo/db";
import { TRes } from "@repo/types";
import { Api, onFailed } from "./settup.api";

// User-safe: returns exam without correct answers. Server should enforce progress gate.
export const axiosGetTutorialExamForUser = async (tutorialId: string) => {
    try {
        return await Api.get<TRes & { result: TTutorialExamForUser }>(
            `/tutorials/${tutorialId}/exam`
        );
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosSubmitTutorialExamAttempt = async (tutorialId: string, answers: any) => {
    try {
        return await Api.post<TRes & { result: any }>(
            `/tutorials/${tutorialId}/exam/attempt`,
            { answers }
        );
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosListMyTutorialExamAttempts = async (tutorialId: string) => {
    try {
        return await Api.get<TRes & { result: any[] }>(`/tutorials/${tutorialId}/exam/attempts`);
    } catch (error) {
        return onFailed(error);
    }
};