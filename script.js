
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

sections.forEach((section) => {
    section.classList.add("hidden");
    observer.observe(section);
});

const topButton = document.getElementById("backToTop");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});

topButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

function updateClock() {
    const now = new Date();

    const time = now.toLocaleTimeString('fa-IR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });

    document.getElementById('clock').textContent = time;
}

updateClock();
setInterval(updateClock, 1000);
function updateDate() {
    const today = new Date();

    const date = today.toLocaleDateString('fa-IR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    document.getElementById('date').textContent = date;
}

updateDate();
const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const message = document.getElementById('formMessage');

    message.textContent = 'پیام شما ثبت شد!';
    message.style.color = '#38bdf8';

    contactForm.reset();
});


const themeToggle = document.getElementById('themeToggle');

// خواندن تم ذخیره‌شده
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
    themeToggle.textContent = '🌙 حالت تاریک';
}

// تغییر و ذخیره تم
themeToggle.addEventListener('click', function() {
    document.body.classList.toggle('light-theme');

    if (document.body.classList.contains('light-theme')) {
        localStorage.setItem('theme', 'light');
        themeToggle.textContent = '🌙 حالت تاریک';
    } else {
        localStorage.setItem('theme', 'dark');
        themeToggle.textContent = '☀️ حالت روشن';
    }
});

const typingElement = document.getElementById('typing');

const words = [
    'یک طراح وب هستم',
    'علاقه‌مند به برنامه‌نویسی هستم',
    'یک دانشجوی مهندسی هستم'
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent = currentWord.substring(0, charIndex);

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        setTimeout(typeEffect, 1500);
        return;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();

