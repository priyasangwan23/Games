// Click Counter Game script

var username = window.prompt("Enter your name:");
var h4 = document.getElementById("username").textContent = "Welcome " + username;

var currentScore = document.getElementById("currentScore");
var highScore = document.getElementById("highScore");
var timer = document.getElementById("timer");
var startButton = document.getElementById("startButton");
var clickButton = document.getElementById("clickButton");
var statusMessage = document.getElementById("statusMessage");
var resetButton = document.getElementById("resetButton");
var pauseButton = document.getElementById("pauseButton");
var resumeButton = document.getElementById("resumeButton");

// game state
var current = 0;
var high = 0;
var timer1 = 10;
var flag = false;
var timeId = null;
var buttonScale = 1; // Track button size for growing effect (1.0 = 100%)

function onWebsite(){
    loadData();
    displayContent();
}

function loadData() {
    var temp = localStorage.getItem('highScore');
    if(temp != null){
        high = Number(temp) || 0;
    } else {
        high = 0;
    }
}


// const h2 = container.querySelector('h2');

function displayContent(){
    currentScore.textContent = current;
    highScore.textContent = high;
    timer.textContent = timer1;
    
    // Click Counter Turns Red When > 20
    if(current > 20){
        currentScore.style.color = 'red';
    }
    else{
        currentScore.style.color = '';
    }
}

function statusMsg(msg){
    statusMessage.textContent  =  msg;
}

function endGame(){
    clearInterval(timeId);
    flag = false;
    clickButton.disabled = true;
    if(current > high){
        localStorage.setItem('highScore', current);
        highScore.textContent = current;
        // SHOW clicks per second
        var cps = (current / 10).toFixed(2);
        high = current;
        // Confetti on New High Score
        var prevBg = document.body.style.backgroundColor;
        document.body.style.backgroundColor = 'gold';
        setTimeout(function(){
            document.body.style.backgroundColor = prevBg || '';
        }, 1000);
        statusMsg("New High Score — You clicked " + cps + " times per second!");
    }
    else{
        var cps = (current / 10).toFixed(2);
        statusMsg(`Your current score is ${current}. You clicked ${cps} times per second!`);
    }
    // Start Button Says "Play Again" After Game
    if(startButton) startButton.innerText = "Play Again";
}

function startGame(){
    clickButton.disabled = false;
    clickButton.style.backgroundColor = "red";
    flag = true;
    timer1= 10;
    statusMsg("Click Me!");
    
    // "Click Me!" Message Flashes on Start
    setTimeout(function(){
        statusMsg("the game has started");
    }, 1000);
    
    timeId = setInterval(function(){
        timer1--;
        if(timer1 <= 0){
            endGame();
        }
        displayContent();
    } ,1000)

}

function userClick(){
    if(flag){
        current++;
        displayContent();

        // Button Grows When You Click 
        if(buttonScale < 2){
            buttonScale = Math.min(2, +(buttonScale + 0.1).toFixed(2));
            clickButton.style.transform = 'scale(' + buttonScale + ')';
        }
    }
}
function resetGame() {
   
    clearInterval(timeId);

    current = 0;
    high = 0;
    timer1 = 10;
    flag = false;
    // reset button scale and disable
    buttonScale = 1;
    if(clickButton){
        clickButton.disabled = true;
        clickButton.style.transform = 'scale(1)';
        clickButton.style.backgroundColor = '';
    }
    localStorage.removeItem('highScore');
    displayContent();
    statusMsg("Game has been reset successfully!");
}
function pauseGame(){
    clearInterval(timeId);
    flag = false;
    clickButton.disabled = true;
    clickButton.style.backgroundColor = "grey";
    statusMsg("Game has been paused");
}

function resumeGame(){
    flag = true;
    clickButton.disabled = false;
    clickButton.style.backgroundColor = "red";
    statusMsg("Game has been resumed");
    timeId  = setInterval(function(){
        timer1--;
        if(timer1 <= 0){
            endGame();
        }
        displayContent();
    }, 1000);
}


onWebsite();

startButton.addEventListener('click', startGame);

clickButton.addEventListener('click', userClick);

resetButton.addEventListener('click', resetGame);

pauseButton.addEventListener('click', pauseGame);

resumeButton.addEventListener('click', resumeGame);
 




// pauseButton.addEventListener('click', function(){
//     clearInterval(timeId);
//     flag = false;
//     clickButton.disabled = true;
//     clickButton.style.backgroundColor = "grey";
//     statusMsg("Game has been paused");
// })

// resumeButton.addEventListener('click', function(){
//     flag = true;
//     clickButton.disabled = false;
//     clickButton.style.backgroundColor = "red";
//     statusMsg("Game has been resumed");
//     timeId = setInterval(function(){
//         timer1--;
//         if(timer1 <= 0){
//             endGame();
//         }
//         displayContent();
//     } ,1000)
// })



