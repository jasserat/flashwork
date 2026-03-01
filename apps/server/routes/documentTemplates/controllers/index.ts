import express from "express";
import { sessionMiddleware, superAdminMiddleware } from "../../../middleware";
import * as Service from "../services";

const router = express.Router();

// Reads
router.get("/", sessionMiddleware, Service.listDocumentTemplatesService);
router.get("/:id", sessionMiddleware, Service.getDocumentTemplateByIdService);

// Super-admin writes
router.post("/", sessionMiddleware, superAdminMiddleware, Service.createDocumentTemplateService);
router.patch("/:id", sessionMiddleware, superAdminMiddleware, Service.updateDocumentTemplateService);
router.delete("/:id", sessionMiddleware, superAdminMiddleware, Service.deleteDocumentTemplateService);

export default router;
