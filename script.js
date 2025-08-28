
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 50,
                behavior: 'smooth'
            });
        }
    });
});


window.addEventListener("scroll", () => {
    let sections = document.querySelectorAll("h1, h2");
    let scrollPosition = window.scrollY + 200;

    sections.forEach((section) => {
        if (section.offsetTop <= scrollPosition) {
            let id = section.textContent.trim();
            document.querySelectorAll("nav a").forEach((link) => {
                link.classList.remove("active");
                if (link.textContent.includes(id)) {
                    link.classList.add("active");
                }
            });
        }
    });
});




document.querySelectorAll("img").forEach(img => {
    img.addEventListener("mouseover", () => {
        img.style.transform = "scale(1.1)";
        img.style.transition = "transform 0.3s ease";
    });
    img.addEventListener("mouseout", () => {
        img.style.transform = "scale(1)";
    });
});


const style = document.createElement("style");
style.innerHTML = `
    .dark-mode {
        background: #121212;
        color: #ffffff;
    }
    .dark-mode nav a {
        color: #ffcc00;
    }
`;
document.head.appendChild(style);
