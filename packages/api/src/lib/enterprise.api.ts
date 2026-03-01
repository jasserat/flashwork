import {
    TAccount,
    TCreateEnterpriseInput,
    // Adjust these imports to your actual data models/types
    TEnterprise,
} from "@repo/db";
import { TRes } from "@repo/types";
import { Api, onFailed } from "./settup.api";

/**
 * Fetch all enterprises.
 * GET /enterprise
 */
export const axiosGetAllEnterprises = async () => {
    try {
        return await Api.get<TRes & { result: TEnterprise[] }>("/enterprise");
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Fetch an enterprise by ID.
 * GET /enterprise/:id
 */
export const axiosGetEnterpriseById = async (id: string) => {
    try {
        return await Api.get<TRes & { result: TEnterprise }>(`/enterprise/${id}`);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Fetch enterprises associated with the currently logged-in user.
 * GET /enterprise/user/me
 */
export const axiosGetEnterprisesByUser = async () => {
    try {
        return await Api.get<TRes & { result: TEnterprise[] }>("/enterprise/user/me");
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Fetch all users associated with a given enterprise.
 * GET /enterprise/:id/users
 */
export const axiosGetUsersByEnterprise = async (id: string) => {
    try {
        return await Api.get<
            TRes & {
                result: TAccount[]; // or TEnterpriseWithUsers, depending on your service
            }
        >(`/enterprise/${id}/users`);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Check if the currently logged-in user is in a given enterprise.
 * GET /enterprise/:id/membership
 */
export const axiosIsUserInEnterprise = async (id: string) => {
    try {
        return await Api.get<
            TRes & {
                // e.g. { result: { isMember: boolean } }
                // or { result: TMembershipResponse }
                result: boolean;
            }
        >(`/enterprise/${id}/membership`);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Create a new enterprise (super admin only).
 * POST /enterprise
 */
export const axiosCreateEnterprise = async (data: TCreateEnterpriseInput) => {
    try {
        return await Api.post<TRes & { result: TEnterprise }>("/enterprise", data);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Update an enterprise by ID (super admin only).
 * PATCH /enterprise/:id
 */
export const axiosUpdateEnterprise = async (id: string, data: TCreateEnterpriseInput) => {
    try {
        return await Api.patch<TRes & { result: TEnterprise }>(`/enterprise/${id}`, data);
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosupdateTipPolicyUrl = async ({ id, data }: { id: string; data: FormData }) => {
    try {
        return await Api.patch<TRes & { result: TEnterprise[] }>(
            `/enterprise/TipPolicyUrl/${id}`,
            data
        );
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Delete an enterprise by ID (super admin only).
 * DELETE /enterprise/:id
 */
export const axiosDeleteEnterprise = async (id: string) => {
    try {
        return await Api.delete<TRes & { result: TEnterprise }>(`/enterprise/${id}`);
    } catch (error) {
        return onFailed(error);
    }
};
