/* ===========================
   RAIN OF SECRETS — script.js
=========================== */

/* ---------- Rain Canvas ---------- */

const canvas = document.getElementById("rainCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const drops = [];

class RainDrop {

    constructor() {
        this.reset(true);
    }

    reset(first = false) {
        this.x = Math.random() * canvas.width;
        this.y = first ? Math.random() * canvas.height : -20;
        this.length = Math.random() * 18 + 8;
        this.speed = Math.random() * 6 + 5;
        this.opacity = Math.random() * .3 + .12;
    }

    draw() {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(201,162,39,${this.opacity})`;
        ctx.lineWidth = 1;
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x, this.y + this.length);
        ctx.stroke();
    }

    update() {
        this.y += this.speed;

        if (this.y > canvas.height) {
            this.reset();
        }

        this.draw();
    }

}

for (let i = 0; i < 260; i++) {
    drops.push(new RainDrop());
}

function animateRain() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drops.forEach(drop => drop.update());
    requestAnimationFrame(animateRain);
}

animateRain();

/* ---------- Stars ---------- */

const stars = document.getElementById("stars");

for (let i = 0; i < 90; i++) {

    const star = document.createElement("div");
    star.className = "star";

    const size = Math.random() * 2.5 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDuration = (2 + Math.random() * 4) + "s";
    star.style.animationDelay = (Math.random() * 5) + "s";

    stars.appendChild(star);

}

/* ---------- Enter Button ---------- */

const button = document.getElementById("enterBtn");

button.addEventListener("click", () => {
    window.location.href = "rain.html";
});