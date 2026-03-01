import express from "express";
import multer from "multer";
import {
    adminOrResponsableMiddleware,
    sessionMiddleware,
    superAdminMiddleware,
} from "../../../middleware";
import * as Service from "../services";

const storage = multer.memoryStorage();
const upload = multer({ storage });

const router = express.Router();

router.get("/", sessionMiddleware, Service.getSessionService);
router.get("/notification", sessionMiddleware, Service.getNotificationService);
router.get("/logout", sessionMiddleware, Service.logoutService);
router.get("/getProfileInfo", sessionMiddleware, Service.getProfileInfos);
router.get(
    "/getEmployeesByResponsableId",
    [sessionMiddleware, adminOrResponsableMiddleware],
    Service.getEmployeesByResponsableId
);
router.get("/all", [sessionMiddleware, adminOrResponsableMiddleware], Service.getAllUsers);
router.get(
    "/getAllResponsablesWithEnterprise",
    [sessionMiddleware, superAdminMiddleware],
    Service.getAllResponsablesWithEnterprise
);
router.get(
    "/getResponsablesWithEnterprise/single/:id",
    [sessionMiddleware, adminOrResponsableMiddleware],
    Service.getResponsableByAccountId
);
router.get(
    "/get/document/:id",
    [sessionMiddleware, adminOrResponsableMiddleware],
    Service.getClinetInforforDocument
);
router.get(
    "/get/enterprise/sevenshift/:id",
    [sessionMiddleware, adminOrResponsableMiddleware],
    Service.getClinetSevenShiftKey
);

router.patch("/", [sessionMiddleware, upload.single("file")], Service.updateAccountService);
router.patch(
    "/updatePicture",
    [sessionMiddleware, upload.single("file")],
    Service.updateAccountPicture
);
router.patch(
    "/updateSpecimenLink/:id",
    [sessionMiddleware, upload.single("file")],
    Service.updateAccountSpecimenLink
);

router.patch("/adminUpdate", sessionMiddleware, Service.axiosUpdateAccountAdmin);

router.patch("/password", sessionMiddleware, Service.updatePasswordService);
router.patch("/passwordService", Service.updatePassword);
router.patch("/update/sevenshiftupdate", sessionMiddleware, Service.updateSevenShiftUserID);
router.patch(
    "/update/sevenshiftupdate/:id",
    sessionMiddleware,
    Service.updateSevenShiftUserIDAdmin
);

router.patch("/notification", sessionMiddleware, Service.updateNotificationService);
router.patch("/:id", sessionMiddleware, Service.updateAccountStatusService);
router.patch(
    "/responsable/:id",
    [sessionMiddleware, superAdminMiddleware],
    Service.updateResponsable
);

router.patch(
    "/enterprise/sevenshift/:id",
    [sessionMiddleware, adminOrResponsableMiddleware],
    Service.updateSevenShift
);

router.post("/", Service.loginService);
router.post("/confirm", Service.confirmCodeService);
router.post("/create/super_admin", Service.createAccountWithRoleService);
router.post("/update/updatePassword/:id", Service.updatePasswordMail);
router.post(
    "/create/admin",
    [sessionMiddleware, superAdminMiddleware],
    Service.createAccountWithRoleService
);
router.get("/shifts", Service.GetAllShiftsByUser);

// Protected route
router.get(
    "/scheduled-shift",
    [sessionMiddleware, superAdminMiddleware],
    Service.GetScheduledShiftByUser
);
router.post("/create", sessionMiddleware, Service.createAccountService);

router.delete("/:id", [sessionMiddleware, superAdminMiddleware], Service.deleteResponsable);
router.delete("/user/:id", [sessionMiddleware, superAdminMiddleware], Service.deletUser);

export default router;
