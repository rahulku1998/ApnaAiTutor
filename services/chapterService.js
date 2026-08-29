const detectSections = (text) => {

  // 1. Text cleaning
  const cleanText = text
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();


  // 2. Section heading regex
  const sectionRegex =
    /^\s*(CHAPTER|LESSON|UNIT|MODULE|TOPIC|SECTION)\s*[-:.]?\s*(\d+|[IVXLCDM]+)?\s*[-:.]?\s*([^\r\n]+)$/gim;


  // 3. Find sections
  const matches = [...cleanText.matchAll(sectionRegex)];

  const sections = [];


  // 4. Extract each section
  for (let i = 0; i < matches.length; i++) {

    const match = matches[i];

    const fullHeading = match[0].trim();

    const type = match[1].toLowerCase();

    const number = match[2] || null;

    const title = match[3].trim();


    // Content starts after current heading
    const startIndex =
      match.index + match[0].length;


    // Content ends before next heading
    const nextMatch = matches[i + 1];

    const endIndex = nextMatch
      ? nextMatch.index
      : cleanText.length;


    // Extract content
    const content = cleanText
      .slice(startIndex, endIndex)
      .trim();


    // Save section
    sections.push({
      type,
      number,
      title,
      heading: fullHeading,
      content
    });
  }


  return sections;
};


export default detectSections;