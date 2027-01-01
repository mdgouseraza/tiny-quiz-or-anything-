const questions = [
  {q: "What is the output of 1 + 1 in JavaScript?", choices: ["1", "2", "'11'", "undefined"], a: 1},
  {q: "Which language is primarily used for web styling?", choices: ["JavaScript", "Python", "CSS", "C++"], a: 2},
  {q: "HTML stands for?", choices: ["HyperText Markup Language", "HighText Machine Language", "Hyperlink Text Mark Language", "None"], a: 0}
];

let idx = 0, score = 0, answered = false, completed = false;
const byId = id => document.getElementById(id);
const question = byId("question"), choices = byId("choices"), result = byId("result"), next = byId("nextBtn");
const progress = byId("progress"), progressText = byId("progressText"), scoreText = byId("scoreText");
progress.max = questions.length;

function render() {
  answered = false;
  completed = false;
  const item = questions[idx];
  question.textContent = item.q;
  progressText.textContent = "Question " + (idx + 1) + " of " + questions.length;
  progress.value = idx;
  scoreText.textContent = "Score: " + score;
  result.textContent = "";
  next.textContent = idx === questions.length - 1 ? "View results" : "Next question";
  next.disabled = true;
  choices.replaceChildren();
  item.choices.forEach((text, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice";
    button.textContent = text;
    button.addEventListener("click", () => {
      if (answered) return;
      answered = true;
      if (i === item.a) score++;
      scoreText.textContent = "Score: " + score;
      progress.value = idx + 1;
      result.textContent = i === item.a ? "Correct!" : "Correct answer: " + item.choices[item.a];
      Array.from(choices.children).forEach((choice, n) => {
        choice.disabled = true;
        if (n === item.a) choice.classList.add("correct");
        else if (n === i) choice.classList.add("incorrect");
      });
      next.disabled = false;
    });
    choices.append(button);
  });
}

next.addEventListener("click", () => {
  if (completed) {
    idx = 0;
    score = 0;
    render();
  } else if (answered && idx < questions.length - 1) {
    idx++;
    render();
  } else if (answered) {
    completed = true;
    question.textContent = "Quiz complete!";
    progressText.textContent = "All questions answered";
    choices.replaceChildren();
    result.textContent = "Final score: " + score + " / " + questions.length;
    next.textContent = "Try again";
  }
});
render();
