import express from "express";
import { sessionMiddleware } from "../../../middleware";
import * as Service from "../services";

const router = express.Router();
// GET routes
router.get("/", sessionMiddleware, Service.getAllWrittenWarningsService);
router.get("/account/:accountId", sessionMiddleware, Service.getWrittenWarningsByAccountService);

// POST route
router.post("/", sessionMiddleware, Service.createWrittenWarningService);

// PATCH route
router.patch("/:id", sessionMiddleware, Service.updateWrittenWarningService);

// DELETE route
router.delete("/:id", sessionMiddleware, Service.deleteWrittenWarningService);

export default router;
