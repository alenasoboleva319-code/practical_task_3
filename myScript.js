const swiper = new Swiper('.swiper', {
    direction: 'horizontal',
    loop: true,

    pagination: {
    el: '.swiper-pagination',
    type: 'bullets',
  },
})

var visibleButton = document.querySelector('.button');
var mainBox = document.querySelector('.main');

visibleButton.onclick = function () {
    
    if (visibleButton.classList.contains('visible')) {
     visibleButton.classList.remove('visible')
     visibleButton.classList.add('visible--show');
     visibleButton.textContent = 'Скрыть';
     mainBox.classList.remove('main');
     mainBox.classList.add('main--onclick');
     return;
    }

    if (visibleButton.classList.contains('visible--show')) {
     visibleButton.classList.remove('visible--show')
     visibleButton.classList.add('visible');
     visibleButton.textContent = 'Показать все';
     mainBox.classList.remove('main--onclick');
     mainBox.classList.add('main');
     return;
    }
};