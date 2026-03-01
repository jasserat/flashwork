import express from "express";
import multer from "multer";
import { sessionMiddleware } from "../../../middleware";
import * as Service from "../services";

const storage = multer.memoryStorage();

const upload = multer({ storage });
const router = express.Router();

// GET routes
router.get("/", Service.getAllTicketsService);
router.get("/:id", Service.getTicketByIdService);
router.get("/account/me", sessionMiddleware, Service.getTicketsByAccountIdService);
router.get("/enterprise/:enterpriseId", Service.getTicketsByEnterpriseIdService);

// POST route
router.post("/", [sessionMiddleware, upload.single("file")], Service.createTicketService);
router.post("/:id", sessionMiddleware, Service.ReplayTicketService);

// PATCH route
router.patch("/:id", [sessionMiddleware, upload.single("file")], Service.updateTicketService);

// DELETE route
router.delete("/:id", sessionMiddleware, Service.deleteTicketService);

export default router;
