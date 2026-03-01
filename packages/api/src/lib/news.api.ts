import {
    TNews, // e.g., data for creating news
    TUpdateNewsInput,
} from "@repo/db";
import { TRes } from "@repo/types";
import { Api, onFailed } from "./settup.api";

/**
 * Get all news items.
 * GET /news
 */
export const axiosGetAllNews = async () => {
    try {
        return await Api.get<TRes & { result: TNews[] }>("/news");
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Get a single news item by ID.
 * GET /news/:id
 */
export const axiosGetNewsById = async (id: string) => {
    try {
        return await Api.get<TRes & { result: TNews }>(`/news/${id}`);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Get all news items for the currently logged-in user.
 * GET /news/account/me
 */
export const axiosGetMyNews = async () => {
    try {
        return await Api.get<TRes & { result: TNews[] }>("/news/account/me");
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Get news items for a specific enterprise.
 * GET /news/enterprise/:enterpriseId
 */
export const axiosGetNewsByEnterpriseId = async (enterpriseId: string) => {
    try {
        return await Api.get<TRes & { result: TNews[] }>(`/news/enterprise/${enterpriseId}`);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Get news items for a specific enterprise.
 * GET /news/enterprise/:enterpriseId
 */
export const axiosGetNewsBySuperAdmin = async () => {
    try {
        return await Api.get<TRes & { result: TNews[] }>(`/news`);
    } catch (error) {
        return onFailed(error);
    }
};
/**
 * Create a new news item.
 * POST /news
 */
export const axiosCreateNews = async (data: any) => {
    try {
        return await Api.post<TRes & { result: TNews }>("/news", data);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Update an existing news item by ID.
 * PATCH /news/:id
 */
export const axiosUpdateNews = async (id: string, data: TUpdateNewsInput) => {
    try {
        return await Api.patch<TRes & { result: TNews }>(`/news/${id}`, data);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Delete a news item by ID.
 * DELETE /news/:id
 */
export const axiosDeleteNews = async (id: string) => {
    try {
        return await Api.delete<TRes & { result: TNews }>(`/news/${id}`);
    } catch (error) {
        return onFailed(error);
    }
};
