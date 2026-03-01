import express from "express";
import accountRouter from "./account";
import documents from "./documents";
import enterprise from "./enterprise";
import news from "./news";
import notifications from "./notifications";
import snapshots from "./snapshots";
import tickets from "./tickets";
import tutorial from "./tutorial";
import writtenWarnings from "./writtenWarnings";
import postes from "./postes";
import posteParents from "./posteParents";
import documentTemplates from "./documentTemplates";
const router = express.Router();

router.use("/account", accountRouter);
router.use("/news", news);
router.use("/tutorial", tutorial);
// Alias: some clients use /tutorials
router.use("/tutorials", tutorial);
router.use("/tickets", tickets);
router.use("/notifications", notifications);
router.use("/documents", documents);
router.use("/enterprise", enterprise);
router.use("/writtenWarnings", writtenWarnings);
router.use("/snapshots", snapshots);

// HR - Postes / Templates
router.use("/postes", postes);
router.use("/poste-parents", posteParents);
router.use("/document-templates", documentTemplates);

export default router;
