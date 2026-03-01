import { TCreateWrittenWarningInput, TUpdateWrittenWarningInput, TWrittenWarning } from "@repo/db";
import { TRes } from "@repo/types";
import { Api, onFailed } from "./settup.api";

export const axiosGetAllWrittenWarnings = async () => {
    try {
        return await Api.get<
            TRes & {
                result: TWrittenWarning[];
            }
        >("/writtenWarnings");
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosGetWrittenWarningsByAccountId = async (accountId: string) => {
    try {
        return await Api.get<
            TRes & {
                result: TWrittenWarning[];
            }
        >(`/writtenWarnings/account/${accountId}`);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosCreateWrittenWarning = async (data: TCreateWrittenWarningInput) => {
    try {
        return await Api.post<
            TRes & {
                result: TWrittenWarning;
            }
        >("/writtenWarnings", data);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosUpdateWrittenWarning = async (id: string, data: TUpdateWrittenWarningInput) => {
    try {
        return await Api.patch<
            TRes & {
                result: TWrittenWarning;
            }
        >(`/writtenWarnings/${id}`, data);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosDeleteWrittenWarning = async (id: string) => {
    try {
        return await Api.delete<
            TRes & {
                result: TWrittenWarning;
            }
        >(`/writtenWarnings/${id}`);
    } catch (error) {
        return onFailed(error);
    }
};
