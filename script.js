const urlParams = new URLSearchParams(window.location.search);
const topic = urlParams.get('topic');

const questions = allQuestions[topic] || [];
let current = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

function loadQuestion() {
  if (current >= questions.length) {
    showResult();
    return;
  }

  const q = questions[current];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => selectAnswer(option);
    optionsEl.appendChild(btn);
  });
}

function selectAnswer(selected) {
  const correct = questions[current].answer;
  if (selected === correct) score++;
  current++;
  loadQuestion();
}

function showResult() {
  questionEl.textContent = "Quiz Complete!";
  optionsEl.innerHTML = "";
  nextBtn.style.display = "none";
  resultEl.textContent = `Your Score: ${score}/${questions.length}`;
}

nextBtn.addEventListener("click", loadQuestion);
loadQuestion();
