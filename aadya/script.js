const envelope = document.getElementById("envelope");
const button = document.getElementById("openButton");

const welcome = document.getElementById("welcome");
const letterPage = document.getElementById("letterPage");

let isOpened = false;

function openLetter() {

    if (isOpened) return;

    isOpened = true;

    envelope.classList.add("open");

    button.disabled = true;

  setTimeout(function() {

    welcome.style.display = "none";
    letterPage.style.display = "flex";

    window.scrollTo(0, 0);

}, 1800);
}

button.addEventListener("click", openLetter);

envelope.addEventListener("click", openLetter);