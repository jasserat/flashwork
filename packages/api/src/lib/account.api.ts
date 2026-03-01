import { TAccount, TNotificationSettings, TResponsableWithEnterprise } from "@repo/db";
import {
    TConfirmCode,
    TCreateAccount,
    TLoginAccount,
    TRes,
    TSession,
    TUpdateAccount,
    TUpdateNotification,
    TUpdatePassword,
    TUpdateStatusAccount,
} from "@repo/types";
import { Api, onFailed } from "./settup.api";

/**
 * Logs in a user.
 * POST /account
 */
export const axiosLogin = async (data: TLoginAccount) => {
    try {
        return await Api.post<
            TRes & {
                result: null;
            }
        >("/account", data);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosGetAllResponsablesWithEnterprise = async () => {
    try {
        return await Api.get<
            TRes & {
                result: null;
            }
        >("/account/getAllResponsablesWithEnterprise");
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosupdatePasswordMail = async (data: { code: string; email: string }) => {
    try {
        return await Api.post<
            TRes & {
                result: null;
            }
        >("/account/update/updatePassword/" + data.code, data);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosAllusers = async () => {
    try {
        return await Api.get<
            TRes & {
                result: null;
            }
        >("/account/all");
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosGetResponsableByAccountId = async (accountId: string) => {
    try {
        return await Api.get<
            TRes & {
                result: TResponsableWithEnterprise;
            }
        >(`/account/getResponsablesWithEnterprise/single/${accountId}`);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosdragdropgetAccount = async (accountId: string) => {
    try {
        return await Api.get<
            TRes & {
                result: TResponsableWithEnterprise;
            }
        >(`/account/get/document/${accountId}`);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosUpdateResponsable = async (accountId: string, data: any) => {
    try {
        return await Api.patch<
            TRes & {
                result: null;
            }
        >(`/account/responsable/${accountId}`, data);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Confirms user login with a code.
 * POST /account/confirm
 */
export const axiosConfirmLogin = async (data: TConfirmCode) => {
    try {
        return await Api.post<
            TRes & {
                result: Omit<TAccount, "password">;
            }
        >("/account/confirm", data);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Retrieves the currently logged-in user's profile info.
 * GET /account/getProfileInfo
 */
export const AxiosgetProfileInfo = async () => {
    try {
        return await Api.get<
            TRes & {
                result: Omit<TAccount, "">;
            }
        >("/account/getProfileInfo");
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Retrieves the currently logged-in user's profile info.
 * GET /account/getProfileInfo
 */
export const AxiosgetEmployeesByResponsableId = async () => {
    try {
        return await Api.get<
            TRes & {
                result: Omit<TAccount[], "">;
            }
        >("/account/getEmployeesByResponsableId");
    } catch (error) {
        return onFailed(error);
    }
};
/**
 * Logs out the current user.
 * GET /account/logout
 */
export const axiosLogout = async () => {
    try {
        return await Api.get<Omit<TRes, "result"> & { result: null }>("/account/logout");
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Creates the first SUPER_ADMIN account (open to anyone).
 * POST /account/create/super_admin
 */
export const axiosCreateFirstSuperAdmin = async (data: TCreateAccount) => {
    try {
        return await Api.post<
            TRes & {
                result: Omit<TAccount, "password">;
            }
        >("/account/create/super_admin", {
            ...data,
            role: "SUPER_ADMIN",
        });
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Creates a new admin account.
 * POST /account/create/admin
 * (Requires session & super admin role)
 */
export const axiosCreateAccountByAdmin = async (data: TCreateAccount) => {
    try {
        return await Api.post<
            TRes & {
                result: Omit<TAccount, "password">;
            }
        >("/account/create/admin", data);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Creates a new client account (logged-in user can create clients).
 * POST /account/create
 */
export const axiosCreateClientAccount = async (data: any) => {
    try {
        return await Api.post<
            TRes & {
                result: Omit<TAccount, "password">;
            }
        >("/account/create", data);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Updates the logged-in user's account info.
 * PATCH /account
 * Uploads a file if provided.
 */
export const axiosUpdateAccount = async ({ data, picture }: { data: any; picture?: File }) => {
    try {
        const formData = new FormData();
        formData.append("data", JSON.stringify(data));
        if (picture) {
            formData.append("file", picture);
        }
        return await Api.patch<
            TRes & {
                result: Omit<TAccount, "password">;
            }
        >("/account", formData);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Updates the logged-in user's account info.
 * PATCH /account
 * Uploads a file if provided.
 */
export const axiosupdateAccountPicture = async ({ picture }: { picture?: File }) => {
    try {
        const formData = new FormData();
        if (picture) {
            formData.append("file", picture);
        }
        return await Api.patch<
            TRes & {
                result: Omit<TAccount, "password">;
            }
        >("/account/updatePicture", formData);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Updates the logged-in user's account info.
 * PATCH /account
 * Uploads a file if provided.
 */
export const axiosupdateAccountSpecimenLink = async ({
    userid,
    picture,
}: {
    userid?: string;
    picture?: File;
}) => {
    try {
        const formData = new FormData();
        if (picture) {
            formData.append("file", picture);
        }
        return await Api.patch<
            TRes & {
                result: Omit<TAccount, "password">;
            }
        >(`/account/updateSpecimenLink/${userid}`, formData);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Updates an account (admin/super_admin).
 * PATCH /account/adminUpdate
 */
export const axiosUpdateAccountAdmin = async ({ data }: { data: TUpdateAccount }) => {
    try {
        return await Api.patch<
            TRes & {
                result: Omit<TAccount, "password">;
            }
        >("/account/adminUpdate", data);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosRestrictAccountAdmin = async ({ data }: { data: any }) => {
    try {
        return await Api.patch<
            TRes & {
                result: Omit<TAccount, "password">;
            }
        >("/account/adminUpdate", data);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Fetches session data if user is logged in.
 * GET /account
 */
export const axiosGetSession = async () => {
    try {
        return await Api.get<
            TRes & {
                result: TSession;
            }
        >("/account");
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Updates an account's status by ID (requires session).
 * PATCH /account/:id
 */
export const axiosUpdateAccountStatus = async ({
    user_id,
    ...data
}: TUpdateStatusAccount & { user_id: string }) => {
    try {
        return await Api.patch<
            Omit<TRes, "data"> & {
                result: TAccount;
            }
        >(`/account/${user_id}`, data);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Retrieves the current user's notification settings.
 * GET /account/notification
 */
export const axiosGetNotificationSettings = async () => {
    try {
        return await Api.get<
            Omit<TRes, "result"> & {
                result: TNotificationSettings;
            }
        >("/account/notification");
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Updates the current user's notification settings.
 * PATCH /account/notification
 */
export const axiosUpdateNotificationSettings = async (data: TUpdateNotification) => {
    try {
        return await Api.patch<
            Omit<TRes, "result"> & {
                result: TNotificationSettings;
            }
        >("/account/notification", data);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Updates the current user's password.
 * PATCH /account/password
 */
export const axiosUpdatePassword = async (data: TUpdatePassword) => {
    try {
        return await Api.patch<Omit<TRes, "result"> & { result: null }>("/account/password", data);
    } catch (error) {
        return onFailed(error);
    }
};
/**
 * Updates the current user's password.
 * PATCH /account/password
 */
export const axiosUpdatePasswordService = async (data: { new_password: string; email: string }) => {
    try {
        return await Api.patch<Omit<TRes, "result"> & { result: null }>(
            "/account/passwordService",
            data
        );
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosDeleteResponsable = async (accountId: string) => {
    try {
        return await Api.delete<
            TRes & {
                result: null;
            }
        >(`/account/${accountId}`);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosDeleteUser = async (accountId: string) => {
    try {
        return await Api.delete<
            TRes & {
                result: null;
            }
        >(`/account/user/${accountId}`);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosGetSevenShifts = async (accountId: string) => {
    try {
        return await Api.get<
            TRes & {
                result: null;
            }
        >(`/account/get/enterprise/sevenshift/${accountId}`);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosUpdateSevenShifts = async (data: any) => {
    try {
        return await Api.patch<
            Omit<TRes, "result"> & {
                result: any;
            }
        >(`/account/enterprise/sevenshift/${data.enterpriseId}`, data);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosupdateSevenShiftUserID = async (data: any) => {
    try {
        return await Api.patch<
            Omit<TRes, "result"> & {
                result: any;
            }
        >(`/account/update/sevenshiftupdate`, data);
    } catch (error) {
        return onFailed(error);
    }
};
export const axiosupdateSevenShiftUserIDAdmin = async (data: any) => {
    try {
        return await Api.patch<
            Omit<TRes, "result"> & {
                result: any;
            }
        >(`/account/update/sevenshiftupdate/` + data.id, data);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosGetAllShiftsByUser = async ({
    token,
    companyId,
    start,
    end,
}: {
    token: string;
    companyId: string;
    start: string;
    end: string;
}) => {
    try {
        return await Api.get<
            Omit<TRes, "result"> & {
                result: any;
            }
        >("/account/shifts", {
            params: {
                token,
                companyId,
                start,
                end,
            },
        });
    } catch (error) {
        return onFailed(error);
    }
};
export const axiosGetScheduledShiftByUser = async ({
    token,
    userId,
    companyId,
    gracePeriod = 15,
}: {
    token: string;
    userId: string;
    companyId: string;
    gracePeriod?: number;
}) => {
    try {
        return await Api.get<
            Omit<TRes, "result"> & {
                result: any;
            }
        >("/account/scheduled-shift", {
            params: {
                token,
                userId,
                companyId,
                gracePeriod,
            },
        });
    } catch (error) {
        return onFailed(error);
    }
};
