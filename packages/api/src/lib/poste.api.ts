import type { TPoste, TPosteParent, TPosteWithParent } from "@repo/db";
import { TRes } from "@repo/types";
import { Api, onFailed } from "./settup.api";

export type ListPostesParams = {
    enterpriseId?: string;
    parentId?: string;
    search?: string;
};

export const axiosListPostes = async (params: ListPostesParams = {}) => {
    try {
        return await Api.get<TRes & { result: TPosteWithParent[] }>("/postes", {
            params,
        });
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosGetPosteById = async (id: string) => {
    try {
        return await Api.get<TRes & { result: TPosteWithParent }>(`/postes/${id}`);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosCountUsersByPoste = async (posteId: string) => {
    try {
        return await Api.get<TRes & { result: number }>(`/postes/${posteId}/users-count`);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosCreatePoste = async (data: any) => {
    try {
        return await Api.post<TRes & { result: TPoste }>("/postes", data);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosUpdatePoste = async (id: string, data: any) => {
    try {
        return await Api.patch<TRes & { result: TPoste }>(`/postes/${id}`, data);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosTransferUsersToPoste = async (fromPosteId: string, toPosteId: string) => {
    try {
        return await Api.post<TRes & { result: any }>(`/postes/${fromPosteId}/transfer-users`, {
            toPosteId,
        });
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosDeletePoste = async (id: string) => {
    try {
        return await Api.delete<TRes & { result: TPoste }>(`/postes/${id}`);
    } catch (error) {
        return onFailed(error);
    }
};

// Convenience: list poste parents (snapshots)
export const axiosListPosteParents = async (enterpriseId?: string) => {
    try {
        return await Api.get<TRes & { result: TPosteParent[] }>("/poste-parents", {
            params: { enterpriseId },
        });
    } catch (error) {
        return onFailed(error);
    }
};
