// True when the text contains every word of the search, in any order
export const matchesSearch = (text, query) => {
  const lowerCaseText = text.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every(word => lowerCaseText.includes(word));
};
