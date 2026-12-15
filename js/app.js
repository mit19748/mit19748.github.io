// 漢堡選單切換
const selectElement = function (element) {
    return document.querySelector(element);
};

let menuToggler = selectElement('.menu-toggle');
let body = selectElement('body');

menuToggler.addEventListener('click', function () {
    body.classList.toggle('show');
});

// 點擊導覽連結後自動關閉選單
let navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(function (navLink) {
    navLink.addEventListener('click', function () {
        body.classList.remove('show');
    });
});

// 捲動漸顯動畫 (Scroll Reveal)
window.sr = ScrollReveal();

sr.reveal('.animate-left', {
    origin: 'left',
    duration: 1000,
    distance: '25rem',
    delay: 300
});

sr.reveal('.animate-right', {
    origin: 'right',
    duration: 1000,
    distance: '25rem',
    delay: 600
});

sr.reveal('.animate-top', {
    origin: 'top',
    duration: 1000,
    distance: '25rem',
    delay: 600
});

sr.reveal('.animate-bottom', {
    origin: 'bottom',
    duration: 1000,
    distance: '25rem',
    delay: 600
});

// 電子報訂閱成功提示
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (event) {
        event.preventDefault();

        setTimeout(() => {
            newsletterForm.reset();
            const successMessage = document.getElementById('successMessage');
            if (successMessage) {
                successMessage.style.display = 'block';
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 5000);
            }
        }, 500);
    });
}

// 線上訂位表單送出提示
const reservationForm = document.getElementById('reservationForm');
if (reservationForm) {
    reservationForm.addEventListener('submit', function (event) {
        event.preventDefault();
        reservationForm.reset();
        const reservationSuccess = document.getElementById('reservationSuccess');
        if (reservationSuccess) {
            reservationSuccess.style.display = 'block';
            setTimeout(() => {
                reservationSuccess.style.display = 'none';
            }, 5000);
        }
    });
}
