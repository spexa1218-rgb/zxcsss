const yes = document.getElementById("yes");
const no = document.getElementById("no");
const text = document.getElementById("text");
const gif = document.getElementById("gif");

const music1 = document.getElementById("music1");
const music2 = document.getElementById("music2");

let musicStarted = false;

/* 🔊 СТАРТ МУЗЫКИ — iOS + ПК */
function startMusic() {
    if (!musicStarted) {
        music1.volume = 1;
        music1.currentTime = 0;
        music1.play();
        musicStarted = true;
    }
}

document.body.addEventListener("click", startMusic, { once: true });
document.body.addEventListener("touchstart", startMusic, { once: true });

/* ❌ КНОПКА НЕТ */
let noClicks = 0;

const scales = [
    [1.4, 1.4],
    [1.8, 1.9],
    [2.4, 2.6],
    [3.4, 3.8],
    [5.0, 5.6]
];

const noTexts = [
    "Ты уверена?)",
    "Точно уверена?",
    "Лучше нажми да 🥺",
    "Ну пожалуйста ❤️",
    "ДААА 😭"
];

no.addEventListener("click", () => {
    if (noClicks < scales.length) {
        const s = scales[noClicks];
        yes.style.transform = `scale(${s[0]}, ${s[1]})`;
        yes.style.zIndex = 10;
        no.innerText = noTexts[noClicks];
        noClicks++;
    }
});

/* 💥 ВЗРЫВ */
function heartExplosion(count) {
    for (let i = 0; i < count; i++) {
        const h = document.createElement("div");
        h.className = "explosion-heart";
        h.textContent = "❤️";

        const a = Math.random() * Math.PI * 2;
        const d = 80 + Math.random() * 200;

        h.style.setProperty("--x", `${Math.cos(a) * d}px`);
        h.style.setProperty("--y", `${Math.sin(a) * d}px`);

        document.body.appendChild(h);
        setTimeout(() => h.remove(), 1800);
    }
}

function doubleExplosion() {
    heartExplosion(60);
    setTimeout(() => heartExplosion(40), 350);
}

/* 📩 TELEGRAM */
function openTelegram() {
    const msg = encodeURIComponent("Я сказала ДА 💖💍");
    window.open(`https://t.me/share/url?text=${msg}`, "_blank");
}

/* ✅ КНОПКА ДА — ВАЖНО */
yes.addEventListener("click", () => {

    // 🔊 МУЗЫКА — СРАЗУ В КЛИКЕ (iOS SAFE)
    music1.pause();
    music1.currentTime = 0;

    music2.currentTime = 0;
    music2.play();

    // 💥 ЭФФЕКТЫ
    doubleExplosion();

    gif.src = "fireworks-exploding-heart.gif";
    text.innerText = "урааа ❤️❤️❤️";

    yes.style.display = "none";
    no.style.display = "none";

    // 📩 Telegram можно с задержкой
    setTimeout(openTelegram, 1200);
});
