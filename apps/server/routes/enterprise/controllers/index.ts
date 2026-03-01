import express from "express";
import multer from "multer";
import { adminOrResponsableMiddleware, sessionMiddleware } from "../../../middleware";
import * as Service from "../services";

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });

// GET routes
router.get("/", Service.getAllEnterprisesService);
router.get("/:id", Service.getEnterpriseByIdService);
router.get("/user/me", sessionMiddleware, Service.getEnterprisesByUserService);
router.get("/:id/users", sessionMiddleware, Service.getUsersByEnterpriseService);
router.get("/:id/membership", sessionMiddleware, Service.isUserInEnterpriseService);

// POST route (admin only)
router.post(
    "/",
    [sessionMiddleware, adminOrResponsableMiddleware],
    Service.createEnterpriseService
);

// PATCH route (admin only)
router.patch(
    "/:id",
    [sessionMiddleware, adminOrResponsableMiddleware, upload.single("file")],
    Service.updateEnterpriseService
);
router.patch(
    "/TipPolicyUrl/:id",
    [sessionMiddleware, adminOrResponsableMiddleware, upload.single("file")],
    Service.updateTipPolicyUrl
);

// DELETE route (admin only)
router.delete(
    "/:id",
    [sessionMiddleware, adminOrResponsableMiddleware],
    Service.deleteEnterpriseService
);

export default router;
