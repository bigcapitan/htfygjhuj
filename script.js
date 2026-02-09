document.addEventListener('DOMContentLoaded', () => {
    
    // Плавная прокрутка (оставляем как была)
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            window.scrollTo({
                top: targetSection.offsetTop - 70,
                behavior: 'smooth'
            });
        });
    });

    // Логика для "шалости"
    const answerBtn = document.getElementById('showAnswers');
    const overlay = document.getElementById('imageOverlay');

    // 1. При нажатии на кнопку - показываем картинку
    if(answerBtn) {
        answerBtn.addEventListener('click', () => {
            overlay.classList.add('active');
        });
    }

    // 2. При нажатии на саму картинку или фон - закрываем её
    if(overlay) {
        overlay.addEventListener('click', () => {
            overlay.classList.remove('active');
        });
    }
});