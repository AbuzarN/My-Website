//counter
let count = 0;

const counter = document.getElementById("counter");
const button = document.getElementById("increaseButton");

button.addEventListener("click", function(){
    count = count + 1;
    if (count == 1){
        counter.textContent = "You Have Pressed " + count + " Time"
    }
    else{
        counter.textContent = "You Have Pressed " + count + " Times"
    }

 });

//Construction Page
const constructionPageButton = document.getElementById("constructionPageButton");

    constructionPageButton.addEventListener("click", function() {
    window.location.href = "construction.html";
});

//About Me Page
const aboutMePageButton = document.getElementById("aboutMeButton");

    aboutMePageButton.addEventListener("click", function() {
    window.location.href = "aboutMe.html";
});

//Globe Page
const globePageButton = document.getElementById("globeButton");

    globePageButton.addEventListener("click", function() {
    window.location.href = "globe.html";
});

//Games Page
const gamePageButton = document.getElementById("gamesButton");

    gamePageButton.addEventListener("click", function() {
    window.location.href = "game.html";
});

//Resume Page
const resumePageButton = document.getElementById("resumeButton");

    resumePageButton.addEventListener("click", function() {
    window.location.href = "resume.pdf";
});


//strange attractor
const canvas = document.getElementById("attractorCanvas");
canvas.width = 800;
canvas.height = 600;

const ctx = canvas.getContext("2d");
const a = -1.5;
const b = 1.6;
const c = 1.6;
const d = 0.7;

let x = 0;
let y = 0;

let pointCount = 0;

setInterval(drawStep, 500);

function drawStep() {

    for (let i = 0; i < 10000; i++) {

        pointCount = pointCount + 1;

        let nextX =
            Math.sin(a * y) +
            c * Math.cos(a * x);

        let nextY =
            Math.sin(b * x) +
            d * Math.cos(b * y);

        x = nextX;
        y = nextY;

        let drawX = 400 + x * 100;
        let drawY = 300 + y * 100;

        let hue = (pointCount / 50) % 360;

        ctx.fillStyle = `hsla(${hue}, 100%, 50%, 0.05)`;

        ctx.fillRect(drawX, drawY, 1, 1);
    }
}