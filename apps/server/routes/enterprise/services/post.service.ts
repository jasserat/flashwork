import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const createEnterpriseService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const enterprise = await DB.createEnterprise(req.body);
        Res.success(res, enterprise, 201, "enterprise created");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
