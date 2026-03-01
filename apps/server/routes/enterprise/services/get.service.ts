import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const getEnterpriseByIdService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const enterprise = await DB.getEnterpriseById(id);
        if (!enterprise) {
            Res.failed(res, null, 404, "Enterprise not found");
            return;
        }
        Res.success(res, enterprise, 200, "enterprise");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const getAllEnterprisesService = async (_req: TReq, res: Response): Promise<void> => {
    try {
        const enterprises = await DB.getAllEnterprises();
        Res.success(res, enterprises, 200, "enterprises");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const getUsersByEnterpriseService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const users = await DB.getUsersByEnterprise(id);
        Res.success(res, users, 200, "enterprise users");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const getEnterprisesByUserService = async (req: TReq, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            Res.failed(res, null, 400, "User not authenticated");
            return;
        }

        const enterprises = await DB.getEnterprisesByUser(req.user.id);
        Res.success(res, enterprises, 200, "user's enterprises");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const isUserInEnterpriseService = async (req: TReq, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            Res.failed(res, null, 400, "User not authenticated");
            return;
        }
        const { id: enterpriseId } = req.params;
        const isMember = await DB.isUserInEnterprise(req.user.id, enterpriseId);
        Res.success(res, isMember, 200, "membership status");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
