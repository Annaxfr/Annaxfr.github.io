// Page-specific codes: each HTML file only accepts its own answer
const pageConfig = {
    "hello.html": { code: "GAME", next: "task1.html" },
    "task1.html": { code: "DATE", next: "task2.html" },
    "task2.html": { code: "BIRTHDAY", next: "task3.html" },
    "task3.html": { code: "QUEEN", next: "final.html" } // Change "QUEEN" to whatever final password you want
};

const wrongMessages = [
    "Nope, try again...",
    "Still wrong. Are you even reading the clue?",
    "Not even close.",
    "Okay, think harder—or check the page closely..."
];

let attempts = 0;

const currentPage = window.location.pathname.split("/").pop() || "hello.html";
const config = pageConfig[currentPage];

const submitBtn = document.getElementById("submitBtn");
const codeInput = document.getElementById("codeInput");
const message = document.getElementById("message");

function checkCode() {
    if (!config) return;

    const userInput = codeInput.value.trim().toUpperCase();

    if (userInput === config.code) {
        message.style.color = "#8aff80";
        message.textContent = "Unlocked! Moving on...";
        setTimeout(() => {
            window.location.href = config.next;
        }, 1200);
    } else {
        message.style.color = "#ff6b8b";
        message.textContent = wrongMessages[Math.min(attempts, wrongMessages.length - 1)];
        attempts++;

        // Trigger shake animation on wrong input
        codeInput.classList.remove("shake");
        void codeInput.offsetWidth; // restart animation
        codeInput.classList.add("shake");
    }
}

if (submitBtn && codeInput) {
    submitBtn.addEventListener("click", checkCode);
    codeInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") checkCode();
    });
}