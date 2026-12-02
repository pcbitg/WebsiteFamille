const countriesByRegion = {
  Americas: [
    { name: "Antigua and Barbuda", code: "ag" },
    { name: "Argentina", code: "ar" },
    { name: "Bahamas", code: "bs" },
    { name: "Barbados", code: "bb" },
    { name: "Belize", code: "bz" },
    { name: "Bolivia", code: "bo" },
    { name: "Brazil", code: "br" },
    { name: "Canada", code: "ca" },
    { name: "Chile", code: "cl" },
    { name: "Colombia", code: "co" },
    { name: "Costa Rica", code: "cr" },
    { name: "Cuba", code: "cu" },
    { name: "Dominica", code: "dm" },
    { name: "Dominican Republic", code: "do" },
    { name: "Ecuador", code: "ec" },
    { name: "El Salvador", code: "sv" },
    { name: "Grenada", code: "gd" },
    { name: "Guatemala", code: "gt" },
    { name: "Guyana", code: "gy" },
    { name: "Haiti", code: "ht" },
    { name: "Honduras", code: "hn" },
    { name: "Jamaica", code: "jm" },
    { name: "Mexico", code: "mx" },
    { name: "Nicaragua", code: "ni" },
    { name: "Panama", code: "pa" },
    { name: "Paraguay", code: "py" },
    { name: "Peru", code: "pe" },
    { name: "Saint Kitts and Nevis", code: "kn" },
    { name: "Saint Lucia", code: "lc" },
    { name: "Saint Vincent and the Grenadines", code: "vc" },
    { name: "Suriname", code: "sr" },
    { name: "Trinidad and Tobago", code: "tt" },
    { name: "United States", code: "us" },
    { name: "Uruguay", code: "uy" },
    { name: "Venezuela", code: "ve" }
  ],
  Europe: [
    { name: "Albania", code: "al" },
    { name: "Andorra", code: "ad" },
    { name: "Austria", code: "at" },
    { name: "Belarus", code: "by" },
    { name: "Belgium", code: "be" },
    { name: "Bosnia and Herzegovina", code: "ba" },
    { name: "Bulgaria", code: "bg" },
    { name: "Croatia", code: "hr" },
    { name: "Cyprus", code: "cy" },
    { name: "Czechia", code: "cz" },
    { name: "Denmark", code: "dk" },
    { name: "Estonia", code: "ee" },
    { name: "Finland", code: "fi" },
    { name: "France", code: "fr" },
    { name: "Germany", code: "de" },
    { name: "Greece", code: "gr" },
    { name: "Hungary", code: "hu" },
    { name: "Iceland", code: "is" },
    { name: "Ireland", code: "ie" },
    { name: "Italy", code: "it" },
    { name: "Kosovo", code: "xk" },
    { name: "Latvia", code: "lv" },
    { name: "Liechtenstein", code: "li" },
    { name: "Lithuania", code: "lt" },
    { name: "Luxembourg", code: "lu" },
    { name: "Malta", code: "mt" },
    { name: "Moldova", code: "md" },
    { name: "Monaco", code: "mc" },
    { name: "Montenegro", code: "me" },
    { name: "Netherlands", code: "nl" },
    { name: "North Macedonia", code: "mk" },
    { name: "Norway", code: "no" },
    { name: "Poland", code: "pl" },
    { name: "Portugal", code: "pt" },
    { name: "Romania", code: "ro" },
    { name: "Russia", code: "ru" },
    { name: "San Marino", code: "sm" },
    { name: "Serbia", code: "rs" },
    { name: "Slovakia", code: "sk" },
    { name: "Slovenia", code: "si" },
    { name: "Spain", code: "es" },
    { name: "Sweden", code: "se" },
    { name: "Switzerland", code: "ch" },
    { name: "Ukraine", code: "ua" },
    { name: "United Kingdom", code: "gb" },
    { name: "Vatican City", code: "va" }
  ],
  Asia: [
    { name: "Afghanistan", code: "af" },
    { name: "Armenia", code: "am" },
    { name: "Azerbaijan", code: "az" },
    { name: "Bahrain", code: "bh" },
    { name: "Bangladesh", code: "bd" },
    { name: "Bhutan", code: "bt" },
    { name: "Brunei", code: "bn" },
    { name: "Cambodia", code: "kh" },
    { name: "China", code: "cn" },
    { name: "Georgia", code: "ge" },
    { name: "India", code: "in" },
    { name: "Indonesia", code: "id" },
    { name: "Iran", code: "ir" },
    { name: "Iraq", code: "iq" },
    { name: "Israel", code: "il" },
    { name: "Japan", code: "jp" },
    { name: "Jordan", code: "jo" },
    { name: "Kazakhstan", code: "kz" },
    { name: "Kuwait", code: "kw" },
    { name: "Kyrgyzstan", code: "kg" },
    { name: "Laos", code: "la" },
    { name: "Lebanon", code: "lb" },
    { name: "Malaysia", code: "my" },
    { name: "Maldives", code: "mv" },
    { name: "Mongolia", code: "mn" },
    { name: "Myanmar", code: "mm" },
    { name: "Nepal", code: "np" },
    { name: "North Korea", code: "kp" },
    { name: "Oman", code: "om" },
    { name: "Pakistan", code: "pk" },
    { name: "Palestine", code: "ps" },
    { name: "Philippines", code: "ph" },
    { name: "Qatar", code: "qa" },
    { name: "Saudi Arabia", code: "sa" },
    { name: "Singapore", code: "sg" },
    { name: "South Korea", code: "kr" },
    { name: "Sri Lanka", code: "lk" },
    { name: "Syria", code: "sy" },
    { name: "Taiwan", code: "tw" },
    { name: "Tajikistan", code: "tj" },
    { name: "Thailand", code: "th" },
    { name: "Timor-Leste", code: "tl" },
    { name: "Türkiye", code: "tr" },
    { name: "Turkmenistan", code: "tm" },
    { name: "United Arab Emirates", code: "ae" },
    { name: "Uzbekistan", code: "uz" },
    { name: "Vietnam", code: "vn" },
    { name: "Yemen", code: "ye" }
  ],
  Oceania: [
    { name: "Australia", code: "au" },
    { name: "Fiji", code: "fj" },
    { name: "Kiribati", code: "ki" },
    { name: "Marshall Islands", code: "mh" },
    { name: "Micronesia", code: "fm" },
    { name: "Nauru", code: "nr" },
    { name: "New Zealand", code: "nz" },
    { name: "Palau", code: "pw" },
    { name: "Papua New Guinea", code: "pg" },
    { name: "Samoa", code: "ws" },
    { name: "Solomon Islands", code: "sb" },
    { name: "Tonga", code: "to" },
    { name: "Tuvalu", code: "tv" },
    { name: "Vanuatu", code: "vu" }
  ],
  Africa: [
    { name: "Egypt", code: "eg" },
    { name: "Kenya", code: "ke" },
    { name: "Morocco", code: "ma" },
    { name: "Nigeria", code: "ng" },
    { name: "South Africa", code: "za" }
  ]
};

const countries = Object.values(countriesByRegion).flat();
const regionsToIncludeInEveryRound = ["Americas", "Europe", "Asia", "Oceania"];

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
  const regionalCountries = regionsToIncludeInEveryRound.map((region) => (
    shuffle(countriesByRegion[region])[0]
  ));
  const remainingCountries = countries.filter((country) => !regionalCountries.includes(country));
  const otherCountries = shuffle(remainingCountries).slice(0, questionCount - regionalCountries.length);
  questions = shuffle([...regionalCountries, ...otherCountries]).map(makeQuestion);
  currentQuestion = 0;
  correctAnswers = 0;
  score = 0;
  totalSpeedBonus = 0;
  totalAnswerTime = 0;
  renderQuestion();
}

startGame();
