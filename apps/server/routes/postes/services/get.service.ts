import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const listPostesService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { enterpriseId, parentId, search } = req.query as Record<string, string | undefined>;

        const postes = await DB.listPostes({
            enterpriseId: enterpriseId || undefined,
            parentId: parentId || undefined,
            search: search || undefined,
        });

        Res.success(res, postes, 200, "postes");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const getPosteByIdService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const poste = await DB.getPosteById(id);
        if (!poste) {
            Res.failed(res, null, 404, "Poste not found");
            return;
        }
        Res.success(res, poste, 200, "poste");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const countUsersByPosteService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const count = await DB.countUsersByPoste(id);
        Res.success(res, { count }, 200, "users count");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
