const countries = [
  { name: "Argentina", code: "ar" },
  { name: "Australia", code: "au" },
  { name: "Belgium", code: "be" },
  { name: "Brazil", code: "br" },
  { name: "Canada", code: "ca" },
  { name: "China", code: "cn" },
  { name: "Denmark", code: "dk" },
  { name: "Egypt", code: "eg" },
  { name: "Finland", code: "fi" },
  { name: "France", code: "fr" },
  { name: "Germany", code: "de" },
  { name: "Greece", code: "gr" },
  { name: "India", code: "in" },
  { name: "Indonesia", code: "id" },
  { name: "Ireland", code: "ie" },
  { name: "Israel", code: "il" },
  { name: "Italy", code: "it" },
  { name: "Japan", code: "jp" },
  { name: "Kenya", code: "ke" },
  { name: "Mexico", code: "mx" },
  { name: "Morocco", code: "ma" },
  { name: "Netherlands", code: "nl" },
  { name: "New Zealand", code: "nz" },
  { name: "Nigeria", code: "ng" },
  { name: "Norway", code: "no" },
  { name: "Poland", code: "pl" },
  { name: "Portugal", code: "pt" },
  { name: "Russia", code: "ru" },
  { name: "Saudi Arabia", code: "sa" },
  { name: "South Africa", code: "za" },
  { name: "South Korea", code: "kr" },
  { name: "Spain", code: "es" },
  { name: "Sweden", code: "se" },
  { name: "Switzerland", code: "ch" },
  { name: "Thailand", code: "th" },
  { name: "Turkey", code: "tr" },
  { name: "Ukraine", code: "ua" },
  { name: "United Arab Emirates", code: "ae" },
  { name: "United Kingdom", code: "gb" },
  { name: "United States", code: "us" },
  { name: "Vietnam", code: "vn" }
];

const questionCount = 10;
const quizContent = document.querySelector("#quiz-content");
const questionCountLabel = document.querySelector("#question-count");
const gameTimeLabel = document.querySelector("#game-time");
const gameScoreLabel = document.querySelector("#game-score");

let questions = [];
let currentQuestion = 0;
let correctAnswers = 0;
let score = 0;
let totalSpeedBonus = 0;
let totalAnswerTime = 0;
let questionStartedAt = null;
let questionElapsedSeconds = 0;
let timerId;

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

function flagUrl(country) {
  return `https://flagcdn.com/w160/${country.code}.png`;
}

function waitForImage(image) {
  return new Promise((resolve) => {
    if (image.complete) {
      resolve(image.naturalWidth > 0);
      return;
    }

    const finish = () => {
      image.removeEventListener("load", finish);
      image.removeEventListener("error", finish);
      resolve(image.naturalWidth > 0);
    };

    image.addEventListener("load", finish, { once: true });
    image.addEventListener("error", finish, { once: true });
  });
}

function createFlag(country, className) {
  const image = document.createElement("img");
  image.className = className;
  image.src = flagUrl(country);
  image.alt = `Flag of ${country.name}`;
  image.width = 160;
  image.height = 120;
  image.loading = "eager";
  return image;
}

function formatTime(seconds) {
  const wholeSeconds = Math.floor(seconds);
  const minutes = Math.floor(wholeSeconds / 60);
  const remainingSeconds = (wholeSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

function updateStats() {
  questionCountLabel.textContent = `Question ${Math.min(currentQuestion + 1, questionCount)} of ${questionCount}`;
  const elapsedSeconds = questionStartedAt === null
    ? questionElapsedSeconds
    : (performance.now() - questionStartedAt) / 1000;
  gameTimeLabel.textContent = `Time ${formatTime(elapsedSeconds)}`;
  gameScoreLabel.textContent = `Score ${score}`;
}

function makeQuestion(country) {
  const askForFlag = Math.random() < 0.5;
  const choices = shuffle([
    country,
    ...shuffle(countries.filter((candidate) => candidate !== country)).slice(0, 3)
  ]);
  return { country, choices, askForFlag };
}

async function renderQuestion() {
  const question = questions[currentQuestion];
  const imagePromises = [];
  questionStartedAt = null;
  questionElapsedSeconds = 0;
  updateStats();

  const prompt = document.createElement("h2");
  prompt.className = "question-prompt";
  prompt.id = "question-prompt";
  prompt.textContent = question.askForFlag
    ? `Which flag belongs to ${question.country.name}?`
    : "Which country does this flag belong to?";

  quizContent.replaceChildren(prompt);

  if (!question.askForFlag) {
    const figure = document.createElement("figure");
    figure.className = "question-flag";
    const image = createFlag(question.country, "large-flag");
    figure.append(image);
    quizContent.append(figure);
    imagePromises.push(waitForImage(image));
  }

  const options = document.createElement("div");
  options.className = "answer-options";
  options.setAttribute("role", "group");
  options.setAttribute("aria-labelledby", prompt.id);

  question.choices.forEach((country) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = question.askForFlag
      ? "answer-button flag-answer"
      : "answer-button";
    button.setAttribute("aria-label", question.askForFlag ? `Flag of ${country.name}` : country.name);
    button.disabled = true;

    if (question.askForFlag) {
      const image = createFlag(country, "choice-flag");
      button.append(image);
      imagePromises.push(waitForImage(image));
    } else {
      button.textContent = country.name;
    }

    button.addEventListener("click", () => selectAnswer(button, country));
    options.append(button);
  });

  quizContent.append(options);
  const imageStatus = document.createElement("p");
  imageStatus.className = "image-status";
  imageStatus.setAttribute("aria-live", "polite");
  imageStatus.textContent = "Loading flags…";
  quizContent.append(imageStatus);

  const imageResults = await Promise.all(imagePromises);
  if (questions[currentQuestion] !== question) {
    return;
  }

  if (imageResults.some((loaded) => !loaded)) {
    imageStatus.classList.add("is-error");
    imageStatus.textContent = "A flag image could not be loaded. Check your connection and retry.";
    const retryButton = document.createElement("button");
    retryButton.type = "button";
    retryButton.className = "next-button";
    retryButton.textContent = "Retry loading flags";
    retryButton.addEventListener("click", renderQuestion);
    quizContent.append(retryButton);
    return;
  }

  imageStatus.remove();
  options.querySelectorAll("button").forEach((button) => {
    button.disabled = false;
  });
  await new Promise((resolve) => {
    window.requestAnimationFrame(() => window.requestAnimationFrame(resolve));
  });
  if (questions[currentQuestion] !== question) {
    return;
  }

  questionStartedAt = performance.now();
  timerId = window.setInterval(updateStats, 100);
  updateStats();
}

function selectAnswer(selectedButton, selectedCountry) {
  if (questionStartedAt === null) {
    return;
  }

  const question = questions[currentQuestion];
  const isCorrect = selectedCountry === question.country;
  const answerTime = (performance.now() - questionStartedAt) / 1000;
  const speedBonus = isCorrect ? Math.max(0, 10 - Math.floor(answerTime)) : 0;
  const buttons = quizContent.querySelectorAll(".answer-button");

  window.clearInterval(timerId);
  timerId = undefined;
  questionStartedAt = null;
  questionElapsedSeconds = answerTime;
  totalAnswerTime += answerTime;

  buttons.forEach((button) => {
    button.disabled = true;
    if (button === selectedButton && !isCorrect) {
      button.classList.add("is-incorrect");
    }
    if (button.getAttribute("aria-label") === (question.askForFlag
      ? `Flag of ${question.country.name}`
      : question.country.name)) {
      button.classList.add("is-correct");
    }
  });

  if (isCorrect) {
    correctAnswers += 1;
    score += 100 + speedBonus;
    totalSpeedBonus += speedBonus;
  }

  const feedback = document.createElement("p");
  feedback.className = "feedback";
  feedback.setAttribute("aria-live", "polite");
  feedback.textContent = isCorrect
    ? `Correct! +${100 + speedBonus} points (${speedBonus} speed bonus).`
    : question.askForFlag
      ? ""
      : `Not quite. The answer is ${question.country.name}.`;
  quizContent.append(feedback);

  const nextButton = document.createElement("button");
  nextButton.type = "button";
  nextButton.className = "next-button";
  nextButton.textContent = currentQuestion === questionCount - 1 ? "See your score" : "Next question";
  nextButton.addEventListener("click", () => {
    currentQuestion += 1;
    if (currentQuestion === questionCount) {
      showResults();
    } else {
      renderQuestion();
    }
  });
  quizContent.append(nextButton);
  updateStats();
}

function showResults() {
  window.clearInterval(timerId);
  timerId = undefined;
  questionStartedAt = null;
  questionCountLabel.textContent = "Quiz complete";
  gameTimeLabel.textContent = `Time ${formatTime(totalAnswerTime)}`;
  gameScoreLabel.textContent = `Score ${score}`;

  const results = document.createElement("div");
  results.className = "results";

  const heading = document.createElement("h2");
  heading.textContent = "Nice work!";
  const finalScore = document.createElement("p");
  finalScore.className = "final-score";
  finalScore.textContent = `${score} points`;
  const summary = document.createElement("p");
  summary.textContent = `You got ${correctAnswers} out of ${questionCount} right, with ${totalSpeedBonus} speed bonus points. Total answering time: ${formatTime(totalAnswerTime)}.`;
  const playAgain = document.createElement("button");
  playAgain.type = "button";
  playAgain.className = "next-button";
  playAgain.textContent = "Play again";
  playAgain.addEventListener("click", startGame);

  results.append(heading, finalScore, summary, playAgain);
  quizContent.replaceChildren(results);
}

function startGame() {
  window.clearInterval(timerId);
  questions = shuffle(countries).slice(0, questionCount).map(makeQuestion);
  currentQuestion = 0;
  correctAnswers = 0;
  score = 0;
  totalSpeedBonus = 0;
  totalAnswerTime = 0;
  renderQuestion();
}

startGame();
