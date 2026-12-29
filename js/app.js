var promoTitle = document.getElementById('promoTitle');
var guestName = localStorage.getItem('sellyGuestName');

if (!guestName) {
    guestName = window.prompt('Как к вам обращаться?');
    guestName = guestName ? guestName.trim() : '';

    if (guestName) {
        localStorage.setItem('sellyGuestName', guestName);
    }
}

promoTitle.textContent =
    'Привет, ' + (guestName || 'мой друг') +
    '! Добро пожаловать на сайт группы отелей Selly Hotels!';