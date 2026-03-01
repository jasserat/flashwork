import express from "express";
import multer from "multer";
import { sessionMiddleware } from "../../../middleware";
import * as Service from "../services";
const storage = multer.memoryStorage();

const upload = multer({ storage });

const router = express.Router();
// GET routes (order matters: keep more specific routes before /:id)
router.get("/", Service.getAllTutorialsService);
router.get("/enterprise/:enterpriseId", Service.getTutorialsByEnterpriseIdService);
router.get("/user/:id", sessionMiddleware, Service.getUserTutorialProgressService);
router.get(
    "/enterprise/prog/:enterpriseId",
    sessionMiddleware,
    Service.getEnterpriseUserTutorialProgressService
);
router.get("/prog/all", sessionMiddleware, Service.getAllUserTutorialProgressService);

// Tutorial Exam (Assessment)
router.get("/:tutorialId/exam", sessionMiddleware, Service.getTutorialExamForUserService);
router.get("/:tutorialId/exam/attempts", sessionMiddleware, Service.listMyTutorialExamAttemptsService);
router.post("/:tutorialId/exam/attempt", sessionMiddleware, Service.submitTutorialExamAttemptService);

// Single tutorial
router.get("/:id", Service.getTutorialByIdService);

// POST route
router.post("/", [sessionMiddleware, upload.single("file")], Service.createTutorialService);
router.post("/prog/", sessionMiddleware, Service.createUserTutorialProgressService);

// PATCH route
router.patch("/:id", sessionMiddleware, Service.updateTutorialService);
router.patch("/", sessionMiddleware, Service.updateUserTutorialProgressService);

// DELETE route
router.delete("/:id", sessionMiddleware, Service.deleteTutorialService);

export default router;
