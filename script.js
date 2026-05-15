// 🎂 Change name
let person = prompt("Enter the birthday person's name:");
if (person) {
    document.getElementById("name").textContent = person;
}

// 🎠 Slider
let slides = document.querySelectorAll(".slides img");
let index = 0;

setInterval(() => {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
}, 3000);

// 🎁 Surprise message
function showMessage() {
    document.getElementById("message").style.display = "block";
}

window.addEventListener("load", () => {
    const music = document.getElementById("bgMusic");

    document.body.addEventListener("click", () => {
        music.play().then(() => {
            console.log("Music playing");
        }).catch(err => {
            console.log("Error:", err);
        });
    }, { once: true });
});