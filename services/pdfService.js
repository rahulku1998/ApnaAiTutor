import fs from "fs";
import { PDFParse } from "pdf-parse";

const extractTextFromPDF = async (filePath) => {

  const dataBuffer = fs.readFileSync(filePath);

  const parser = new PDFParse({
    data: dataBuffer
  });

  const result = await parser.getText();

  return result.text;
};

export default extractTextFromPDF;