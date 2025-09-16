const quizData = [
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["var", "let", "const", "All of these"],
    answer: 3
  },
  {
    question: "Which method is used to parse a string to int in JS?",
    options: ["parseInt()", "parse()", "toInt()", "Number()"],
    answer: 0
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Netscape", "Google", "Oracle"],
    answer: 1
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    options: ["//", "<!--", "#", "/* */"],
    answer: 0
  },
  {
    question: "Which operator is used for strict equality?",
    options: ["==", "===", "!=", "="],
    answer: 1
  }
];

let currentIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const progressEl = document.querySelector(".progress");

function loadQuestion() {
  const q = quizData[currentIndex];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach((opt, i) => {
    const div = document.createElement("label");
    div.className = "option";
    div.innerHTML = `
      <input type="radio" name="option" value="${i}">
      <span>${opt}</span>
    `;
    optionsEl.appendChild(div);
  });

  progressEl.style.width = ((currentIndex) / quizData.length) * 100 + "%";
}

nextBtn.addEventListener("click", () => {
  const selected = document.querySelector("input[name='option']:checked");
  if (!selected) {
    Swal.fire({
      icon: "warning",
      title: "Please select an option!",
      confirmButtonColor: "#6c63ff"
    });
    return;
  }

  if (parseInt(selected.value) === quizData[currentIndex].answer) {
    score++;
  }

  currentIndex++;
  if (currentIndex < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  const percent = Math.round((score / quizData.length) * 100);

  Swal.fire({
    title: "Quiz Completed 🎉",
    html: `<b>Score:</b> ${score}/${quizData.length}<br><b>Percentage:</b> ${percent}%`,
    icon: percent >= 60 ? "success" : "error",
    confirmButtonColor: "#6c63ff"
  });

  // reset after finish
  currentIndex = 0;
  score = 0;
  setTimeout(loadQuestion, 2000);
}

loadQuestion();
