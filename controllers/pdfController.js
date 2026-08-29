import detectSections from "../services/chapterService.js";
import extractPdfText from "../services/pdfService.js";
import Document from "../models/Document.js";

export const uploadPdf = async (req, res) => {
  try {

    // 1. Check PDF
    if (!req.file) {
      return res.status(400).json({
        message: "PDF file is required"
      });
    }

    // 2. Extract PDF text
    const text = await extractPdfText(req.file.path);

    // 3. Detect chapters / units / lessons
    const sections = detectSections(text);

    // 4. Save PDF + sections to MongoDB
    const document = await Document.create({
      fileName: req.file.originalname,
      filePath: req.file.path,
      sections
    });

    // 5. Response
    return res.status(200).json({
      message: "PDF processed and saved successfully",

      document
    });

  } catch (error) {

    console.error("PDF processing error:", error);

    return res.status(500).json({
      message: "Failed to process PDF",
      error: error.message
    });
  }
};


export const getDocuments = async (req, res) => {
  try {
    const documents = await Document.find()
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Documents fetched successfully",
      documents
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to fetch documents",
      error: error.message
    });
  }
};
export const getDocumentById = async (req, res) => {
  try {
    const { id } = req.params;

    const document = await Document.findById(id);

    if (!document) {
      return res.status(404).json({
        message: "Document not found"
      });
    }

    return res.status(200).json({
      message: "Document fetched successfully",
      document
    });

  } catch (error) {
    console.error("Fetch document error:", error);

    return res.status(500).json({
      message: "Failed to fetch document",
      error: error.message
    });
  }
};

export const getSectionByNumber = async (req, res) => {
  try {
    const { id, number } = req.params;

    const document = await Document.findById(id);

    if (!document) {
      return res.status(404).json({
        message: "Document not found"
      });
    }

    const section = document.sections.find(
      (section) => section.number === number
    );

    if (!section) {
      return res.status(404).json({
        message: "Section not found"
      });
    }

    return res.status(200).json({
      message: "Section fetched successfully",
      section
    });

  } catch (error) {
    console.error("Section fetch error:", error);

    return res.status(500).json({
      message: "Failed to fetch section",
      error: error.message
    });
  }
};