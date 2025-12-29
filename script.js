const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const fromLang = document.getElementById("fromLang");
const toLang = document.getElementById("toLang");
const translateBtn = document.getElementById("translateBtn");
const swapBtn = document.getElementById("swapBtn");

swapBtn.addEventListener("click", () => {
  [fromLang.value, toLang.value] = [toLang.value, fromLang.value];
  [inputText.value, outputText.value] = [outputText.value, inputText.value];
});

translateBtn.addEventListener("click", async () => {
  const text = inputText.value.trim();
  if (!text) {
    alert("Please enter text");
    return;
  }

  outputText.value = "Translating...";

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      text
    )}&langpair=${fromLang.value}|${toLang.value}`;

    const res = await fetch(url);
    const data = await res.json();

    outputText.value = data.responseData.translatedText;
  } catch (error) {
    outputText.value = "Translation failed!";
    console.error(error);
  }
});
