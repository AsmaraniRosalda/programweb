const button = document.getElementById("escapeBtn");
const gameBox = document.getElementById("gameBox");
const message = document.getElementById("message");

let jumlahPindah = 0;

button.addEventListener("mouseover", function() {

    const batasX = gameBox.clientWidth - button.offsetWidth;
    const batasY = gameBox.clientHeight - button.offsetHeight;

    const x = Math.random() * batasX;
    const y = Math.random() * batasY;

    button.style.transform = "none";
    button.style.left = x + "px";
    button.style.top = y + "px";

    jumlahPindah++;

    message.textContent = "Wah, tombolnya kabur! Sudah " + jumlahPindah + " kali.";
});