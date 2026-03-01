import express from "express";
import { sessionMiddleware } from "../../../middleware";
import * as Service from "../services";

const router = express.Router();

// GET
router.get("/", Service.getAllNewsService);
router.get("/:id", Service.getNewsByIdService);
router.get("/account/me", sessionMiddleware, Service.getNewsByAccountIdService);
router.get("/enterprise/:enterpriseId", sessionMiddleware, Service.getNewsByEnterpriseIdService);

// POST
router.post("/", sessionMiddleware, Service.createNewsService);

// PATCH
router.patch("/:id", sessionMiddleware, Service.updateNewsService);

// DELETE
router.delete("/:id", sessionMiddleware, Service.deleteNewsService);

export default router;
