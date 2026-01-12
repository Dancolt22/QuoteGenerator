// ============================
// QUOTE GENERATOR (API KEY BASED)
// ============================

// 🔑 GET YOUR API KEY FROM:
// https://api-ninjas.com/api/quotes
const API_KEY = "1l4YGwKrnguDRklTd2Snk1ddXlem1lHABFhNKCPT";

// API endpoint
const API_URL = "https://api.api-ninjas.com/v1/quotes";

// DOM Elements
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const newQuoteBtn = document.getElementById("newQuoteBtn");
const copyBtn = document.getElementById("copyBtn");

// Event listeners
newQuoteBtn.addEventListener("click", getQuote);
copyBtn.addEventListener("click", copyQuote);

// Fetch quote from API
async function getQuote() {
  quoteText.textContent = "Loading inspiration...";
  quoteAuthor.textContent = "";

  try {
    const response = await fetch(API_URL, {
      headers: {
        "X-Api-Key": API_KEY
      }
    });

    if (!response.ok) {
      throw new Error("Failed to fetch quote");
    }

    const data = await response.json();

    // API returns an array
    quoteText.textContent = `“${data[0].quote}”`;
    quoteAuthor.textContent = `— ${data[0].author || "Unknown"}`;
  } catch (error) {
    quoteText.textContent = "Something went wrong. Check your API key.";
  }
}

// Copy quote to clipboard
function copyQuote() {
  navigator.clipboard.writeText(
    `${quoteText.textContent} ${quoteAuthor.textContent}`
  );

  copyBtn.textContent = "Copied!";
  setTimeout(() => {
    copyBtn.textContent = "Copy Quote";
  }, 1500);
}
