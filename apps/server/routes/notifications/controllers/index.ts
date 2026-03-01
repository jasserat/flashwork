// apps/server/src/modules/notification/routes/index.ts
import express from "express";
import { sessionMiddleware } from "../../../middleware";
import * as Service from "../services";

const router = express.Router();


router.get("/", sessionMiddleware, Service.getNotificationsService);
router.get("/all", sessionMiddleware, Service.getAllNotificationsService);

router.post("/", sessionMiddleware, Service.createNotificationService);

router.patch("/:id/read", sessionMiddleware, Service.markNotificationReadService);
router.patch("/:id", sessionMiddleware, Service.updateNotificationService); // global

export default router;
