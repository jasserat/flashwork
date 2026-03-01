import {
    TTicket,
    TTicketWithAccount, // type for creating new tickets
    TUpdateTicketInput,
} from "@repo/db";
import { TRes } from "@repo/types";
import { Api, onFailed } from "./settup.api";

/**
 * Get all tickets.
 * GET /tickets
 */
export const axiosGetAllTickets = async () => {
    try {
        return await Api.get<TRes & { result: TTicket[] }>("/tickets");
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Get a single ticket by ID.
 * GET /tickets/:id
 */
export const axiosGetTicketById = async (id: string) => {
    try {
        return await Api.get<TRes & { result: TTicketWithAccount }>(`/tickets/${id}`);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Update an existing ticket by ID.
 * PATCH /tickets/:id
 */
export const axiosReplayTicket = async (id: string, data: any) => {
    try {
        return await Api.post<TRes & { result: TTicket }>(`/tickets/${id}`, data);
    } catch (error) {
        return onFailed(error);
    }
};
/**
 * Get tickets for the currently logged-in user.
 * GET /tickets/account/me
 */
export const axiosGetMyTickets = async () => {
    try {
        return await Api.get<TRes & { result: TTicket[] }>("/tickets/account/me");
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Get tickets associated with a specific enterprise.
 * GET /tickets/enterprise/:enterpriseId
 */
export const axiosGetTicketsByEnterpriseId = async (enterpriseId: string) => {
    try {
        return await Api.get<TRes & { result: TTicket[] }>(`/tickets/enterprise/${enterpriseId}`);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Create a new ticket (for the currently logged-in user).
 * POST /tickets
 */
export const axiosCreateTicket = async (data: any) => {
    try {
        return await Api.post<TRes & { result: TTicket }>("/tickets", data);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Update an existing ticket by ID.
 * PATCH /tickets/:id
 */
export const axiosUpdateTicket = async (id: string, data: TUpdateTicketInput) => {
    try {
        return await Api.patch<TRes & { result: TTicket }>(`/tickets/${id}`, data);
    } catch (error) {
        return onFailed(error);
    }
};

/**
 * Delete a ticket by ID.
 * DELETE /tickets/:id
 */
export const axiosDeleteTicket = async (id: string) => {
    try {
        return await Api.delete<TRes & { result: TTicket }>(`/tickets/${id}`);
    } catch (error) {
        return onFailed(error);
    }
};
