import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const updatePosteService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { code, description, div, serv, dept, sDept, enterpriseId, parentId } = req.body || {};

        const poste = await DB.updatePoste(id, {
            ...(code !== undefined ? { code } : {}),
            ...(description !== undefined ? { description } : {}),
            ...(div !== undefined ? { div } : {}),
            ...(serv !== undefined ? { serv } : {}),
            ...(dept !== undefined ? { dept } : {}),
            ...(sDept !== undefined ? { sDept } : {}),
            ...(enterpriseId !== undefined ? { enterpriseId } : {}),
            ...(parentId !== undefined ? { parentId } : {}),
        });

        Res.success(res, poste, 200, "poste updated");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const setPosteParentService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { parentId } = req.body || {};

        if (!parentId) {
            Res.failed(res, null, 400, "parentId is required");
            return;
        }

        const poste = await DB.setPosteParent(  id, parentId );
        Res.success(res, poste, 200, "poste parent set");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
