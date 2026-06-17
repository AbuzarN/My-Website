//strange attractor
//const a = -1.5;
//const b = 1.6;
//const c = 1.6;
//const d = 0.7;

const canvas = document.getElementById("attractorCanvas");
canvas.width = 800;
canvas.height = 600;

const today = new Date();

const ctx = canvas.getContext("2d");
const a = -1.5;
const b = 1.6;
const c = 1.6;
const d = (today.getDate()-16)/4;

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