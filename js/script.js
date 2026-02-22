const hamburgerElement = document.querySelector('#myButton');
const navElement = document.querySelector('.menuLinks');
const currentDate = new Date()

hamburgerElement.addEventListener('click', () => {
    hamburgerElement.classList.toggle('open');
    navElement.classList.toggle('open');
});
document.querySelector('#year').textContent = currentDate.getFullYear();