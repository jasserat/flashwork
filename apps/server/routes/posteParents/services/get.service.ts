import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const listPosteParentsService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { enterpriseId } = req.query as Record<string, string | undefined>;
      const parents = await DB.listPosteParents(enterpriseId || '');

        Res.success(res, parents, 200, "poste parents");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const getPosteParentByIdService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const parent = await DB.getPosteParentById(id);
        if (!parent) {
            Res.failed(res, null, 404, "Poste parent not found");
            return;
        }
        Res.success(res, parent, 200, "poste parent");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
