function bookingConfirmed(){

alert("Your booking has been confirmed! ✨");


for(let i = 0; i < 80; i++){

let confetti = document.createElement("div");

confetti.innerHTML = "✨";

confetti.style.position = "fixed";
confetti.style.zIndex = "9999";

confetti.style.left = Math.random() * 100 + "vw";
confetti.style.top = "-20px";

confetti.style.fontSize = Math.random() * 20 + 20 + "px";

confetti.style.animation = "fall 3s linear";

document.body.appendChild(confetti);


setTimeout(function(){

confetti.remove();

},3000);

}

}