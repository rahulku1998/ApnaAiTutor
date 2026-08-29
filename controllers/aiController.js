import Document from "../models/Document.js";
import askAI from "../services/aiService.js";

export const askQuestion = async (req, res) => {
  try {
    const {
      documentId,
      sectionNumber,
      question
    } = req.body;

    if (!documentId || !sectionNumber || !question) {
      return res.status(400).json({
        message: "documentId, sectionNumber and question are required"
      });
    }

    const document = await Document.findById(documentId);

    if (!document) {
      return res.status(404).json({
        message: "Document not found"
      });
    }

    const section = document.sections.find(
      (item) => item.number === String(sectionNumber)
    );

    if (!section) {
      return res.status(404).json({
        message: "Section not found"
      });
    }

    const answer = await askAI(
      question,
      section.content
    );

    return res.status(200).json({
      message: "Answer generated successfully",

      answer,

      section: {
        type: section.type,
        number: section.number,
        title: section.title
      }
    });

  } catch (error) {
    console.error("AI question error:", error);

    return res.status(500).json({
      message: "Failed to generate answer",
      error: error.message
    });
  }
};

export default askQuestion;