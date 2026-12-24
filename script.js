// EXISTING BIRTHDAY SURPRISE

const surpriseBtn = document.getElementById("surpriseBtn");
const message = document.getElementById("message");

surpriseBtn.addEventListener("click", function() {
    message.hidden = false;
    surpriseBtn.textContent = "Happy Birthday Mam Asma! 💗";
});

// INTERACTIVE MATHS CAKE

const wishBtn = document.getElementById("wishBtn");
const wishMessage = document.getElementById("wishMessage");
const flames = document.querySelectorAll(".flame");

let candlesOff = false;

wishBtn.addEventListener("click", function() {

    candlesOff = !candlesOff;

    flames.forEach(function(flame) {
        flame.style.display = candlesOff ? "none" : "block";
    });

    if (candlesOff) {
        wishMessage.hidden = false;
        wishBtn.textContent = "Light Candles Again ✨";
    } else {
        wishMessage.hidden = true;
        wishBtn.textContent = "Make a Wish ✨";
    }

});