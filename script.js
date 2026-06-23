let abierto = false;

function toggleMenu() {
    const menu = document.getElementById("menu");
    const btn = document.getElementById("btnMenu");

    // Verifica si está abierto por la posición
    if (menu.style.left === "10px") {
        // Cerrar menú
        menu.style.left = "-340px";
        btn.style.opacity = "1";
        btn.style.pointerEvents = "auto";
    } else {
        // Abrir menú
        menu.style.left = "10px";
        btn.style.opacity = "0";
        btn.style.pointerEvents = "none";
    }
}

function irA(id) {
    const elemento = document.getElementById(id);

    if (elemento) {
        const offset = 120; // altura del navbar
        const y = elemento.getBoundingClientRect().top + window.pageYOffset - offset;

        window.scrollTo({
            top: y,
            behavior: "smooth"
        });
    }

    // Cierra el menú después de hacer clic
    toggleMenu();
}