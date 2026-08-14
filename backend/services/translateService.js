const translateText = async (text, from = "fa", to = "en") => {
  if (!text || !text.trim()) return "";

  const chunks = splitIntoChunks(text, 450);
  const translatedChunks = [];

  for (const chunk of chunks) {
    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        chunk
      )}&langpair=${from}|${to}`;
      const res = await fetch(url);
      const data = await res.json();
      translatedChunks.push(data?.responseData?.translatedText || chunk);
    } catch (err) {
      console.error("Translation failed for chunk:", err.message);
      translatedChunks.push(chunk);
    }
  }

  return translatedChunks.join(" ");
};

const splitIntoChunks = (text, maxLen) => {
  const sentences = text.split(/(?<=[.!?۔؟])\s+/);
  const chunks = [];
  let current = "";

  for (const sentence of sentences) {
    if ((current + sentence).length > maxLen) {
      if (current) chunks.push(current.trim());
      current = sentence;
    } else {
      current += " " + sentence;
    }
  }
  if (current) chunks.push(current.trim());

  return chunks.length ? chunks : [text.slice(0, maxLen)];
};

module.exports = { translateText };