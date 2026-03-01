import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import { uploadFile } from "../../../utils";
import * as Res from "../../../utils/response";
import { smtp } from "../../../utils/smtp";
import { ReplyEmailTemplate } from "./email-template";
export const createTicketService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const body = req.body as DB.TCreateTicketInput;
        const file = req.file as Express.Multer.File;
        let fileUrl: string | undefined;

        if (file) {
            const { error, fileUrl: uploadedUrl, errorMessage } = await uploadFile(file);
            if (error) throw new Error(errorMessage);
            fileUrl = uploadedUrl;
        }

        const ticket = await DB.createTicket({
            ...body,
            ticketUrl: fileUrl, // ✅ Correct field name
        });

        Res.success(res, ticket, 201, "Ticket créé avec succès !");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const ReplayTicketService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const data = req.body;
        const updated = await DB.updateTicket(id, req.body);

        await smtp.sendMail({
            from: "Flash Work <sk@growthlabm.com>",
            to: updated?.Account?.email,
            subject: `Flash Word - Réponse au ticket`,
            text: "Compte pour le site web Flash Work",
            html: ReplyEmailTemplate({
                name: updated?.Account?.name || "Utilisateur",

                content: data.content,
                url: `https://staged.flashwork.ca/tickets/details/${id}`,
            }),
        });
        Res.success(res, "", 200, "ticket updated");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
