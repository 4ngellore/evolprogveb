// 1. АНІМАЦІЯ З КНОПКАМИ КЕРУВАННЯ (сторінка animation.html)
const box = document.getElementById("animatedBox");
const stage = document.getElementById("stage");
const statusInfo = document.getElementById("statusInfo");

if (box && stage && statusInfo) {
    const animState = {
        positionX: 20,
        speed: 4,
        direction: 1,
        angle: 0,
        timerId: null,
        colorIndex: 0
    };

    const colors = ["#124529", "#D66692", "#498014"];

    function moveStep() {
        const maxRight = stage.clientWidth - box.offsetWidth - 20;
        animState.positionX = animState.positionX + animState.speed * animState.direction;
        animState.angle = animState.angle + 3 * animState.direction;

        if (animState.positionX >= maxRight) {
            animState.direction = -1;
        } else if (animState.positionX <= 20) {
            animState.direction = 1;
        }

        box.style.left = animState.positionX + "px";
        box.style.transform = "rotate(" + animState.angle + "deg)";
    }

    function startAnimation() {
        if (animState.timerId === null) {
            animState.timerId = setInterval(moveStep, 20);
            statusInfo.innerHTML = "Статус: анімація запущена (швидкість: " + animState.speed + ").";
        }
    }

    function stopAnimation() {
        clearInterval(animState.timerId);
        animState.timerId = null;
        statusInfo.innerHTML = "Статус: анімація на паузі.";
    }

    function increaseSpeed() {
        if (animState.speed < 16) {
            animState.speed = animState.speed + 3;
        } else {
            animState.speed = 4;
        }
        statusInfo.innerHTML = "Статус: змінено швидкість на " + animState.speed + ".";
    }

    function changeBoxColor() {
        animState.colorIndex = (animState.colorIndex + 1) % colors.length;
        box.style.backgroundColor = colors[animState.colorIndex];
        statusInfo.innerHTML = "Статус: колір блоку змінено.";
    }

    function toggleBoxVisibility() {
        if (box.style.display === "none") {
            box.style.display = "flex";
            statusInfo.innerHTML = "Статус: блок знову відображається.";
        } else {
            box.style.display = "none";
            statusInfo.innerHTML = "Статус: блок приховано.";
        }
    }

    function resetAnimation() {
        stopAnimation();
        animState.positionX = 20;
        animState.speed = 4;
        animState.direction = 1;
        animState.angle = 0;
        box.style.left = "20px";
        box.style.transform = "rotate(0deg)";
        box.style.backgroundColor = colors[0];
        box.style.display = "flex";
        statusInfo.innerHTML = "Статус: параметри скинуто до початкових.";
    }

    document.getElementById("btnStart").addEventListener("click", startAnimation);
    document.getElementById("btnStop").addEventListener("click", stopAnimation);
    document.getElementById("btnSpeed").addEventListener("click", increaseSpeed);
    document.getElementById("btnColor").addEventListener("click", changeBoxColor);
    document.getElementById("btnToggle").addEventListener("click", toggleBoxVisibility);
    document.getElementById("btnReset").addEventListener("click", resetAnimation);
}

// 2. ПЕРЕМИКАННЯ ВКЛАДОК НА ГОЛОВНІЙ СТОРІНЦІ (index.html)
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach(function (button, index) {
    button.addEventListener("click", function () {
        tabButtons.forEach(function (btn) { btn.classList.remove("active"); });
        tabPanels.forEach(function (panel) { panel.classList.remove("active"); });

        button.classList.add("active");
        if (tabPanels[index]) {
            tabPanels[index].classList.add("active");
        }
    });
});

// 3. ОНОВЛЕННЯ КОЛЬОРІВ SVG-КАРТИНОК ПІД ЛОТОСОВУ ПАЛІТРУ (epochs.html)
const darkFills = ["#090d16", "#0b1120", "#0f172a", "#111827", "#131b2e", "#1e293b", "#0a0f1d", "#0d1323"];
const accentColors = ["#38bdf8", "#60a5fa", "#818cf8", "#a855f7", "#c084fc", "#22d3ee", "#34d399", "#10b981", "#f472b6"];

document.querySelectorAll(".timeline-visual svg *").forEach(function (el) {
    const fill = (el.getAttribute("fill") || "").toLowerCase();
    const stroke = (el.getAttribute("stroke") || "").toLowerCase();

    if (darkFills.includes(fill)) {
        const isMainBg = el.tagName.toLowerCase() === "rect" &&
            (el.getAttribute("width") === "100%" || Number(el.getAttribute("width")) >= 260);
        el.setAttribute("fill", isMainBg ? "#F6FBFD" : "#124529");
    }
    if (accentColors.includes(fill)) {
        el.setAttribute("fill", "#D66692");
    }
    if (["#ffffff", "#fff", "#f8fafc", "#e2e8f0", "#cbd5e1", "#94a3b8"].includes(fill)) {
        el.setAttribute("fill", "#124529");
    }
    if (accentColors.includes(stroke)) {
        el.setAttribute("stroke", "#D66692");
    }
});

// 4. ФІЛЬТРАЦІЯ КАРТОК МОВ ПРОГРАМУВАННЯ (tree.html)
const filterButtons = document.querySelectorAll(".filter-pill");
const langCards = document.querySelectorAll(".lang-card");

filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        filterButtons.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");

        const category = btn.getAttribute("data-filter");
        langCards.forEach(function (card) {
            const categories = card.getAttribute("data-category") || "";
            if (category === "all" || categories.includes(category)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});

// 5. ПЕРЕМИКАЧ РЕЖИМІВ НА СТОРІНЦІ МАЙБУТНЬОГО (future.html)
const shiftButtons = document.querySelectorAll(".shift-btn");
const shiftClassic = document.getElementById("shiftContentClassic");
const shiftAi = document.getElementById("shiftContentAi");

if (shiftButtons.length > 0 && shiftClassic && shiftAi) {
    shiftButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            shiftButtons.forEach(function (b) { b.classList.remove("active"); });
            btn.classList.add("active");

            const isAi = btn.getAttribute("data-mode") === "ai";
            shiftClassic.classList.toggle("hidden", isAi);
            shiftAi.classList.toggle("hidden", !isAi);
        });
    });
}