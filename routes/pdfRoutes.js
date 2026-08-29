import express from "express";
import multer from "multer";
const router = express.Router();
import {
  uploadPdf,
  getDocuments,getDocumentById,getSectionByNumber
} from "../controllers/pdfController.js";

const upload = multer({
  dest: "uploads/"
});
router.post(
  "/process",
  upload.single("file"),
  uploadPdf
);
router.get("/", getDocuments);
router.get(
  "/:id",
  getDocumentById
);
router.get(
  "/:id/sections/:number",
  getSectionByNumber
);
export default router;