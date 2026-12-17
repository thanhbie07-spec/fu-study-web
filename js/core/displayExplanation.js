// Legacy snapshots store the original explanation alongside reordered options.
export function displayExplanation(q) {
  const map = q.optionMap;
  if (!Array.isArray(map) || !q.explanation || !map.some((v,i) => v !== i)) return q.explanation;
  return q.explanation.replace(/((?:câu|đáp án|lựa chọn|phương án|option|choice|answer)\s+\(?)([A-F])(?![\p{L}\p{N}_])/giu,
    (match, prefix, letter) => {
      const i = map.indexOf(letter.toUpperCase().charCodeAt(0) - 65);
      return i < 0 ? match : prefix + String.fromCharCode(65 + i);
    });
}
