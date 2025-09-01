document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("main section");
    const reveal = () => {
        const trigger = window.innerHeight * 0.85;
        sections.forEach(section => {
            const top = section.getBoundingClientRect().top;
            if (top < trigger) {
                section.classList.add("visible");
            }
        });
    };
    window.addEventListener("scroll", reveal);
    reveal();

    const h1 = document.querySelector("header h1");
    if (h1) {
        h1.style.opacity = 0;
        h1.style.transform = "translateY(-30px)";
        setTimeout(() => {
            h1.style.transition = "opacity 0.4s, transform 0.4s";
            h1.style.opacity = 1;
            h1.style.transform = "translateY(0)";
        }, 100);
    }
});

window.addEventListener("scroll", () => {
    const header = document.querySelector("header");
    if (window.scrollY > 30) {
        header.style.boxShadow = "0 6px 24px rgba(99,102,241,0.18)";
        header.style.background = "linear-gradient(90deg, #6366f1 0%, #2563eb 80%)";
    } else {
        header.style.boxShadow = "0 2px 12px rgba(50,50,93,0.08)";
        header.style.background = "linear-gradient(90deg, #6366f1 0%, #2563eb 100%)";
    }
});

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute("href"));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 120,
                behavior: "smooth"
            });
        }
    });
});