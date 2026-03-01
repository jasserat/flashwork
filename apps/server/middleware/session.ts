import { TReq, TSession, ZSession } from "@repo/types";
import { NextFunction, Response } from "express";
import { decodeToken } from "../utils";
import * as Res from "../utils/response";

export const sessionMiddleware = (req: TReq, res: Response, next: NextFunction) => {
    try {
        const cookieName = process.env.COOKIE_NAME_ADMIN as string;
        const token = req.cookies[cookieName];

        if (!token) {
            Res.failed(res, null, 401, "Vous devez etre connecté !");
            return;
        }

        const decoded = decodeToken(token);
        if (!decoded) {
            Res.failed(res, null, 401, "Vous devez etre connecté !");
            return;
        }

        const session = ZSession.parse(decoded);
        req.user = session as Required<TSession>;

        next();
    } catch (error) {
        Res.failed(res, null, 401, "Vous devez etre connecté !");
        return;
    }
};
