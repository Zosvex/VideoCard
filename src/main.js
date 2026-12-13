import './style.css';

let card = document.querySelector('.card');

card.onclick = function() {
    card.classList.toggle('card-check');
};