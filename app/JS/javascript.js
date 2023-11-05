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

// Crée un objet contenant les traductions pour chaque élément
const traductions = {
    welcomeMessage: {
        fr: "Bienvenue! 👋🏼",
        en: "Welcome! 👋🏼"
    },
    proposTitle: {
        fr: "A propos",
        en: "About Me"
    },
    formationTitle: {
        fr: "Formation",
        en: "Education"
    },
    projetTitle: {
        fr: "Projets",
        en: "Projects"
    },
    proposText: {
        fr: "A propos"
    }
};

// Fonction pour changer la langue
function changerLangue(langue) {
    document.getElementById("welcome-message").textContent = traductions.welcomeMessage[langue];
    document.getElementById("propos").textContent = traductions.proposTitle[langue];
    document.getElementById("formation").textContent = traductions.formationTitle[langue];
    document.getElementById("Projet").textContent = traductions.projetTitle[langue];
    // Ajoute d'autres éléments à traduire ici
}

// Utilisation de la fonction pour changer la langue en fonction du choix de l'utilisateur
// Par exemple, si l'utilisateur choisit l'anglais
changerLangue("en");
