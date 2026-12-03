const quizQuestions = [
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language"
  },
  {
    question: "Which language is used to style web pages?",
    answer: "css"
  },
  {
    question: "Which programming language runs in the browser to make web pages interactive?",
    answer: "javascript"
  },
  {
    question: "What is the capital of France?",
    answer: "paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    answer: "mars"
  },
  {
    question: "What is 15 + 27?",
    answer: "42"
  }
];

// Function to run the quiz game
function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    const currentQuestion = quizQuestions[i];

    const userAnswer = prompt(
      `Question ${i + 1} of ${quizQuestions.length}\n\n${currentQuestion.question}\n\nYour answer:`
    );

    const normalizedAnswer = userAnswer
      ? userAnswer.toLowerCase().trim()
      : "";

    if (
      normalizedAnswer ===
      currentQuestion.answer.toLowerCase().trim()
    ) {
      score++;
      alert("Correct!");
    } else {
      alert(
        "Wrong! The correct answer is: " +
        currentQuestion.answer
      );
    }
  }

  // Show final score
  const total = quizQuestions.length;

  let message = `Quiz Over! Your final score is ${score} out of ${total}.`;

  if (score === total) {
    message += "\nExcellent! You got a perfect score!";
  } else if (score >= total / 2) {
    message += "\nGood job! Keep practicing!";
  } else {
    message += "\nKeep learning and try again!";
  }

  alert(message);
}

// Start the quiz
runQuiz();