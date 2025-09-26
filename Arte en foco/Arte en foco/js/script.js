// script.js

// ----------- MENÚ ACTIVO DINÁMICO -----------
document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll("nav ul li a");
    const currentPage = window.location.pathname.split("/").pop();

    navLinks.forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });
});

// ----------- ANIMACIONES AL HACER SCROLL -----------
window.addEventListener("scroll", () => {
    const elements = document.querySelectorAll(".fade-in");
    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            el.classList.add("visible");
        }
    });
});

// ----------- FORMULARIO DE CONTACTO -----------
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("#contact-form");

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();

            // Capturamos los datos del formulario
            const name = document.querySelector("#name").value;
            const email = document.querySelector("#email").value;
            const message = document.querySelector("#message").value;

            if (name && email && message) {
                alert(`Gracias ${name}, hemos recibido tu mensaje. Pronto te contactaremos a ${email}.`);
                form.reset(); // limpiar formulario
            } else {
                alert("Por favor completa todos los campos.");
            }
        });
    }
});
