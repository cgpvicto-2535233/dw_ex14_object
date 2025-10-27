const livres = [
    { titre: "1984", auteur: "George Orwell", annee: 1949, disponible: true },
    { titre: "Le Seigneur des anneaux", auteur: "J.R.R. Tolkien", annee: 1954, disponible: false },
    { titre: "Dune", auteur: "Frank Herbert", annee: 1965, disponible: true },
    { titre: "Fahrenheit 451", auteur: "Ray Bradbury", annee: 1953, disponible: true },
    { titre: "Le messie de Dune", auteur: "Frank Herbert", annee: 1969, disponible: true },
];

// Partie 1

// Affichez dans la console le titre du premier livre du tableau.
console.log(livres[0]);
// Affichez le nombre total de livres dans la collection.
console.log(livres.length);
// Utilisez console.table() pour afficher le tableau de livres
console.table(livres);
// Maintenant créez une boucle qui affiche le titre et l’auteur de chaque livre.
livres.forEach((livres) => {
    console.log(livres);
})

// Partie 2

// Ajoutez un nouveau livre à la fin du tableau :
livres.push({ titre: "Neuromancien", auteur: "William Gibson", annee: 1984, disponible: false });

// Changez la disponibilité du livre "Le Seigneur des anneaux" à true.
for (const livre of livres) {
    if (livre.titre === "Le Seigneur des anneaux") {
        livre.disponible = true;
        break;
    }
}

// Supprimez le livre "Fahrenheit 451" du tableau en utilisant findIndex() puis splice()
const indexF = livres.findIndex(livre => livre.titre === "Fahrenheit 451");
if (indexF !== -1) {
    livres.splice(indexF, 1);
}

// Partie 3

// Créez un nouveau tableau contenant uniquement les livres disponibles.
const nouvLivres = livres.filter(livre => livre.disponible);

// Affichez le titre des livres disponibles publiés avant 1960.
console.log("Titres disponibles publiés avant 1960 :");
nouvLivres
    .filter(livre => livre.annee < 1960)
    .forEach(livre => console.log(livre.titre));

// Cherchez s’il existe des livres de l’auteur "Frank Herbert" et affichez un message approprié
const herbert = livres.filter(livre => livre.auteur === "Frank Herbert");
if (herbert.length > 0) {
    console.log("Livres trouvés : " + herbert.map(l => l.titre).join(", "));
} else {
    console.log("Aucun livre de Frank Herbert trouvé.");
}

// Partie 4 – Fonction d'affichage du catalogue
function afficherCatalogue(livresArray) {
    const sorted = livresArray.slice().sort((a, b) => a.annee - b.annee);
    const mapped = sorted.map(l => `=> ${l.titre} (${l.auteur}, ${l.annee}) - ${l.disponible ? "Disponible" : "Non disponible"}`);
    console.log("=== Catalogue des livres ===");
    mapped.forEach(line => console.log(line));
}
// Lancer la fonction
afficherCatalogue(livres);

// Partie 5 – Lancer une recherche depuis un bouton
function rechercherLivre() {
    const auteurRecherche = prompt("Entrez le nom de l'auteur");
    if (!auteurRecherche) {
        alert("Recherche annulée.");
        return;
    }
    const recherche = livres.filter(l => l.auteur.toLowerCase() === auteurRecherche.trim().toLowerCase());
    if (recherche.length > 0) {
        alert("Livres trouvés : " + recherche.map(l => l.titre).join(", "));
    } else {
        alert("Aucun livre de " + auteurRecherche + " trouvé.");
    }
}


