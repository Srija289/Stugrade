document.addEventListener("click", (e) => {
    if (e.target.classList.contains("cart-btn")) {
        const name = e.target.parentElement.querySelector("h2").innerText;
        alert(`${name} added to cart!`);
    }
});
