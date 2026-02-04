// DOM Elements
const mainContent = document.getElementById('main-content');
const dynamicContentArea = document.getElementById('dynamic-content-area');
const navLinks = document.querySelectorAll('.nav-links li');

// Quiz State
let currentQuestionIndex = 0;
let score = 0;
let isQuizActive = false;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderContent();
    // Start at home
    showSection('home');
});

// Navigation Logic
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(sec => {
        sec.classList.remove('active');
    });

    // Handle dynamic sections vs static sections
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    } else {
        // Check if it's a dynamic section we rendered
        const dynamicSection = document.getElementById(sectionId);
        if (dynamicSection) {
            dynamicSection.classList.add('active');
        }
    }

    // Scroll to top
    window.scrollTo(0, 0);
}

// Render Dynamic Content from data.js
function renderContent() {
    if (typeof siteContent === 'undefined') return;

    siteContent.forEach(item => {
        const section = document.createElement('section');
        section.id = item.id;
        section.className = 'section';

        section.innerHTML = `
            <h2>${item.title}</h2>
            <div class="content-body">
                ${item.content}
            </div>
            <div style="margin-top: 3rem; text-align: center;">
                <button class="btn btn-primary" onclick="showSection('quiz')">ไปทำแบบทดสอบ</button>
            </div>
        `;

        dynamicContentArea.appendChild(section);
    });
}

// Quiz Logic
function startQuiz() {
    if (typeof quizQuestions === 'undefined') {
        alert("ไม่พบข้อมูลคำถาม");
        return;
    }

    currentQuestionIndex = 0;
    score = 0;
    isQuizActive = true;

    document.getElementById('quiz-start').style.display = 'none';
    document.getElementById('quiz-result').style.display = 'none';
    document.getElementById('quiz-game').style.display = 'block';

    loadQuestion();
}

function loadQuestion() {
    const questionData = quizQuestions[currentQuestionIndex];
    document.getElementById('current-q').textContent = currentQuestionIndex + 1;
    document.getElementById('score').textContent = score;
    document.getElementById('question-text').textContent = questionData.question;

    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';

    questionData.options.forEach((option, index) => {
        const btn = document.createElement('div');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(btn);
    });
}

function selectAnswer(selectedIndex) {
    if (!isQuizActive) return; // Prevent double clicking

    const questionData = quizQuestions[currentQuestionIndex];
    const options = document.querySelectorAll('.option-btn');
    const correctIndex = questionData.answer;

    // Disable all options
    options.forEach(opt => opt.style.pointerEvents = 'none');

    // Visual Feedback
    if (selectedIndex === correctIndex) {
        score++;
        options[selectedIndex].classList.add('selected');
        options[selectedIndex].style.background = 'var(--success)';
        options[selectedIndex].style.borderColor = 'var(--success)';
    } else {
        options[selectedIndex].style.background = 'var(--error)';
        options[selectedIndex].style.borderColor = 'var(--error)';
        // Show correct one
        options[correctIndex].style.background = 'var(--success)';
        options[correctIndex].style.borderColor = 'var(--success)';
    }

    // Update Score UI
    document.getElementById('score').textContent = score;

    // Next Question Delay
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizQuestions.length) {
            loadQuestion();
        } else {
            finishQuiz();
        }
    }, 1000); // 1 second delay
}

function finishQuiz() {
    isQuizActive = false;
    document.getElementById('quiz-game').style.display = 'none';
    document.getElementById('quiz-result').style.display = 'block';

    const finalScoreElement = document.getElementById('final-score');
    const resultMessage = document.getElementById('result-message');

    // Animate Score
    let tempScore = 0;
    const interval = setInterval(() => {
        finalScoreElement.textContent = tempScore;
        if (tempScore >= score) {
            clearInterval(interval);
        } else {
            tempScore++;
        }
    }, 50);

    // Message based on score
    if (score >= 35) {
        resultMessage.textContent = "สุดยอด! คุณคือเซียนคอมพิวเตอร์ 🏆";
        resultMessage.style.color = "var(--success)";
    } else if (score >= 20) {
        resultMessage.textContent = "ทำได้ดี! พยายามอีกนิดนะ 👍";
        resultMessage.style.color = "var(--primary-color)";
    } else {
        resultMessage.textContent = "อย่าเพิ่งท้อ! ลองศึกษาใหม่อีกครั้งนะ ✌️";
        resultMessage.style.color = "var(--error)";
    }
}

function resetQuiz() {
    document.getElementById('quiz-result').style.display = 'none';
    document.getElementById('quiz-start').style.display = 'block';
}
