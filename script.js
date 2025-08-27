// Typing effect
const text = "Enjoy Big movies, hit series and more from ₹149.";
let i = 0;
function typing() {
  if (i < text.length) {
    document.getElementById("typingText").textContent += text.charAt(i);
    i++;
    setTimeout(typing, 70);
  }
}
typing();

// Show hero animation on load
window.addEventListener("load", () => {
  document.getElementById("hero").classList.add("show");
});

// Navbar background + hide on scroll down
let lastScroll = 0;
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  let currentScroll = window.pageYOffset;
  if (currentScroll > lastScroll && currentScroll > 50) {
    navbar.style.transform = "translateY(-100%)";
  } else {
    navbar.style.transform = "translateY(0)";
  }
  lastScroll = currentScroll;

  // Scroll reveal
  document.querySelectorAll(".reveal").forEach((el) => {
    let windowHeight = window.innerHeight;
    let elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
});

// Language selector
document.getElementById("language").addEventListener("change", function () {
  alert("Language changed to: " + this.value);
});

// Email validation
document.getElementById("startBtn").addEventListener("click", function (e) {
  let email = document.getElementById("email").value;
  let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pattern.test(email)) {
    alert("Please enter a valid email address!");
  } else {
    alert("Welcome to Netflix 🎬");
  }
});

// Ripple effect on buttons
document.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    const x = e.clientX - e.target.offsetLeft;
    const y = e.clientY - e.target.offsetTop;
    btn.style.setProperty("--x", x + "px");
    btn.style.setProperty("--y", y + "px");
  });
});

// Scroll-down arrow smooth scroll
document.querySelector(".scroll-down").addEventListener("click", () => {
  window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
});
