import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const getTicketByIdService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const ticket = await DB.getTicketById(id);
        if (!ticket) {
            Res.failed(res, null, 404, "Ticket not found");
            return;
        }
        Res.success(res, ticket, 200, "ticket");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const getAllTicketsService = async (_req: TReq, res: Response): Promise<void> => {
    try {
        const tickets = await DB.getAllTickets();
        Res.success(res, tickets, 200, "tickets");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const getTicketsByAccountIdService = async (req: TReq, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            Res.failed(res, null, 400, "User not authenticated");
            return;
        }
        const tickets = await DB.getTicketsByAccountId(req.user.id);
        Res.success(res, tickets, 200, "tickets");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const getTicketsByEnterpriseIdService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { enterpriseId } = req.params;
        const tickets = await DB.getTicketsByEnterpriseId(enterpriseId);
        Res.success(res, tickets, 200, "tickets");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
