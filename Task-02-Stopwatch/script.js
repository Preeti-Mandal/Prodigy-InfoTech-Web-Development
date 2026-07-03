let startTime = 0;
let elapsedTime = 0;
let timerInterval;

const display = document.getElementById("display");
const lapList = document.getElementById("lapList");

function updateTime(){

    elapsedTime = Date.now() - startTime;

    let milliseconds = elapsedTime % 1000;

    let seconds = Math.floor(elapsedTime / 1000) % 60;

    let minutes = Math.floor(elapsedTime / (1000 * 60)) % 60;

    let hours = Math.floor(elapsedTime / (1000 * 60 * 60));

    display.innerHTML =
        String(hours).padStart(2,'0') + " : " +
        String(minutes).padStart(2,'0') + " : " +
        String(seconds).padStart(2,'0') + " : " +
        String(milliseconds).padStart(3,'0');
}

// Start

document.getElementById("start").onclick = function(){

    if(!timerInterval){

        startTime = Date.now() - elapsedTime;

        timerInterval = setInterval(updateTime,10);

    }

}

// Pause

document.getElementById("pause").onclick = function(){

    clearInterval(timerInterval);

    timerInterval = null;

}

// Reset

document.getElementById("reset").onclick = function(){

    clearInterval(timerInterval);

    timerInterval = null;

    elapsedTime = 0;

    display.innerHTML = "00 : 00 : 00 : 000";

    lapList.innerHTML = "";

}

// Lap

document.getElementById("lap").onclick = function(){

    if(elapsedTime===0) return;

    const li = document.createElement("li");

    li.innerHTML =

    `<span>Lap ${lapList.children.length+1}</span>

     <span>${display.innerHTML}</span>`;

    lapList.prepend(li);

}