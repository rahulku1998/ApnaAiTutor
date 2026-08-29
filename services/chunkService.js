const chunkText = (text, chunkSize = 1000, overlap = 200) => {
  const chunks = [];

  let start = 0;

  while (start < text.length) {
    let end = start + chunkSize;

    // Agar text ka end aa gaya
    if (end >= text.length) {
      chunks.push(text.slice(start).trim());
      break;
    }

    // Chunk ke andar last sentence end dhundho
    const chunk = text.slice(start, end);

    const lastPeriod = chunk.lastIndexOf(".");
    const lastQuestion = chunk.lastIndexOf("?");
    const lastExclamation = chunk.lastIndexOf("!");

    const lastSentenceEnd = Math.max(
      lastPeriod,
      lastQuestion,
      lastExclamation
    );

    // Agar sentence boundary mili
    if (lastSentenceEnd > chunkSize * 0.5) {
      end = start + lastSentenceEnd + 1;
    }

    chunks.push(text.slice(start, end).trim());

    // Next chunk with overlap
    start = end - overlap;
  }

  return chunks;
};

export default chunkText;