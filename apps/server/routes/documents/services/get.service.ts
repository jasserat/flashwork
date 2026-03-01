import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const getDocumentByIdService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const document = await DB.getDocumentById(id);
        if (!document) {
            Res.failed(res, null, 404, "Document not found");
            return;
        }
        Res.success(res, document, 200, "document");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const getAllDocumentsService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const documents = await DB.getAllDocuments(id);
        Res.success(res, documents, 200, "documents");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const getDocumentsByAccountIdService = async (req: TReq, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            Res.failed(res, null, 400, "User not authenticated");
            return;
        }
        const documents = await DB.getDocumentsByAccountId(req.user.id);
        Res.success(res, documents, 200, "documents");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const getDocumentsByEnterpriseIdService = async (
    req: TReq,
    res: Response
): Promise<void> => {
    try {
        const { enterpriseId } = req.params;
        const documents = await DB.getDocumentsByEnterpriseId(enterpriseId);
        Res.success(res, documents, 200, "documents");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const getUsersForDocumentService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id: documentId } = req.params;
        const users = await DB.getUsersForDocument(documentId);
        Res.success(res, users, 200, "users for document");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
