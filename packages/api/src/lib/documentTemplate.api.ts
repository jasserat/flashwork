import type { TDocumentTemplate } from "@repo/db";
import { TRes } from "@repo/types";
import { Api, onFailed } from "./settup.api";

export const axiosGetDocumentTemplateById = async (id: string) => {
    try {
        return await Api.get<TRes & { result: TDocumentTemplate }>(`/document-templates/${id}`);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosCreateDocumentTemplate = async (data: any) => {
    try {
        return await Api.post<TRes & { result: TDocumentTemplate }>("/document-templates", data);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosUpdateDocumentTemplate = async (id: string, data: any) => {
    try {
        return await Api.patch<TRes & { result: TDocumentTemplate }>(`/document-templates/${id}`, data);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosDeleteDocumentTemplate = async (id: string) => {
    try {
        return await Api.delete<TRes & { result: TDocumentTemplate }>(`/document-templates/${id}`);
    } catch (error) {
        return onFailed(error);
    }
};
