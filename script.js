var timer = 30;
var score = 0;
var hitrn = 0;

function getNewHit(){
    hitrn = Math.floor(Math.random() * 10);
    document.querySelector("#hitval").textContent = hitrn;
}

function runTimer(){
    var timerI = setInterval(function(){
        if(timer>0){
            timer--;
            document.querySelector("#timerval").textContent = timer;
        }
        else{
            document.querySelector("#hitval").textContent = "";
            document.querySelector("#timerval").textContent = "";
            document.querySelector("#scoreval").textContent = "";
            document.querySelector("#pbtm").innerHTML = `<div class="end">Game Over!<br>
                                                        Your Score is: ${score}</div>`
            clearInterval(timerI);
        }
    },1000);
}

function increaseScore(){
    score += 10;
    document.querySelector("#scoreval").textContent = score;
}

function makeBubble() {
    var clutter = "";
    for (var i = 1; i <= 160; i++) {
        var rn = Math.floor(Math.random() * 10);
        clutter += `<div class="bubble">${rn}</div>`;
    }

    document.querySelector("#pbtm").innerHTML = clutter;
}

document.querySelector("#pbtm").addEventListener("click", function(dets){
    var clickedNum = Number(dets.target.textContent);
    if(clickedNum == hitrn){
        increaseScore();
        getNewHit();
        makeBubble();
    }
})

runTimer();
makeBubble();
getNewHit();

//event bubbling - jispe click karoge vo element par event raise hoga, aur event listener naa milne par event elemtn ke parent element par listener dhundega, avah bhi na milne par event parent ke parent ke parent par listener dhundega