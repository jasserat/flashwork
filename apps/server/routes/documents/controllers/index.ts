import express from "express";
import multer from "multer";
import { sessionMiddleware } from "../../../middleware";
import * as Service from "../services";
const storage = multer.memoryStorage();

const upload = multer({ storage });

const router = express.Router();

// GET routes
router.get("/all/:id", Service.getAllDocumentsService);
router.get("/:id", Service.getDocumentByIdService);
router.get("/account/me", sessionMiddleware, Service.getDocumentsByAccountIdService);
router.get("/enterprise/:enterpriseId", Service.getDocumentsByEnterpriseIdService);
router.get("/:id/users", sessionMiddleware, Service.getUsersForDocumentService);

// POST route
router.post("/", [sessionMiddleware, upload.single("file")], Service.createDocumentService);

// PATCH route
router.patch("/:id", sessionMiddleware, Service.updateDocumentService);

// DELETE route
router.delete("/:id", sessionMiddleware, Service.deleteDocumentService);

export default router;
