
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const quizOptions = document.querySelectorAll('.quiz-option');
    
    quizOptions.forEach(option => {
        option.addEventListener('click', function() {
            const question = this.closest('.quiz-question');
            const options = question.querySelectorAll('.quiz-option');
            const result = question.querySelector('.quiz-result');
            options.forEach(opt => {
                opt.classList.remove('correct', 'incorrect');
                opt.disabled = true;
            });
            const isCorrect = this.getAttribute('data-correct') === 'true';
            
            if (isCorrect) {
                this.classList.add('correct');
                result.textContent = 'Дұрыс! Сіз жақсы білесіз!';
                result.className = 'quiz-result correct show';
            } else {
                this.classList.add('incorrect');
                const correctOption = question.querySelector('.quiz-option[data-correct="true"]');
                correctOption.classList.add('correct');
                result.textContent = 'Қате! Дұрыс жауап: "' + correctOption.textContent + '"';
                result.className = 'quiz-result incorrect show';
            }
        });
    });
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.category, .example-item, .feature, .team-member');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

document.querySelectorAll('.phrase-item').forEach(item => {
    item.addEventListener('click', function() {
        this.classList.toggle('active');
    });
});


function showMessage() {
    alert('Рахмет! Бұл жоба РПО2-24к тобының жұмысы!');
}

function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    localStorage.setItem('theme', currentTheme);
}

function printPage() {
    window.print();
}

document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
});