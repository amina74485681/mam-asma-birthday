
// Birthday surprise button
const surpriseBtn = document.getElementById("surpriseBtn");
const quiz = document.querySelector(".math-quiz");

if (surpriseBtn) {
    surpriseBtn.addEventListener("click", function () {
        quiz.scrollIntoView({ behavior: "smooth" });
    });
}

// Maths quiz questions
const questions = [
    {
        question: "If 3x + 7 = 28, what is x?",
        answers: ["5", "7", "9", "6"],
        correct: 1
    },
    {
        question: "What is the value of √625?",
        answers: ["15", "20", "25", "35"],
        correct: 2
    },
    {
        question: "If x² = 144, what is the positive value of x?",
        answers: ["10", "12", "14", "16"],
        correct: 1
    },
    {
        question: "What is (2³ × 2⁴) ÷ 2²?",
        answers: ["16", "24", "32", "64"],
        correct: 2
    },
    {
        question: "Solve: 2(x - 3) = 18",
        answers: ["9", "10", "12", "15"],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");
const scoreElement = document.getElementById("score");
const nextBtn = document.getElementById("nextBtn");
const quizResult = document.getElementById("quizResult");
const openLetterBtn = document.getElementById("openLetterBtn");

function showQuestion() {
    const q = questions[currentQuestion];
   const progress = ((currentQuestion + 1) / questions.length) * 100;

document.getElementById("progressBar").style.width =
    progress + "%";

document.getElementById("progressText").textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;
    questionElement.textContent =
        `Question ${currentQuestion + 1}: ${q.question}`;

    answersElement.innerHTML = "";
    feedbackElement.textContent = "";
    nextBtn.hidden = true;

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer-btn";

        button.addEventListener("click", function () {
            checkAnswer(index);
        });

        answersElement.appendChild(button);
    });
}

function checkAnswer(selected) {
    const q = questions[currentQuestion];
    const buttons = answersElement.querySelectorAll("button");

    buttons.forEach(button => button.disabled = true);

    if (selected === q.correct) {
        score++;
        feedbackElement.textContent = "Correct answer! ✨";
    } else {
        feedbackElement.textContent =
            "Good try! The correct answer is " + q.answers[q.correct];
    }

    scoreElement.textContent = `Score: ${score} / 5`;

    nextBtn.hidden = false;
    nextBtn.textContent =
        currentQuestion === questions.length - 1
            ? "Finish Challenge"
            : "Next Question";
}

nextBtn.addEventListener("click", function () {
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        questionElement.hidden = true;
        answersElement.hidden = true;
        feedbackElement.hidden = true;
        nextBtn.hidden = true;
        scoreElement.hidden = true;
        quizResult.hidden = false;
        document.querySelector(".progress-container").hidden = true;
document.getElementById("progressText").hidden = true;
        quizResult.querySelector("p").textContent =
            `You scored ${score} out of 5. Well done, Mam Asma!`;
    }
});

// Reveal the personal birthday letter
openLetterBtn.addEventListener("click", function () {
    const message = document.getElementById("message");

    message.hidden = false;
    quizResult.hidden = true;
    message.scrollIntoView({ behavior: "smooth" });
});

showQuestion();

