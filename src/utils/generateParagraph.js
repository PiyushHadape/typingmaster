import { paragraphs } from '../data/paragraphs';

let lastIndex = -1;

function getParagraphsByDifficulty(difficulty) {
  if (difficulty === 'Easy') {
    return paragraphs.filter(p => p.difficulty === 'Easy');
  }
  if (difficulty === 'Medium') {
    return paragraphs.filter(p => p.difficulty === 'Easy' || p.difficulty === 'Medium');
  }
  return paragraphs; // Hard includes all
}

export function generateParagraph(difficulty = 'Medium') {
  const pool = getParagraphsByDifficulty(difficulty);
  let index;
  do {
    index = Math.floor(Math.random() * pool.length);
  } while (index === lastIndex && pool.length > 1);

  lastIndex = index;
  return pool[index].text;
}

export function generateTextForDuration(durationMinutes, difficulty = 'Medium') {
  const charsNeeded = durationMinutes * 600;
  let result = '';
  const usedIndices = new Set();
  const pool = getParagraphsByDifficulty(difficulty);

  while (result.length < charsNeeded) {
    let index;
    do {
      index = Math.floor(Math.random() * pool.length);
    } while (usedIndices.has(index) && usedIndices.size < pool.length);

    usedIndices.add(index);
    if (result.length > 0) result += ' ';
    result += pool[index].text;

    if (usedIndices.size >= pool.length) {
      usedIndices.clear();
    }
  }

  return result;
}

export function appendParagraph(currentText, difficulty = 'Medium') {
  const pool = getParagraphsByDifficulty(difficulty);
  let index;
  do {
    index = Math.floor(Math.random() * pool.length);
  } while (pool[index].text === currentText.slice(-pool[index].text.length) && pool.length > 1);

  return currentText + ' ' + pool[index].text;
}
