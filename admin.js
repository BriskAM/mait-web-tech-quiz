// Default MAIT Questions
const defaultQuestions = [
    {
        id: 1,
        questionText: "When was Maharaja Agrasen Institute of Technology established?",
        options: ["1999", "2001", "1995", "1998"],
        answer: 1 // 1-based index (1999)
    },
    {
        id: 2,
        questionText: "Who is the founder of MAIT?",
        options: ["Dr. A.P.J. Abdul Kalam", "Dr. Nand Kishore Garg", "Shri Atal Bihari Vajpayee", "Dr. Manmohan Singh"],
        answer: 2
    },
    {
        id: 3,
        questionText: "Which university is MAIT affiliated with?",
        options: ["Delhi University (DU)", "Jawaharlal Nehru University (JNU)", "Guru Gobind Singh Indraprastha University (GGSIPU)", "Indira Gandhi National Open University (IGNOU)"],
        answer: 3
    },
    {
        id: 4,
        questionText: "What is the motto of MAIT?",
        options: ["Knowledge is Power", "Service Before Self", "Karmanye Vadhikaraste Ma Phaleshu Kadachana", "Truth Alone Triumphs"],
        answer: 3
    },
    {
        id: 5,
        questionText: "Which of the following B.Tech streams is NOT offered at MAIT as a core branch?",
        options: ["Computer Science and Engineering", "Information Technology", "Civil Engineering", "Electronics and Communication Engineering"],
        answer: 3
    },
    {
        id: 6,
        questionText: "MAIT campus is located in which sector of Rohini?",
        options: ["Sector 18", "Sector 22", "Sector 11", "Sector 25"],
        answer: 2
    },
    {
        id: 7,
        questionText: "Which postgraduate program is offered by MAIT?",
        options: ["M.Tech", "MCA", "MBA", "M.Sc"],
        answer: 3
    },
    {
        id: 8,
        questionText: "What is the name of the annual cultural fest of MAIT?",
        options: ["Moksha", "Anugoonj", "Techsurge & Mridang", "Engifest"],
        answer: 3
    },
    {
        id: 9,
        questionText: "Which major national body accredited MAIT programs?",
        options: ["NBA", "MCI", "BCI", "NCTE"],
        answer: 1
    },
    {
        id: 10,
        questionText: "What is the approximate campus area of MAIT?",
        options: ["5 Acres", "10.5 Acres", "25 Acres", "50 Acres"],
        answer: 2
    }
];

// State
let questions = [];

// DOM Elements
const formTitle = document.getElementById('form-title');
const questionForm = document.getElementById('question-form');
const editIdInput = document.getElementById('edit-id');
const questionInput = document.getElementById('question');
const option1Input = document.getElementById('option1');
const option2Input = document.getElementById('option2');
const option3Input = document.getElementById('option3');
const option4Input = document.getElementById('option4');
const answerInput = document.getElementById('correctAnswer');
const qCountSpan = document.getElementById('q-count');
const questionsList = document.getElementById('questions-list');
const resetDefaultBtn = document.getElementById('reset-default-btn');
const cancelBtn = document.getElementById('cancel-btn');
const submitBtn = document.getElementById('save-btn');

// Initialize
function init() {
    loadQuestions();
    renderQuestions();
    
    // Event Listeners
    questionForm.addEventListener('submit', handleFormSubmit);
    resetDefaultBtn.addEventListener('click', resetToDefault);
    cancelBtn.addEventListener('click', resetForm);
}

// Load from Local Storage
function loadQuestions() {
    const stored = localStorage.getItem('mait_quiz_questions');
    if (stored) {
        questions = JSON.parse(stored);
    } else {
        questions = [...defaultQuestions];
        saveQuestions();
    }
}

// Save to Local Storage
function saveQuestions() {
    localStorage.setItem('mait_quiz_questions', JSON.stringify(questions));
}

// Render Questions List
function renderQuestions() {
    qCountSpan.textContent = questions.length;
    questionsList.innerHTML = '';
    
    if (questions.length === 0) {
        questionsList.innerHTML = '<p>No questions found. Add some or reset to defaults.</p>';
        return;
    }
    
    questions.forEach((q) => {
        const div = document.createElement('div');
        div.className = 'question-item';
        div.innerHTML = `
            <div class="question-item-content">
                <strong>Q: ${q.questionText}</strong>
                <div style="font-size: 0.9em; color: var(--text-light); margin-top: 0.5rem;">
                    Ans: Option ${q.answer} (${q.options[q.answer - 1]})
                </div>
            </div>
            <div class="question-item-actions">
                <button class="edit-btn" onclick="editQuestion(${q.id})">Edit</button>
                <button class="danger-btn" onclick="deleteQuestion(${q.id})">Delete</button>
            </div>
        `;
        questionsList.appendChild(div);
    });
}

// Handle Form Submit
function handleFormSubmit(e) {
    e.preventDefault();
    
    const id = editIdInput.value ? parseInt(editIdInput.value) : Date.now();
    
    const newQuestion = {
        id: id,
        questionText: questionInput.value.trim(),
        options: [
            option1Input.value.trim(),
            option2Input.value.trim(),
            option3Input.value.trim(),
            option4Input.value.trim()
        ],
        answer: parseInt(answerInput.value)
    };
    
    if (editIdInput.value) {
        // Update
        const index = questions.findIndex(q => q.id === id);
        if (index !== -1) {
            questions[index] = newQuestion;
        }
    } else {
        // Add
        questions.push(newQuestion);
    }
    
    saveQuestions();
    renderQuestions();
    resetForm();
    alert('Question saved successfully!');
}

// Edit Question Form Population
window.editQuestion = function(id) {
    const q = questions.find(q => q.id === id);
    if (!q) return;
    
    formTitle.textContent = 'Edit Question';
    editIdInput.value = q.id;
    questionInput.value = q.questionText;
    option1Input.value = q.options[0];
    option2Input.value = q.options[1];
    option3Input.value = q.options[2];
    option4Input.value = q.options[3];
    answerInput.value = q.answer;
    
    cancelBtn.classList.remove('hidden');
    submitBtn.textContent = 'Update Question';
    questionInput.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Delete Question
window.deleteQuestion = function(id) {
    if (confirm('Are you sure you want to delete this question?')) {
        questions = questions.filter(q => q.id !== id);
        saveQuestions();
        renderQuestions();
    }
}

// Reset Form
function resetForm() {
    questionForm.reset();
    editIdInput.value = '';
    formTitle.textContent = 'Add New Question';
    cancelBtn.classList.add('hidden');
    submitBtn.textContent = 'Save Question';
}

// Reset to Default Questions
function resetToDefault() {
    if (confirm('This will delete all custom questions and restore the default 10 MAIT questions. Are you sure?')) {
        questions = [...defaultQuestions];
        saveQuestions();
        renderQuestions();
        resetForm();
    }
}

// Start
document.addEventListener('DOMContentLoaded', init);
