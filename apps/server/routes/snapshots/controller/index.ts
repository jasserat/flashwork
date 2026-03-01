import express from "express";
import * as Service from "../services";

const router = express.Router();
router.get("/refresh", Service.refreshSevenShiftsSnapshotService);
router.get("/", Service.getSevenShiftsSnapshotService);

export default router;
