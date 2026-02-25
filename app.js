// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const submitBtn = document.getElementById('submit-btn');
const retakeBtn = document.getElementById('retake-btn');
const shareBtn = document.getElementById('share-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const feedbackSection = document.getElementById('feedback-section');
const feedbackText = document.getElementById('feedback-text');

const progressBar = document.getElementById('progress-bar');
const timeLeftSpan = document.getElementById('time-left');
const currentNumSpan = document.getElementById('current-question-num');
const totalNumSpan = document.getElementById('total-questions-num');

const finalScoreSpan = document.getElementById('final-score');
const maxScoreSpan = document.getElementById('max-score');
const resultMessage = document.getElementById('result-message');

// State
let allQuestions = [];
let currentQuizQuestions = [];
let currentIndex = 0;
let score = 0;
let timerMode = 15; // 15 seconds per question
let currentTimer;
let selectedOptionIndex = null;
let isAnswerSubmitted = false;

// Initialization
function init() {
    loadQuestions();

    startBtn.addEventListener('click', startQuiz);
    submitBtn.addEventListener('click', handleAnswerSubmit);
    retakeBtn.addEventListener('click', resetQuiz);
    shareBtn.addEventListener('click', shareResult);
}

// Load Questions from localStorage
function loadQuestions() {
    const defaultMAITQuestions = [
        { id: 1, questionText: "When was MAIT established?", options: ["1999", "2001", "1995", "1998"], answer: 1 },
        { id: 2, questionText: "Who is the founder of MAIT?", options: ["Dr. A.P.J. Abdul Kalam", "Dr. Nand Kishore Garg", "Shri Atal Vajpayee", "Dr. Manmohan Singh"], answer: 2 },
        { id: 3, questionText: "Which university is MAIT affiliated with?", options: ["DU", "JNU", "GGSIPU", "IGNOU"], answer: 3 },
        { id: 4, questionText: "What is the motto of MAIT?", options: ["Knowledge is Power", "Service Before Self", "Karmanye Vadhikaraste...", "Truth Alone Triumphs"], answer: 3 },
        { id: 5, questionText: "Which stream is NOT offered at MAIT?", options: ["CSE", "IT", "Civil", "ECE"], answer: 3 },
        { id: 6, questionText: "MAIT campus is located in which sector of Rohini?", options: ["Sector 18", "Sector 22", "Sector 11", "Sector 25"], answer: 2 },
        { id: 7, questionText: "Which PG program is offered by MAIT?", options: ["M.Tech", "MCA", "MBA", "M.Sc"], answer: 3 },
        { id: 8, questionText: "What is the name of MAIT's fest?", options: ["Moksha", "Anugoonj", "Techsurge & Mridang", "Engifest"], answer: 3 },
        { id: 9, questionText: "Which body accredited MAIT?", options: ["NBA", "MCI", "BCI", "NCTE"], answer: 1 },
        { id: 10, questionText: "Approx campus area of MAIT?", options: ["5 Acres", "10.5 Acres", "25 Acres", "50 Acres"], answer: 2 }
    ];

    const stored = localStorage.getItem('mait_quiz_questions');
    if (stored) {
        allQuestions = JSON.parse(stored);
        if (allQuestions.length === 0) allQuestions = defaultMAITQuestions;
    } else {
        allQuestions = [...defaultMAITQuestions];
        localStorage.setItem('mait_quiz_questions', JSON.stringify(allQuestions));
    }
}

// Fisher-Yates Shuffle
function shuffle(array) {
    let curr = array.length, randomIndex;
    while (curr !== 0) {
        randomIndex = Math.floor(Math.random() * curr);
        curr--;
        [array[curr], array[randomIndex]] = [array[randomIndex], array[curr]];
    }
    return array;
}

// Start Quiz logic
function startQuiz() {
    if (allQuestions.length === 0) {
        alert("No questions available! Please add via Admin Dashboard.");
        return;
    }

    // Copy the pool to avoid mutating it globally
    currentQuizQuestions = [...allQuestions];

    // Randomize Questions
    shuffle(currentQuizQuestions);

    // Limits max questions to 10
    if (currentQuizQuestions.length > 10) {
        currentQuizQuestions = currentQuizQuestions.slice(0, 10);
    }

    currentIndex = 0;
    score = 0;

    totalNumSpan.textContent = currentQuizQuestions.length;
    maxScoreSpan.textContent = currentQuizQuestions.length;

    // UI Change
    startScreen.classList.remove('active-screen');
    startScreen.classList.add('d-none');

    quizScreen.classList.remove('d-none');
    quizScreen.classList.add('active-screen');

    loadQuestion();
}

// Load Question
function loadQuestion() {
    isAnswerSubmitted = false;
    selectedOptionIndex = null;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submit Answer';

    hideFeedback();

    const q = currentQuizQuestions[currentIndex];
    currentNumSpan.textContent = currentIndex + 1;
    questionText.textContent = q.questionText;

    // Update Progress
    const progressPerc = (currentIndex / currentQuizQuestions.length) * 100;
    progressBar.style.width = \`\${progressPerc}%\`;
    progressBar.setAttribute("aria-valuenow", progressPerc);
    
    // Clear old options
    optionsContainer.innerHTML = '';
    
    // Render new options
    q.options.forEach((optText, i) => {
        const btn = document.createElement('button');
        // Setting up flat option styling with Bootstrap utility classes
        btn.className = 'option-btn btn btn-outline-secondary rounded-0 border-2 text-start p-3 fw-bold';
        btn.textContent = optText;
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', 'false');
        btn.tabIndex = 0; // Keyboard focus
        
        btn.addEventListener('click', () => selectOption(i, btn));
        
        // Accessibility Support (keyboard space/enter)
        btn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                selectOption(i, btn);
            }
        });
        
        optionsContainer.appendChild(btn);
    });
    
    startTimer();
}

// Option Select
function selectOption(index, btnElem) {
    if (isAnswerSubmitted) return; // Disallow changes after submit
    
    selectedOptionIndex = index;
    
    const allBtns = optionsContainer.querySelectorAll('.option-btn');
    allBtns.forEach(b => {
        b.classList.remove('selected');
        b.setAttribute('aria-checked', 'false');
    });
    
    btnElem.classList.add('selected');
    btnElem.setAttribute('aria-checked', 'true');
    
    submitBtn.disabled = false;
}

// Timer
function startTimer() {
    clearInterval(currentTimer);
    let timeLeft = timerMode;
    timeLeftSpan.textContent = timeLeft;
    
    currentTimer = setInterval(() => {
        timeLeft--;
        timeLeftSpan.textContent = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(currentTimer);
            handleTimeUp();
        }
    }, 1000);
}

// Handle Time Up
function handleTimeUp() {
    if (isAnswerSubmitted) return;
    
    isAnswerSubmitted = true;
    submitBtn.disabled = false; // allow to proceed to next
    
    // Reveal correct answer
    const q = currentQuizQuestions[currentIndex];
    const correctIdx = q.answer - 1;
    
    const allBtns = optionsContainer.querySelectorAll('.option-btn');
    allBtns.forEach((btn, i) => {
        btn.disabled = true; // freeze clicks
        btn.classList.remove('btn-outline-secondary');
        if (i === correctIdx) {
            btn.classList.add('correct');
        }
    });
    
    showFeedback(false, "Time's up! The correct answer was highlighted.");
    prepareNextStep();
}

// Answer Submit
function handleAnswerSubmit() {
    if (isAnswerSubmitted) {
        nextQuestion();
        return;
    }
    
    clearInterval(currentTimer);
    isAnswerSubmitted = true;
    
    const q = currentQuizQuestions[currentIndex];
    const correctIdx = q.answer - 1;
    const isCorrect = (selectedOptionIndex === correctIdx);
    
    const allBtns = optionsContainer.querySelectorAll('.option-btn');
    allBtns.forEach((btn, i) => {
        btn.disabled = true;
        btn.classList.remove('btn-outline-secondary');
        
        if (i === correctIdx) {
            btn.classList.add('correct');
        } else if (i === selectedOptionIndex) {
            btn.classList.add('wrong');
        }
    });
    
    if (isCorrect) {
        score++;
        showFeedback(true, "Correct! Well done.");
    } else {
        showFeedback(false, "Incorrect! The right answer was " + q.options[correctIdx] + ".");
    }
    
    prepareNextStep();
}

// Display Feedback Box
function showFeedback(isCorrect, text) {
    feedbackText.textContent = text;
    // Remove d-none to display, assign proper colors
    feedbackSection.classList.remove('d-none');
    
    if(isCorrect) {
        feedbackSection.classList.remove('feedback-wrong');
        feedbackSection.classList.add('feedback-correct');
    } else {
        feedbackSection.classList.remove('feedback-correct');
        feedbackSection.classList.add('feedback-wrong');
    }
}

function hideFeedback() {
    feedbackSection.classList.add('d-none');
    feedbackSection.classList.remove('feedback-correct', 'feedback-wrong');
}

// Prepare next step
function prepareNextStep() {
    if (currentIndex < currentQuizQuestions.length - 1) {
        submitBtn.textContent = 'Next Question →';
    } else {
        submitBtn.textContent = 'See Results';
    }
}

// Next Question Logic
function nextQuestion() {
    if (currentIndex < currentQuizQuestions.length - 1) {
        currentIndex++;
        loadQuestion();
    } else {
        endQuiz();
    }
}

// End Quiz
function endQuiz() {
    quizScreen.classList.remove('active-screen');
    quizScreen.classList.add('d-none');
    
    resultScreen.classList.remove('d-none');
    resultScreen.classList.add('active-screen');
    
    finalScoreSpan.textContent = score;
    
    const perc = (score / currentQuizQuestions.length) * 100;
    if (perc === 100) {
        resultMessage.textContent = "Perfect! You're a true MAIT expert.";
    } else if (perc >= 70) {
        resultMessage.textContent = "Great job! You know MAIT quite well.";
    } else if (perc >= 40) {
        resultMessage.textContent = "Good try! Maybe read up a bit more on MAIT's history.";
    } else {
        resultMessage.textContent = "Better luck next time! Learning about MAIT is fun.";
    }
}

// Reset via Retake
function resetQuiz() {
    resultScreen.classList.remove('active-screen');
    resultScreen.classList.add('d-none');
    startQuiz(); // Reloads new shuffled batch and starts
}

// Share Result using html2canvas & native share api
function shareResult() {
    const card = document.querySelector('.score-card');
    shareBtn.textContent = "Processing...";
    shareBtn.disabled = true;
    
    if (typeof html2canvas === 'function') {
        html2canvas(card, {
            backgroundColor: '#212529', // forcing dark background so output resolves cleanly
        }).then(canvas => {
            const imgData = canvas.toDataURL("image/png");
            
            const link = document.createElement('a');
            link.download = 'MAIT_Quiz_Result.png';
            link.href = imgData;
            link.click();
            
            shareBtn.textContent = "DOWNLOADED!";
            setTimeout(() => {
                shareBtn.textContent = "DOWNLOAD SCREENSHOT";
                shareBtn.disabled = false;
            }, 3000);
        }).catch(err => {
            console.error("Screenshot failed:", err);
            alert("Failed to capture screenshot.");
            shareBtn.textContent = "DOWNLOAD SCREENSHOT";
            shareBtn.disabled = false;
        });
    } else {
        alert("Screenshot utility not loaded.");
        shareBtn.textContent = "DOWNLOAD SCREENSHOT";
        shareBtn.disabled = false;
    }
}

// Init Setup on Load
document.addEventListener('DOMContentLoaded', init);
