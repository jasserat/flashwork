import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const deletePosteService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const deleted = await DB.deletePoste(id);
        Res.success(res, deleted, 200, "poste deleted");
    } catch (error: any) {
        // If a Poste is still referenced by accounts, DB should block delete (onDelete: Restrict)
        const msg = typeof error?.message === "string" ? error.message : "";
        if (msg.includes("Foreign key constraint") || msg.includes("P2003")) {
            Res.failed(res, null, 409, "Impossible de supprimer ce poste: des employés y sont assignés. Veuillez transférer les employés vers un autre poste.");
            return;
        }
        Res.failed(res, null, undefined, undefined, error);
    }
};
