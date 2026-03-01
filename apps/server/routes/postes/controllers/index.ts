import express from "express";
import { sessionMiddleware, superAdminMiddleware } from "../../../middleware";
import * as Service from "../services";

const router = express.Router();

// Reads (requires session)
router.get("/", sessionMiddleware, Service.listPostesService);
router.get("/:id", sessionMiddleware, Service.getPosteByIdService);
router.get("/:id/users-count", sessionMiddleware, Service.countUsersByPosteService);

// Super-admin writes
router.post("/", sessionMiddleware, superAdminMiddleware, Service.createPosteService);
router.patch("/:id", sessionMiddleware, superAdminMiddleware, Service.updatePosteService);
router.patch("/:id/set-parent", sessionMiddleware, superAdminMiddleware, Service.setPosteParentService);
router.post("/:fromPosteId/transfer-users", sessionMiddleware, superAdminMiddleware, Service.transferUsersToPosteService);
router.delete("/:id", sessionMiddleware, superAdminMiddleware, Service.deletePosteService);

export default router;
