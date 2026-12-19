const surpriseBtn = document.getElementById("surpriseBtn");

const message = document.getElementById("message");

surpriseBtn.addEventListener("click", function() {

    message.hidden = false;

    surpriseBtn.textContent = "Happy Birthday Mam Asma! 💗";

});