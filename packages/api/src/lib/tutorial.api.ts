import {
    TCreateUserProgressInput, // Type for user tutorial progress
    TEnterpriseUserProgress,
    TTutorial, // Type for creating new tutorials
    TUpdateTutorialInput, // Type for updating tutorials
    TUserTutorialProgress,
} from "@repo/db";
import { TRes } from "@repo/types";
import { Api, onFailed } from "./settup.api";

/**
 * Fetch all tutorials.
 * GET /tutorial
 */
export const axiosGetAllTutorials = async () => {
    try {
        return await Api.get<TRes & { result: TTutorial[] }>("/tutorial");
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Fetch a tutorial by its ID.
 * GET /tutorial/:id
 */
export const axiosGetTutorialById = async (id: string) => {
    try {
        return await Api.get<TRes & { result: TTutorial }>(`/tutorial/enterprise/${id}`);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Fetch tutorials by an enterprise ID.
 * GET /tutorial/enterprise/:enterpriseId
 */
export const axiosGetTutorialsByEnterpriseId = async (enterpriseId: string) => {
    try {
        return await Api.get<TRes & { result: TTutorial[] }>(
            `/tutorial/enterprise/${enterpriseId}`
        );
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Create a new tutorial (requires session).
 * POST /tutorial
 */
export const axiosCreateTutorial = async (data: any) => {
    try {
        return await Api.post<TRes & { result: TTutorial }>("/tutorial", data);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Update an existing tutorial by ID (requires session).
 * PATCH /tutorial/:id
 */
export const axiosUpdateTutorial = async (id: string, data: TUpdateTutorialInput) => {
    try {
        return await Api.patch<TRes & { result: TTutorial }>(`/tutorial/${id}`, data);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Delete a tutorial by ID (requires session).
 * DELETE /tutorial/:id
 */
export const axiosDeleteTutorial = async (id: string) => {
    try {
        return await Api.delete<TRes & { result: TTutorial }>(`/tutorial/${id}`);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Fetch tutorial progress of a specific user.
 * GET /tutorial/prog/user/:id
 */
export const axiosGetUserTutorialProgress = async (id: string) => {
    try {
        return await Api.get<TRes & { result: TUserTutorialProgress[] }>(`/tutorial/user/${id}`);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Fetch tutorial progress of all users in an enterprise.
 * GET /tutorial/prog/enterprise/prog/:enterpriseId
 */
export const axiosGetEnterpriseUserTutorialProgress = async (enterpriseId: string) => {
    try {
        return await Api.get<TRes & { result: TEnterpriseUserProgress[] }>(
            `/tutorial/enterprise/prog/${enterpriseId}`
        );
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Fetch tutorial progress of all users.
 * GET /tutorial/prog/
 */
export const axiosGetAllUserTutorialProgress = async () => {
    try {
        return await Api.get<TRes & { result: TUserTutorialProgress[] }>("/tutorial/prog/all");
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Create a new user tutorial progress record.
 * POST /tutorial/prog/
 */
export const axiosCreateUserTutorialProgress = async (data: TCreateUserProgressInput) => {
    try {
        return await Api.post<TRes & { result: TUserTutorialProgress }>("/tutorial/prog/", data);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Update an existing user tutorial progress record.
 * PATCH /tutorial/prog/
 */
export const axiosUpdateUserTutorialProgress = async (data: TCreateUserProgressInput) => {
    try {
        return await Api.patch<TRes & { result: TUserTutorialProgress }>("/tutorial/", data);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Update a user tutorial progress record by ID.
 * PATCH /tutorial/prog/:id
 */
export const axiosUpdateUserTutorialProgressById = async (
    id: string,
    data: TCreateUserProgressInput
) => {
    try {
        return await Api.patch<TRes & { result: TUserTutorialProgress }>(
            `/tutorial/prog/${id}`,
            data
        );
    } catch (error) {
        return onFailed(error);
    }
};
