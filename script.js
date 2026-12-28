
const questions = {
  Technical: [
    "What is HTML and why is it used?",
    "What is the difference between let, const and var?",
    "What is CSS and what are its types?",
    "What is JavaScript?",
    "What is the difference between frontend and backend?"
  ],

  HR: [
    "Tell me about yourself.",
    "What are your strengths and weaknesses?",
    "Why should we hire you?",
    "Where do you see yourself in five years?",
    "How do you handle challenges?"
  ],

  General: [
    "Introduce yourself.",
    "What motivates you?",
    "How do you manage your time?",
    "Describe a project you worked on.",
    "What are your career goals?"
  ]
};

let currentCategory = "Technical";
let currentIndex = 0;
let completed = 0;

const category = document.getElementById("category");
const question = document.getElementById("question");
const answer = document.getElementById("answer");
const feedback = document.getElementById("feedback");

function loadQuestion() {
  const list = questions[currentCategory];

  document.getElementById("question-number").textContent =
    `Question ${currentIndex + 1} of ${list.length}`;

  question.textContent = list[currentIndex];
  answer.value = "";
  feedback.innerHTML = "";
  updateProgress();
}

category.addEventListener("change", function () {
  currentCategory = this.value;
  currentIndex = 0;
  completed = 0;
  loadQuestion();
});

function submitAnswer() {
  const userAnswer = answer.value.trim();

  if (userAnswer.length < 10) {
    feedback.style.color = "red";
    feedback.textContent =
      "Please write a more detailed answer (at least 10 characters).";
    return;
  }

  const wordCount = userAnswer.split(/\s+/).length;
  const score = Math.min(100, Math.round(wordCount * 3));

  feedback.style.color = "#059669";
  feedback.innerHTML = `
    <h3>Answer Submitted!</h3>
    <p>Practice Score: ${score}/100</p>
    <p>Your answer has been saved for this practice session.</p>
    <p>Tip: Give clear explanations and include examples.</p>
  `;

  if (completed <= currentIndex) {
    completed = currentIndex + 1;
  }

  updateProgress();
}

function nextQuestion() {
  if (currentIndex < questions[currentCategory].length - 1) {
    currentIndex++;
    loadQuestion();
  } else {
    feedback.style.color = "#059669";
    feedback.textContent =
      "Congratulations! You completed this interview practice session.";
  }
}

function updateProgress() {
  const total = questions[currentCategory].length;
  const percentage = Math.round((completed / total) * 100);

  document.getElementById("progress-text").textContent =
    percentage + "%";

  document.getElementById("progress-bar").style.width =
    percentage + "%";
}

loadQuestion();
