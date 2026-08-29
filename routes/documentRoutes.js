import express from "express";
import upload from "../config/multer.js";
import extractTextFromPDF from "../services/pdfService.js";
import chunkText from "../services/chunkService.js";

const router = express.Router();

router.post("/upload",upload.single("file"),async (req,res)=>{
  try{
    const text=await extractTextFromPDF(req.file.path);
    const chunks = chunkText(text, 1000, 200);
  res.json({
    message:"pdf text extracted successfully",
    file:req.file,
    textLength:text.length,
    totalChunks: chunks.length,
    chunks: chunks.slice(0, 3),
    text:text
  });
}
catch(error){
  console.error("PDF ERROR:", error);

  res.status(500).json({
    message:"pdf text extraction failed",
    error:error.message
  })
}
})
export default router;