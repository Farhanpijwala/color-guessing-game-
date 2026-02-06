let timer = document.getElementsByClassName("timer")[0];
let quizContainer = document.getElementById("container");
let nextButton = document.getElementById("next-button");
let numOfQuestions = document.getElementsByClassName("number-of-questions")[0];
let displayContainer = document.getElementById("display-container");
let scoreContainer = document.querySelector(".score-container");
let restart = document.getElementById("restart");
let userScore = document.getElementById("user-score");
let startScreen = document.querySelector(".start-screen");
let startButton = document.getElementById("start-button");

let questionCount;
let scoreCount = 0;
let count = 10;
let countdown;

let letters = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

let quizArray = [];

// Generate random element from array
const generateRandomValue = (array) =>
  array[Math.floor(Math.random() * array.length)];

// Generate random hex color
const colorGenerator = () => {
  let newColor = "#";
  for (let i = 0; i < 6; i++) {
    newColor += generateRandomValue(letters);
  }
  return newColor;
};

// Create 4 options including correct one
const populateQuiz = () => {
  quizArray = [];

  for (let i = 0; i < 5; i++) {
    let correctColor = colorGenerator();
    let optionsArray = [correctColor];

    while (optionsArray.length < 4) {
      let randomColor = colorGenerator();
      if (!optionsArray.includes(randomColor)) {
        optionsArray.push(randomColor);
      }
    }

    quizArray.push({
      correct: correctColor,
      options: optionsArray
    });
  }
};

// Display Next Question
const displayNext = () => {
  questionCount += 1;

  if (questionCount === quizArray.length) {
    displayContainer.classList.add("hide");
    scoreContainer.classList.remove("hide");

    userScore.innerHTML =
      "Your score is " + scoreCount + " out of " + quizArray.length;
  } else {
    numOfQuestions.innerHTML =
      questionCount + 1 + " of " + quizArray.length + " Question";

    quizDisplay(questionCount);

    count = 10;
    clearInterval(countdown);
    timerDisplay();
  }

  nextButton.classList.add("hide");
};

// Next Button click event
nextButton.addEventListener("click", displayNext);

// Timer Function
const timerDisplay = () => {
  countdown = setInterval(() => {
    timer.innerHTML = `<span>Time Left: </span> ${count}s`;
    count--;

    if (count < 0) {
      clearInterval(countdown);
      displayNext();
    }
  }, 1000);
};

// Display Quiz Card
const quizDisplay = (questionCount) => {
  let quizCards = document.querySelectorAll(".container-mid");

  quizCards.forEach((card) => {
    card.classList.add("hide");
  });

  quizCards[questionCount].classList.remove("hide");
};

// Quiz Creation
function quizCreator() {
  quizArray.sort(() => Math.random() - 0.5);

  for (let i of quizArray) {
    i.options.sort(() => Math.random() - 0.5);

    let div = document.createElement("div");
    div.classList.add("container-mid", "hide");

    let questionDiv = document.createElement("p");
    questionDiv.classList.add("question");
    questionDiv.innerHTML = `<div class="question-color">${i.correct}</div>`;
    div.appendChild(questionDiv);

    div.innerHTML += `
      <div class="button-container">
        <button class="option-div" style="background:${i.options[0]}" data-option="${i.options[0]}"></button>
        <button class="option-div" style="background:${i.options[1]}" data-option="${i.options[1]}"></button>
        <button class="option-div" style="background:${i.options[2]}" data-option="${i.options[2]}"></button>
        <button class="option-div" style="background:${i.options[3]}" data-option="${i.options[3]}"></button>
      </div>
    `;

    quizContainer.appendChild(div);
  }

  // Add click event for all buttons
  let optionButtons = document.querySelectorAll(".option-div");
  optionButtons.forEach((button) => {
    button.addEventListener("click", () => checker(button));
  });
}

// Answer Checker
function checker(userOption) {
  let userSolution = userOption.getAttribute("data-option");

  let question =
    document.getElementsByClassName("container-mid")[questionCount];
  let options = question.querySelectorAll(".option-div");

  if (userSolution === quizArray[questionCount].correct) {
    userOption.classList.add("correct");
    scoreCount++;
  } else {
    userOption.classList.add("incorrect");

    options.forEach((element) => {
      if (element.getAttribute("data-option") === quizArray[questionCount].correct) {
        element.classList.add("correct");
      }
    });
  }

  clearInterval(countdown);

  options.forEach((element) => {
    element.disabled = true;
  });

  nextButton.classList.remove("hide");
}

// Initial Start
function initial() {
  nextButton.classList.add("hide");
  quizContainer.innerHTML = "";
  questionCount = 0;
  scoreCount = 0;
  clearInterval(countdown);
  count = 10;

  numOfQuestions.innerHTML = "1 of " + quizArray.length + " Question";

  timerDisplay();
  quizCreator();
  quizDisplay(questionCount);
}

// Restart Game
restart.addEventListener("click", () => {
  populateQuiz();
  initial();
  displayContainer.classList.remove("hide");
  scoreContainer.classList.add("hide");
});

// Start Game
startButton.addEventListener("click", () => {
  startScreen.classList.add("hide");
  displayContainer.classList.remove("hide");
  populateQuiz();
  initial();
});
