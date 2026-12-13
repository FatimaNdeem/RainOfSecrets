/* ==========================================
   RAIN OF SECRETS
   rain.js
========================================== */

const canvas = document.getElementById("rainCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const rain = [];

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

for (let i = 0; i < 400; i++) {
    rain.push(new RainDrop());
}

function animateRain() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    rain.forEach(drop => drop.update());
    requestAnimationFrame(animateRain);
}

animateRain();

const stars = document.getElementById("stars");

for (let i = 0; i < 150; i++) {

    const star = document.createElement("div");
    star.className = "star";

    const size = Math.random() * 2.5 + 1;

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.width = size + "px";
    star.style.height = size + "px";
    star.style.animationDelay = Math.random() * 5 + "s";
    star.style.animationDuration = Math.random() * 4 + 2 + "s";

    stars.appendChild(star);

}

/* ---------- Sample secrets, in-voice ---------- */

const sampleSecrets = [

{
text:"I switched majors and my parents still think I'm pre-med.",
mood:"👀 The Juice",
color:"purple"
},

{
text:"I sent my professor a meme instead of my essay. Zero regrets.",
mood:"😂 Iconic Chaos",
color:"gold"
},

{
text:"I still think about someone who doesn't think about me at all.",
mood:"💔 Devastated (but iconic about it)",
color:"blue"
},

{
text:"I know a secret that could end two friendships. Sitting on it.",
mood:"🍿 The Juice",
color:"purple"
},

{
text:"I nod through every lecture. I understand nothing.",
mood:"👀 The Juice",
color:"purple"
},

{
text:"Got the scholarship. Cried in the bathroom. Told absolutely no one.",
mood:"✨ Thriving",
color:"gold"
},

{
text:"Some days I just want main character energy without the plot.",
mood:"💔 Devastated (but iconic about it)",
color:"blue"
},

{
text:"I still sleep with a stuffed animal. Don't @ me.",
mood:"🤍 Anonymous and Proud",
color:"clear"
}

];

/* ---------- Merge in anything spilled by this browser ---------- */

let userSecrets = [];

try {
    userSecrets = JSON.parse(localStorage.getItem("rainSecrets")) || [];
} catch (e) {
    userSecrets = [];
}

const allSecrets = sampleSecrets.concat(userSecrets);

/* ---------- Create secret drops ---------- */

const rainWorld = document.getElementById("rainWorld");

const dropCount = Math.max(35, allSecrets.length * 4);

for (let i = 0; i < dropCount; i++) {

    const secret = allSecrets[Math.floor(Math.random() * allSecrets.length)];

    const drop = document.createElement("div");

    drop.classList.add("secretDrop");
    drop.classList.add(secret.color || "clear");

    drop.style.left = Math.random() * 95 + "%";
    drop.style.top = -Math.random() * 1000 + "px";

    drop.dataset.text = secret.text;
    drop.dataset.mood = secret.mood;

    drop.speed = Math.random() * 1.5 + 1;

    rainWorld.appendChild(drop);

}

const drops = document.querySelectorAll(".secretDrop");

function animateDrops() {

    drops.forEach(drop => {

        let top = parseFloat(drop.style.top);
        top += drop.speed;

        if (top > window.innerHeight + 50) {
            top = -100;
            drop.style.left = Math.random() * 95 + "%";
        }

        drop.style.top = top + "px";

    });

    requestAnimationFrame(animateDrops);

}

animateDrops();

/* ---------- Popup ---------- */

const overlay = document.getElementById("popupOverlay");
const secretText = document.getElementById("secretText");
const secretMood = document.getElementById("secretMood");
const closePopup = document.getElementById("closePopup");

drops.forEach(drop => {

    drop.addEventListener("click", () => {
        secretText.textContent = drop.dataset.text;
        secretMood.textContent = drop.dataset.mood;
        overlay.style.display = "flex";
    });

});

closePopup.onclick = () => {
    overlay.style.display = "none";
};

overlay.onclick = function (e) {
    if (e.target === overlay) {
        overlay.style.display = "none";
    }
};

/* ---------- Buttons ---------- */

const homeBtn = document.getElementById("homeBtn");
const spillBtn = document.getElementById("spillBtn");

homeBtn.onclick = function () {
    window.location.href = "index.html";
};

spillBtn.onclick = function () {
    window.location.href = "spill.html";
};