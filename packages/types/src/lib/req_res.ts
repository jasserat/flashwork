import { Request } from "express";
import { Server } from "socket.io";
import { TRole } from "./enum.zod";

export interface TReq extends Request {
    user?: {
        role: TRole;
        id: string;
        email: string;
    };
    io?: Server;
}

export interface TRes {
    message: string;
    status: number;
    result?: unknown;
}
