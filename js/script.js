
// Fade animation

window.onload = () => {

document.body.style.opacity = "1";

};

// Back to Top

function scrollToTop(){

window.scroll({

top:0,

behavior:"smooth"

});

}

// Countdown Timer

const weddingDate = new Date("December 15, 2026 09:00:00").getTime();

const timer = setInterval(function(){

const now = new Date().getTime();

const distance = weddingDate - now;

const days = Math.floor(distance / (1000*60*60*24));

const hours = Math.floor((distance % (1000*60*60*24))/(1000*60*60));

const minutes = Math.floor((distance % (1000*60*60))/(1000*60));

const seconds = Math.floor((distance % (1000*60))/1000);

if(document.getElementById("days")){

document.getElementById("days").innerHTML=days;

document.getElementById("hours").innerHTML=hours;

document.getElementById("minutes").innerHTML=minutes;

document.getElementById("seconds").innerHTML=seconds;

}

},1000);