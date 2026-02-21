document.documentElement.classList.remove("dark");
localStorage.theme = "light";

const navbar = document.getElementById("navbar");
const navLink = document.getElementById("navLink");
const mobileMenu = document.getElementById("mobileMenu");

function openMenu() {
mobileMenu.style.transform = "translateX(-16rem)";
}

function closeMenu() {
mobileMenu.style.transform = "translateX(0)";
}

window.addEventListener("scroll", () => {
if (window.scrollY > 50) {
navbar.classList.add(
"bg-white/40",
"backdrop-blur-lg",
"shadow-sm",
"border-b",
"border-white/30"
);
} else {
navbar.classList.remove(
"bg-white/40",
"backdrop-blur-lg",
"shadow-sm",
"border-b",
"border-white/30"
);
}
});
