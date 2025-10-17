/* === YOUR CODE ZONE START: LORD OF THE RINGS QUIZ === */
const questions = [
	{
		question: "From which Elven realm does Legolas come?",
		answers: [
			{ text: "Woodland Realm of Mirkwood", correct: true },
			{ text: "Lothlórien", correct: false },
			{ text: "Rivendell", correct: false },
			{ text: "Valinor", correct: false },
		],
	},
	{
		question: "What phrase opens the secret doors to Moria?",
		answers: [
			{ text: "Speak, friend, and enter.", correct: true },
			{ text: "The east wind shall open.", correct: false },
			{ text: "Say my name, and pass.", correct: false },
			{ text: "Open, sesame!", correct: false },
		],
	},
	{
		question: "Which weapon was reforged from the shards of Narsil?",
		answers: [
			{ text: "Andúril", correct: true },
			{ text: "Glamdring", correct: false },
			{ text: "Sting", correct: false },
			{ text: "Orcrist", correct: false },
		],
	},
	{
		question: "What was Aragorn’s true name and royal lineage?",
		answers: [
			{ text: "Elessar, heir of Isildur", correct: true },
			{ text: "Arathorn II, son of Denethor", correct: false },
			{ text: "Anárion, prince of Gondor", correct: false },
			{ text: "Elros, lord of Númenor", correct: false },
		],
	},
	{
		question: "Who forged the One Ring of Power?",
		answers: [
			{ text: "Sauron", correct: true },
			{ text: "Saruman", correct: false },
			{ text: "Celebrimbor", correct: false },
			{ text: "Morgoth", correct: false },
		],
	},
]
   
   /* === LORD OF THE RINGS QUIZ LOGIC  === */

// Connect HTML elements// 
const questionElement = document.getElementById("question")
 const answerButtons = document.getElementById("answer-buttons")
 const nextButton = document.getElementById("next-btn")
console.log(questionElement, answerButtons, nextButton)

 
// Track current question and score
let currentQuestionIndex = 0;
let score = 0;

// Start the quiz
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerText = "Next";
  showQuestion();
}

/*Theme combo sections */
/* RIVENDELL MODE – Elegant, luminous, cool blues */
const rivendellMode = {
  className: "rivendell-mode",
  description: "Elegant, luminous, cool blues ",
};

const lorienMode = {
  className: "lorien-mode",
  description: "Moonlit trees, silver-green mystique",
};

const shireMode = {
  className: "shire-mode",
  description: "Warm greens and hearthlight browns",
};

const moriaMode = {
  className: "moria-mode",
  description: "cold stone, dwarven metal, blue-grey runes",
};

const mordorMode = {
  className: "mordor-mode", description: "Fire, shadow, and molten gold"
};


// Display question and answers
function shuffleArray(array) {
	for (let i = array.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1))
		;[array[i], array[j]] = [array[j], array[i]]
	}
}

/* === 5. Mode Activation Logic (applyMode) === */

// All realm class names we might apply to <body>
const ALL_REALM_CLASSES = [
  "rivendell-mode",
  "lorien-mode",
  "shire-mode",
  "moria-mode",
  "mordor-mode",
];

// Switch the active realm on <body>
function applyMode(mode) {
  if (!mode || !mode.className) return; // safety guard

  // Remove any previous realm class
  document.body.classList.remove(...ALL_REALM_CLASSES);

  // Add the new realm class
  document.body.classList.add(mode.className);
}


function showQuestion() {
  resetState();

  const currentQuestion = questions[currentQuestionIndex]
  questionElement.textContent = currentQuestion.question;
  
  if (currentQuestionIndex === 0) applyMode(rivendellMode);
  if (currentQuestionIndex === 1) applyMode(moriaMode);
  if (currentQuestionIndex === 2) applyMode(lorienMode);
  if (currentQuestionIndex === 3) applyMode(shireMode);
  if (currentQuestionIndex === 4) applyMode(mordorMode);

  /*🎨 Scene background (optional) */
  
  if (currentQuestion.background) {
    document.body.style.backgroundImage = currentQuestion.background;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.transition = "background 0.8s ease-in-out";
  }
  

  // 🎲 Shuffle answers for randomness
  const shuffledAnswers = [...currentQuestion.answers];
  shuffleArray(shuffledAnswers);

  // Create buttons dynamically for each answer
  shuffledAnswers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("btn");
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });
}

    // Reset for next question
    function resetState() {
      nextButton.style.display = "none";
      while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
      }
    }

    // Handle user answer click
    function selectAnswer(e) {
      const selectedBtn = e.target;
      const correct = selectedBtn.dataset.correct === "true";

      if (correct) {
        selectedBtn.classList.add("correct");
        score++;
      } else {
        selectedBtn.classList.add("wrong");
      }

      // Mark all buttons for visual feedback
      Array.from(answerButtons.children).forEach(button => {
        setStatusClass(button, button.dataset.correct === "true");
      });

      nextButton.style.display = "block";
    }

    // Apply color state
    function setStatusClass(element, correct) {
      element.classList.remove("correct", "wrong");
      if (correct) {
        element.classList.add("correct");
      } else {
        element.classList.add("wrong");
      }
    }

    // Move to next question or show score
    function handleNextButton() {
      currentQuestionIndex++;
      if (currentQuestionIndex < questions.length) {
        showQuestion();
      } else {
        showScore();
      }
    }

    // Display final score
    function showScore() {
      resetState();
      questionElement.textContent = `You scored ${score} out of ${questions.length} in your Middle-earth journey!`;
      
      questionElement.classList.remove("final-score");
      void questionElement.offsetWidth; // reflow hack: resets animation
      questionElement.classList.add("final-score");

      nextButton.textContent = "Play Again";
      nextButton.style.display = "block";
      nextButton.onclick = startQuiz;
    }

    // Event Listener
    nextButton.addEventListener("click", () => {
      if (currentQuestionIndex < questions.length) {
        handleNextButton();
      } else {
        startQuiz();
      }
    });

    // Initialize quiz
    startQuiz()
  

