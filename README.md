# Interactive JavaScript Quiz Game - Assignment 4 (Anshika Tyagi)

An interactive browser-based general knowledge and web development quiz game built with HTML5 and vanilla JavaScript, utilizing browser dialog boxes (`prompt()` and `alert()`) for real-time user input, instant feedback, and automated score evaluation.

## Sections & Features Implemented

* **Minimalist Entry Page (`index.html`):** Displays the main heading ("Assignment 4") and loads the external `script.js` file to automatically launch the quiz upon opening.
* **Question Bank Array (`quizQuestions`):** Stores 6 structured question-and-answer objects covering web fundamentals (HTML, CSS, JavaScript) and general knowledge.
* **Interactive Quiz Loop (`runQuiz()`):** Iterates through each question sequentially using `prompt()` dialogs, showing the user's current progress (e.g., *Question 1 of 6*).
* **Input Normalization & Validation:** Converts user responses to lowercase and trims extra whitespace (`.toLowerCase().trim()`) so answers are graded accurately regardless of capitalization or extra spaces.
* **Instant Feedback Alerts:** Displays immediate `alert()` pop-ups confirming `"Correct!"` or revealing the exact right answer when incorrect.
* **Final Score & Performance Summary:** Calculates the total score out of 6 and displays a customized performance message (Perfect score, Good job, or Keep learning) via a final `alert()` box.

## Core Logic & Techniques Used

* **JavaScript Data Structures:** Array of objects (`quizQuestions`) to cleanly organize question-answer pairs.
* **Control Flow & Loops:** `for` loop to iterate through questions and `if / else if / else` conditional statements for answer checking and final feedback tiering.
* **String Manipulation:** `.toLowerCase()` and `.trim()` methods for case-insensitive input sanitization.
* **Browser Web APIs:** Native `window.prompt()` and `window.alert()` dialogs for user interaction without needing custom CSS modals or form elements.
* **Responsiveness / Breakpoints:** Because this project relies on native browser `prompt()` and `alert()` dialogs alongside a minimal semantic HTML heading (`<h1>`), it adapts natively to any desktop or mobile browser viewport without custom CSS `@media` breakpoints.

## How to Open Locally

1. Download or clone this repository to your computer.
2. Ensure both `index.html` and `script.js` are saved in the same folder.
3. Double-click `index.html` to open it in any web browser (Chrome, Edge, Firefox), or open the folder in VS Code and run it with **Live Server**—the quiz pop-up will start automatically.

## Links

* **Live Website:** [View Live Quiz] https://anshika-2026.github.io/WEB-DEV-Assignment-4/Assignment%204/


