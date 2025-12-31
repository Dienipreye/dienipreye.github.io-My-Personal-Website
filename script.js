const button = document.getElementById("colorBtn");

button.addEventListener("click", function () {
    const colors = ["#e5e7eb", "#d1d5db", "#c7d2fe", "#f3f4f6"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
});
