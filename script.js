function toggleDark() {
    document.body.classList.toggle("dark");
    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark") ? "dark" : "light"
    );
}

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 10);
});

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: "0px 0px -120px 0px" });

reveals.forEach(el => observer.observe(el));

const heroVideo = document.querySelector(".hero video");

window.addEventListener("scroll", () => {
    if (!heroVideo) return;
    const progress = Math.min(window.scrollY / 600, 1);
    heroVideo.style.transform = `scale(${1.15 - progress * 0.25})`;
    heroVideo.style.opacity = 1 - progress * 0.6;
});

window.addEventListener("load", () => {
    if (heroVideo) {
        heroVideo.style.opacity = 1;
        heroVideo.style.transform = "scale(1)";
    }
});