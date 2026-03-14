let timerElement = document.getElementById("timer");
let quoteDisplay = document.getElementById("quoteDisplay");
let quoteInput = document.getElementById("quoteInput");
let resultElement = document.getElementById("result");
let submitBtn = document.getElementById("submitBtn");
let resetBtn = document.getElementById("resetBtn");
let spinner = document.getElementById("spinner");

let timer = 0;
let intervalId = null;
let quoteText = "";

// Static quotes as fallback
const quotes = [
  "Practice makes perfect.",
  "Typing speed improves with time.",
  "Consistency is key.",
  "The quick brown fox jumps over the lazy dog.",
  "A journey of a thousand miles begins with a single step."
];

function startTimer() {
  intervalId = setInterval(function () {
    timer += 1;
    timerElement.textContent = timer;
  }, 1000);
}

function stopTimer() {
  clearInterval(intervalId);
}

function getQuote() {
  spinner.classList.remove("d-none");
  quoteDisplay.textContent = "";
  resultElement.textContent = "";

  // Try fetching from API
  fetch("https://apis.ccbp.in/random-quote")
    .then(response => response.json())
    .then(data => {
      spinner.classList.add("d-none");
      quoteText = data.content;
      quoteDisplay.textContent = quoteText;
      timer = 0;
      timerElement.textContent = timer;
      stopTimer();
      startTimer();
    })
    .catch(err => {
      // If API fails, use static quotes
      spinner.classList.add("d-none");
      quoteText = quotes[Math.floor(Math.random() * quotes.length)];
      quoteDisplay.textContent = quoteText;
      timer = 0;
      timerElement.textContent = timer;
      stopTimer();
      startTimer();
    });
}

// Page Load
getQuote();

submitBtn.addEventListener("click", function () {
  let userInput = quoteInput.value.trim();

  if (userInput === quoteText) {
    stopTimer();
    resultElement.textContent =
      "🎉 You typed the sentence in " + timer + " seconds";
    resultElement.style.color = "green";
  } else {
    resultElement.textContent = "❌ You typed incorrect sentence";
    resultElement.style.color = "red";
  }
});

resetBtn.addEventListener("click", function () {
  quoteInput.value = "";
  stopTimer();
  timer = 0;
  timerElement.textContent = timer;
  getQuote();
});