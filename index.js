// Pronunciation audio using Web Speech API
const speakWord = (word) => {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.rate = 0.8;
    utterance.pitch = 1;
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
};

// Add click events to vocabulary cards
document.querySelectorAll('.vocab-card').forEach(card => {
    card.addEventListener('click', () => {
        const word = card.dataset.word;
        speakWord(word);
        
        // Visual feedback
        card.style.background = '#f0f8ff';
        setTimeout(() => {
            card.style.background = 'white';
        }, 300);
    });
});

// Quiz functionality
let correctAnswers = 0;
let totalQuestions = 10;
let answeredQuestions = new Set();

// Multiple choice questions
document.querySelectorAll('.question:not(.fill-blank)').forEach(question => {
    const questionNum = question.dataset.question;
    const options = question.querySelectorAll('.option');
    const explanation = question.querySelector('.explanation');
    
    options.forEach(option => {
        option.addEventListener('click', () => {
            // Prevent re-answering
            if (answeredQuestions.has(questionNum)) return;
            
            const isCorrect = option.dataset.answer === 'correct';
            
            // Disable all options
            options.forEach(opt => opt.disabled = true);
            
            // Mark correct/wrong
            if (isCorrect) {
                option.classList.add('correct');
                correctAnswers++;
            } else {
                option.classList.add('wrong');
                // Show the correct answer
                options.forEach(opt => {
                    if (opt.dataset.answer === 'correct') {
                        opt.classList.add('correct');
                    }
                });
            }
            
            // Show explanation
            explanation.classList.remove('hidden');
            answeredQuestions.add(questionNum);
            
            // Check if quiz is complete
            checkQuizComplete();
        });
    });
});

// Fill in the blank questions
document.querySelectorAll('.fill-blank').forEach(question => {
    const questionNum = question.dataset.question;
    const input = question.querySelector('.fill-input');
    const checkBtn = question.querySelector('.check-btn');
    const explanation = question.querySelector('.explanation');
    const correctAnswer = input.dataset.answer.toLowerCase();
    
    checkBtn.addEventListener('click', () => {
        // Prevent re-answering
        if (answeredQuestions.has(questionNum)) return;
        
        const userAnswer = input.value.trim().toLowerCase();
        
        if (userAnswer === '') {
            alert('Please type your answer first!');
            return;
        }
        
        const isCorrect = userAnswer === correctAnswer;
        
        // Mark correct/wrong
        if (isCorrect) {
            input.classList.add('correct');
            correctAnswers++;
        } else {
            input.classList.add('wrong');
            input.value = `${input.value} ❌ (Correct: ${correctAnswer})`;
        }
        
        // Disable input and button
        input.disabled = true;
        checkBtn.disabled = true;
        
        // Show explanation
        explanation.classList.remove('hidden');
        answeredQuestions.add(questionNum);
        
        // Check if quiz is complete
        checkQuizComplete();
    });
    
    // Allow Enter key to check answer
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkBtn.click();
        }
    });
});

// Check if all questions are answered
const checkQuizComplete = () => {
    if (answeredQuestions.size === totalQuestions) {
        setTimeout(() => {
            showScore();
        }, 500);
    }
};

// Show final score
const showScore = () => {
    const scoreSection = document.querySelector('.score-section');
    const scoreSpan = document.getElementById('score');
    
    scoreSpan.textContent = correctAnswers;
    scoreSection.classList.remove('hidden');
    
    // Scroll to score
    scoreSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
};

// Retry quiz
document.querySelector('.retry-btn')?.addEventListener('click', () => {
    // Reset scores
    correctAnswers = 0;
    answeredQuestions.clear();
    
    // Reset multiple choice
    document.querySelectorAll('.option').forEach(option => {
        option.disabled = false;
        option.classList.remove('correct', 'wrong');
    });
    
    // Reset fill in blanks
    document.querySelectorAll('.fill-input').forEach(input => {
        input.value = '';
        input.disabled = false;
        input.classList.remove('correct', 'wrong');
    });
    
    document.querySelectorAll('.check-btn').forEach(btn => {
        btn.disabled = false;
    });
    
    // Hide all explanations
    document.querySelectorAll('.explanation').forEach(exp => {
        exp.classList.add('hidden');
    });
    
    // Hide score section
    document.querySelector('.score-section').classList.add('hidden');
    
    // Scroll to quiz section
    document.querySelector('.quiz-section').scrollIntoView({ behavior: 'smooth' });
});

// Add smooth scrolling for all internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add animation to sections on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                entry.target.style.transition = 'all 0.6s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});