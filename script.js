// Simple Scroll Animation

window.addEventListener('scroll', function(){

    const navbar = document.querySelector('nav');

    navbar.classList.toggle('sticky', window.scrollY > 0);

});




// Typing Effect

const text = [
    "Android Developer",
];

let count = 0;
let index = 0;
let currentText = '';
let letter = '';

(function type(){

    if(count === text.length){
        count = 0;
    }

    currentText = text[count];
    letter = currentText.slice(0, ++index);

    document.querySelector('.home-content h3').textContent = letter;

    if(letter.length === currentText.length){
        count++;
        index = 0;
    }

    setTimeout(type, 200);

})();