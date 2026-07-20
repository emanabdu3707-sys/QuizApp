const configContainer = document.querySelector(".config-container");
const quizContainer = document.querySelector(".quiz-container");
const answerOptions = document.querySelector(".answer-options");
const nextQuestionBtn = document.querySelector(".next-question-btn");
const questionStatus = document.querySelector(".question-status");
const timerDisplay = document.querySelector(".time-duration");
const resultContainer = document.querySelector(".result-container");

// QUIZ STATE
const QUIZ_TIME_LIMIT = 15;
let currentTime = QUIZ_TIME_LIMIT;
let timer = null;
let quizCategory = "programming";
let numberOfQuestions = 5;
let currentQuestion = null;
let answered = false;
const questionsIndexHistory = [];
let correctAnswersCount = 0;

// SHOW RESULT
const showQuizResult = () => {
  quizContainer.style.display = "none";
  resultContainer.style.display = "block";

  document.querySelector(".result-message").innerHTML = `
    You answered <b>${correctAnswersCount}</b> out of
    <b>${numberOfQuestions}</b> questions correctly 🎉
  `;
};

// RESET TIMER
const resetTimer = () => {
  clearInterval(timer);
  currentTime = QUIZ_TIME_LIMIT;
  timerDisplay.textContent = `${currentTime}s`;
};

// START TIMER
const startTimer = () => {
  timer = setInterval(() => {
    currentTime--;
    timerDisplay.textContent = `${currentTime}s`;

    if (currentTime <= 0) {
      clearInterval(timer);
      handleAnswer(null); // time out
    }
  }, 1000);
};

// GET RANDOM QUESTION (NO REPEAT)
const getRandomQuestion = () => {
  const categoryObj = questions.find(
    cat => cat.category.toLowerCase() === quizCategory.toLowerCase()
  );

  if (!categoryObj) return null;

  const allQuestions = categoryObj.questions;

  const availableIndexes = allQuestions
    .map((_, index) => index)
    .filter(index => !questionsIndexHistory.includes(index));

  if (availableIndexes.length === 0) return null;

  const randomIndex =
    availableIndexes[Math.floor(Math.random() * availableIndexes.length)];

  questionsIndexHistory.push(randomIndex);

  return allQuestions[randomIndex];
};

// HANDLE ANSWER
const handleAnswer = (selectedIndex) => {
  if (answered) return;
  answered = true;

  clearInterval(timer);

  
  if (selectedIndex === currentQuestion.correctanswer) {
    correctAnswersCount++;
  }

  const options = document.querySelectorAll(".answer-option");

  options.forEach((option, index) => {
    if (index === currentQuestion.correctanswer) {
      option.classList.add("correct");
      option.insertAdjacentHTML(
        "beforeend",
        `<span class="material-symbols-rounded">check_circle</span>`
      );
    } else if (index === selectedIndex) {
      option.classList.add("incorrect");
      option.insertAdjacentHTML(
        "beforeend",
        `<span class="material-symbols-rounded">cancel</span>`
      );
    }

    option.style.pointerEvents = "none";
  });

  nextQuestionBtn.style.visibility = "visible";
  quizContainer.querySelector(".quiz-timer").style.background = "#cf2a2a";
};

// RENDER QUESTION
const renderQuestion = () => {
  
  if (questionsIndexHistory.length >= numberOfQuestions) {
    showQuizResult();
    return;
  }

  answered = false;
  currentQuestion = getRandomQuestion();
  if (!currentQuestion) return;

  resetTimer();
  startTimer();

  answerOptions.innerHTML = "";
  nextQuestionBtn.style.visibility = "hidden";
   quizContainer.querySelector(".quiz-timer").style.background = "#6c0404";
  document.querySelector(".question-text").textContent =
    currentQuestion.question;

  questionStatus.innerHTML = `
    <b>${questionsIndexHistory.length}</b> of
    <b>${numberOfQuestions}</b> Questions
  `;

  currentQuestion.options.forEach((text, index) => {
    const li = document.createElement("li");
    li.classList.add("answer-option");
    li.textContent = text;

    li.addEventListener("click", () => handleAnswer(index));

    answerOptions.appendChild(li);
  });
};

// STRAT QUIZ 
const stratQuiz = () => {
    configContainer.style.display = "none";
    quizContainer.style.display = "block";

    // UPSATE THE QUIZ CATEGORY 
    quizCategory = configContainer.querySelector(".category-option.active").textContent;
    numberOfQuestions = parseInt(configContainer.querySelector(".question-option.active").textContent);
    
     
    renderQuestion();
}

// HIGHLIGHT THE SELECTED OPTION 
document.querySelectorAll(".category-option, .question-option").forEach(option => {
    option.addEventListener("click", () => {
     option.parentNode.querySelector(".active").classList.remove("active");
     option.classList.add("active");
    });
});

// RESET THE QUIZ AND RETURN TO THE CONFIGURATION CONTAINER
 const resetQuiz = () => {
    resetTimer();
    correctAnswersCount = 0;
    questionsIndexHistory.length = 0;
    configContainer.style.display = "block";
    resultContainer.style.display = "none";

 }
// START QUIZ


nextQuestionBtn.addEventListener("click", renderQuestion);

const tryAgainBtn = document.querySelector(".try-again-btn");
if (tryAgainBtn) {
    tryAgainBtn.addEventListener("click",resetQuiz);
}

const startQuizBtn = document.querySelector(".start-quiz-btn");
if (startQuizBtn) {
    startQuizBtn.addEventListener("click", stratQuiz);
}