import express from "express";
import { sessionMiddleware, superAdminMiddleware } from "../../../middleware";
import * as Service from "../services";

const router = express.Router();

// Reads
router.get("/", sessionMiddleware, Service.listPosteParentsService);
router.get("/:id", sessionMiddleware, Service.getPosteParentByIdService);

// Super-admin writes
router.post("/", sessionMiddleware, superAdminMiddleware, Service.createPosteParentService);
router.patch("/:id", sessionMiddleware, superAdminMiddleware, Service.updatePosteParentService);
router.delete("/:id", sessionMiddleware, superAdminMiddleware, Service.deletePosteParentService);

// Manage template links for a parent snapshot
router.post("/:id/templates", sessionMiddleware, superAdminMiddleware, Service.addTemplateToPosteParentService);
router.patch("/:id/templates/:linkId", sessionMiddleware, superAdminMiddleware, Service.updatePosteParentTemplateLinkService);
router.patch("/:id/templates/reorder", sessionMiddleware, superAdminMiddleware, Service.reorderPosteParentTemplatesService);
router.delete("/:id/templates/:linkId", sessionMiddleware, superAdminMiddleware, Service.removeTemplateFromPosteParentService);

export default router;
