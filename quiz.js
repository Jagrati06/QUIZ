const topic = new URLSearchParams(window.location.search).get('topic');
const questions = allQuestions[topic] || [];

let index = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultBox = document.getElementById("result-box");
const scoreText = document.getElementById("score-text");
const feedback = document.getElementById("feedback");
const progressBar = document.getElementById("progress-bar");

function loadQuestion() {
  if (index >= questions.length) return showResult();

  const current = questions[index];
  questionEl.textContent = current.question;
  optionsEl.innerHTML = "";

  current.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => checkAnswer(option);
    optionsEl.appendChild(btn);
  });

  progressBar.style.width = ((index) / questions.length) * 100 + "%";
}

function checkAnswer(selected) {
  if (selected === questions[index].answer) score++;
  index++;
  loadQuestion();
}

function showResult() {
  document.getElementById("quiz-box").classList.add("hidden");
  resultBox.classList.remove("hidden");

  const percent = Math.round((score / questions.length) * 100);
  scoreText.textContent = `You scored ${score}/${questions.length} (${percent}%)`;

  if (percent >= 80) {
    feedback.textContent = "Excellent work! 💪";
  } else if (percent >= 50) {
    feedback.textContent = "Good effort! Keep practicing!";
  } else {
    feedback.textContent = "Don't give up! Try again. 💡";
  }

  progressBar.style.width = "100%";
}

nextBtn.addEventListener("click", loadQuestion);
loadQuestion();
