const spellchecker = require("spellchecker");

function checkSpelling(text) {
  if (!text || typeof text !== "string") {
    return [];
  }

  const words = text.split(/\s+/);
  const corrections = [];
  const processedPositions = new Map();

  words.forEach((word, index) => {
    const cleanWord = word.replace(/[^a-zA-Z]/g, "");
    if (!cleanWord) return;

    const isMisspelled = spellchecker.isMisspelled(cleanWord);

    if (isMisspelled) {
      const corrections_list =
        spellchecker.getCorrectionsForMisspelling(cleanWord);
      const bestCorrection =
        corrections_list.length > 0 ? corrections_list[0] : cleanWord;

      const originalWord = word;
      const correctedWord = word.replace(cleanWord, bestCorrection);

      if (originalWord !== correctedWord) {
        corrections.push({
          before: originalWord,
          after: correctedWord,
        });
      }
    }
  });

  return corrections;
}

function checkContentSpelling(experience, education, skills) {
  const results = [];

  const experienceText =
    typeof experience === "string" ? experience : JSON.stringify(experience);
  const educationText =
    typeof education === "string" ? education : JSON.stringify(education);
  const skillsText =
    typeof skills === "string" ? skills : JSON.stringify(skills);

  const experienceCorrections = checkSpelling(experienceText);
  const educationCorrections = checkSpelling(educationText);
  const skillsCorrections = checkSpelling(skillsText);

  return [
    ...experienceCorrections,
    ...educationCorrections,
    ...skillsCorrections,
  ];
}

module.exports = {
  checkSpelling,
  checkContentSpelling,
};
