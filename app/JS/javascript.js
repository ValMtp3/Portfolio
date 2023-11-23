// Masque le bouton au chargement de la page
document.getElementById("back-to-top-btn").style.display = "none";

window.addEventListener("scroll", function () {
    let t = document.getElementById("back-to-top-btn");
    if (300 < window.pageYOffset) {
        t.style.display = "block";
    } else {
        t.style.display = "none";
    }
});
// Ajoute un événement au clic sur le bouton pour remonter en haut de la page
document
    .getElementById("back-to-top-btn")
    .addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
