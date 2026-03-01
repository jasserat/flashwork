import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const createPosteService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { code, description, div, serv, dept, sDept, enterpriseId, parentId } = req.body || {};

        if (!code || !description) {
            Res.failed(res, null, 400, "code and description are required");
            return;
        }

        const poste = await DB.createPoste({
            code,
            description,
            div: div ?? null,
            serv: serv ?? null,
            dept: dept ?? null,
            sDept: sDept ?? null,
            enterpriseId: enterpriseId ?? null,
            parentId: parentId ?? null,
        });

        Res.success(res, poste, 201, "poste created");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const transferUsersToPosteService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { fromPosteId } = req.params;
        const { toPosteId } = req.body || {};

        if (!toPosteId) {
            Res.failed(res, null, 400, "toPosteId is required");
            return;
        }

        const moved = await DB.transferUsersToPoste( fromPosteId, toPosteId );
        Res.success(res, moved, 200, "users transferred");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
