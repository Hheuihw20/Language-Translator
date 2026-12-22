const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const sourceLang = document.getElementById("sourceLang");
const targetLang = document.getElementById("targetLang");
const translateBtn = document.getElementById("translateBtn");
const status = document.getElementById("status");

inputText.addEventListener("input", () => {
    document.getElementById("counter").textContent =
        `${inputText.value.length} / 5000`;
});

// Translate text using the MyMemory API
translateBtn.addEventListener("click", async () => {
    const text = inputText.value.trim();

    if (!text) {
        status.textContent = "Please enter some text first.";
        inputText.focus();
        return;
    }

    if (sourceLang.value === targetLang.value) {
        outputText.value = text;
        status.textContent = "Both languages are the same.";
        return;
    }

    translateBtn.disabled = true;
    translateBtn.textContent = "Translating...";
    status.textContent = "Please wait...";
    outputText.value = "";

    try {
        const url =
            "https://api.mymemory.translated.net/get?q=" +
            encodeURIComponent(text) +
            "&langpair=" +
            encodeURIComponent(sourceLang.value + "|" + targetLang.value);

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Translation service is unavailable.");
        }

        const data = await response.json();

        if (data.responseStatus !== 200) {
            throw new Error(data.responseDetails || "Translation failed.");
        }

        outputText.value = data.responseData.translatedText;
        status.textContent = "Translation completed!";
    } catch (error) {
        status.textContent =
            "Unable to translate. Check your internet connection " +
            "and try again.";
        console.error(error);
    } finally {
        translateBtn.disabled = false;
        translateBtn.textContent = "Translate Text";
    }
});

// Swap source and target languages
document.getElementById("swapBtn").addEventListener("click", () => {
    const oldSource = sourceLang.value;
    sourceLang.value = targetLang.value;
    targetLang.value = oldSource;

    if (outputText.value) {
        const oldInput = inputText.value;
        inputText.value = outputText.value;
        outputText.value = oldInput;

        document.getElementById("counter").textContent =
            `${inputText.value.length} / 5000`;
    }

    status.textContent = "";
});

// Copy translated text
document.getElementById("copyBtn").addEventListener("click", async () => {
    if (!outputText.value) {
        status.textContent = "Nothing to copy.";
        return;
    }

    try {
        await navigator.clipboard.writeText(outputText.value);
        status.textContent = "Translated text copied!";
    } catch {
        outputText.select();
        const copied = document.execCommand("copy");
        status.textContent = copied
            ? "Translated text copied!"
            : "Please select and copy the text manually.";
    }
});

// Read translated text aloud
document.getElementById("speakBtn").addEventListener("click", () => {
    if (!outputText.value) {
        status.textContent = "Translate some text first.";
        return;
    }

    if (!("speechSynthesis" in window)) {
        status.textContent = "Text-to-speech is not supported.";
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(outputText.value);

    const languageCodes = {
        en: "en-US",
        hi: "hi-IN",
        es: "es-ES",
        fr: "fr-FR",
        de: "de-DE",
        ja: "ja-JP",
        "zh-CN": "zh-CN",
        ar: "ar-SA",
        bn: "bn-BD",
        ta: "ta-IN",
        mr: "mr-IN"
    };

    speech.lang = languageCodes[targetLang.value] || targetLang.value;
    window.speechSynthesis.speak(speech);
});
