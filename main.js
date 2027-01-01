/* Mobile nav */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
function setMenu(open) {
	navLinks.classList.toggle("open", open);
	hamburger.setAttribute("aria-expanded", open);
}
hamburger.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
navLinks.addEventListener("click", (e) => {
	if (e.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
	if (e.key === "Escape") setMenu(false);
});

/* Typing animation */
const typing = document.querySelector(".typing");
const phrases = ["Frontend Developer", "Virtual Assistant", "Tech Enthusiast"];
let phrase = 0, length = 0, deleting = false;
function type() {
	const current = phrases[phrase];
	typing.textContent = current.slice(0, length);
	let delay = deleting ? 60 : 110;
	if (!deleting && length === current.length) {
		deleting = true;
		delay = 1400;
	} else if (deleting && length === 0) {
		deleting = false;
		phrase = (phrase + 1) % phrases.length;
		delay = 400;
	} else {
		length += deleting ? -1 : 1;
	}
	setTimeout(type, delay);
}
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
	typing.textContent = phrases.slice(0, 2).join(" and ");
} else {
	type();
}

/* Read more */
const readMoreBtn = document.getElementById("readMoreBtn");
const moreText = document.getElementById("more");
readMoreBtn.addEventListener("click", () => {
	const hidden = moreText.classList.toggle("hidden");
	readMoreBtn.textContent = hidden ? "Read More" : "Read Less";
	readMoreBtn.setAttribute("aria-expanded", !hidden);
});

/* Project carousel */
const track = document.querySelector(".project-scroll");
const leftBtn = document.querySelector(".carousel-btn.left");
const rightBtn = document.querySelector(".carousel-btn.right");
function updateButtons() {
	leftBtn.disabled = track.scrollLeft <= 4;
	rightBtn.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
}
function slide(direction) {
	const step = track.querySelector(".project-card").offsetWidth + 22;
	track.scrollBy({ left: direction * step, behavior: "smooth" });
}
leftBtn.addEventListener("click", () => slide(-1));
rightBtn.addEventListener("click", () => slide(1));
track.addEventListener("scroll", updateButtons);
window.addEventListener("resize", updateButtons);
window.addEventListener("load", updateButtons);
updateButtons();

/* Scroll to top */
const scrollTopBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll", () => {
	scrollTopBtn.style.display = window.scrollY > 240 ? "grid" : "none";
});
scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0 }));
