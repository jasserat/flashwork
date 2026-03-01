import type { TDocumentTemplate, TPosteParentFull } from "@repo/db";
import { TRes } from "@repo/types";
import { Api, onFailed } from "./settup.api";

export const axiosGetPosteParentById = async (id: string) => {
    try {
        return await Api.get<TRes & { result: TPosteParentFull }>(`/poste-parents/${id}`);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosListPosteParentsFull = async (enterpriseId?: string) => {
    try {
        return await Api.get<TRes & { result: TPosteParentFull[] }>("/poste-parents", {
            params: { enterpriseId },
        });
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosCreatePosteParent = async (data: any) => {
    try {
        return await Api.post<TRes & { result: any }>("/poste-parents", data);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosUpdatePosteParent = async (id: string, data: any) => {
    try {
        return await Api.patch<TRes & { result: any }>(`/poste-parents/${id}`, data);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosDeletePosteParent = async (id: string) => {
    try {
        return await Api.delete<TRes & { result: any }>(`/poste-parents/${id}`);
    } catch (error) {
        return onFailed(error);
    }
};

// Templates list
export const axiosListDocumentTemplates = async (params: any = {}) => {
    try {
        return await Api.get<TRes & { result: TDocumentTemplate[] }>("/document-templates", {
            params,
        });
    } catch (error) {
        return onFailed(error);
    }
};

// Manage parent->template links
export const axiosAddTemplateToPosteParent = async (posteParentId: string, data: any) => {
    try {
        return await Api.post<TRes & { result: any }>(
            `/poste-parents/${posteParentId}/templates`,
            data
        );
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosRemoveTemplateFromPosteParent = async (
    posteParentId: string,
    templateId: string
) => {
    try {
        return await Api.delete<TRes & { result: any }>(
            `/poste-parents/${posteParentId}/templates/${templateId}`
        );
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosReorderPosteParentTemplates = async (posteParentId: string, items: any[]) => {
    try {
        return await Api.patch<TRes & { result: any }>(
            `/poste-parents/${posteParentId}/templates/reorder`,
            { items }
        );
    } catch (error) {
        return onFailed(error);
    }
};
