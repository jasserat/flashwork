import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import { uploadFile } from "../../../utils";
import * as Res from "../../../utils/response";

export const updateTicketService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const file = req.file as Express.Multer.File;
        let fileUrl: string | undefined;

        if (file) {
            const { error, fileUrl: uploadedUrl, errorMessage } = await uploadFile(file);
            if (error) throw new Error(errorMessage);
            fileUrl = uploadedUrl;
        }

        const payload = {
            ...req.body,
            ...(fileUrl && { ticketUrl: fileUrl }), // only include ticketUrl if file uploaded
        };

        const updated = await DB.updateTicket(id, payload);
        Res.success(res, updated, 200, "Ticket mis à jour avec succès.");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
