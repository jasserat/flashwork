import { TDocument, TDocumentWithUsers, TUpdateDocumentInput } from "@repo/db";
import { TRes } from "@repo/types";
import { Api, onFailed } from "./settup.api";

/**
 * Fetch all documents.
 * GET /documents
 */
export const axiosGetAllDocuments = async (userId:string) => {
    try {
        return await Api.get<TRes & { result: TDocument[] }>(`/documents/all/${userId}`);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Fetch a single document by ID.
 * GET /documents/:id
 */
export const axiosGetDocumentById = async (id: string) => {
    try {
        return await Api.get<TRes & { result: TDocument }>(`/documents/${id}`);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Fetch documents for the currently logged-in user.
 * GET /documents/account/me
 */
export const axiosGetMyDocuments = async () => {
    try {
        return await Api.get<TRes & { result: TDocument[] }>("/documents/account/me");
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Fetch all documents for a given enterprise ID.
 * GET /documents/enterprise/:enterpriseId
 */
export const axiosGetDocumentsByEnterpriseId = async (enterpriseId: string) => {
    try {
        return await Api.get<TRes & { result: TDocument[] }>(
            `/documents/enterprise/${enterpriseId}`
        );
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Fetch users (or user-related info) for a specific document ID.
 * GET /documents/:id/users
 */
export const axiosGetUsersForDocument = async (id: string) => {
    try {
        return await Api.get<
            TRes & {
                // Adjust to match what your service actually returns,
                // e.g., TDocumentWithUsers[] or TUser[] or ...
                result: TDocumentWithUsers;
            }
        >(`/documents/${id}/users`);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Create a new document.
 * POST /documents
 */
export const axiosCreateDocument = async (data: any) => {
    try {
        return await Api.post<TRes & { result: TDocument }>("/documents", data);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Update a document by ID.
 * PATCH /documents/:id
 *
 * @param id  The document ID
 * @param data Partial or full document data to update
 */
export const axiosUpdateDocument = async (id: string, data: Partial<TUpdateDocumentInput>) => {
    try {
        return await Api.patch<TRes & { result: TDocument }>(`/documents/${id}`, data);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Delete a document by ID.
 * DELETE /documents/:id
 *
 * @param id  The document ID
 */
export const axiosDeleteDocument = async (id: string) => {
    try {
        return await Api.delete<TRes & { result: TDocument }>(`/documents/${id}`);
    } catch (error) {
        return onFailed(error);
    }
};
