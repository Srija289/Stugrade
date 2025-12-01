// -----------------------------
// 1️⃣ SEARCH BAR
// -----------------------------
const searchInput = document.getElementById("searchInput");
const bookCards = document.querySelectorAll(".book-card");

searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();

    bookCards.forEach(card => {
        const title = card.dataset.title;
        card.style.display = title.includes(value) ? "block" : "none";
    });
});


// -----------------------------
// 2️⃣ ADD TO CART COUNTER
// -----------------------------
let cartCount = 0;
const cartDisplay = document.getElementById("cartCount");
const addCartButtons = document.querySelectorAll(".addCart");

addCartButtons.forEach(button => {
    button.addEventListener("click", () => {
        cartCount++;
        cartDisplay.textContent = cartCount;
    });
});


// -----------------------------
// 3️⃣ DARK / LIGHT MODE TOGGLE
// -----------------------------
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️ Light Mode";
        themeToggle.classList.replace("btn-light", "btn-dark");
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
        themeToggle.classList.replace("btn-dark", "btn-light");
    }
});
