document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("form");
    const nomInput = document.getElementById("nom");
    const ageInput = document.getElementById("age");
    const activiteInput = document.getElementById("activite");
    const searchInput = document.getElementById("recherche");
    const liste = document.getElementById("liste");
    const total = document.getElementById("total");

    let inscriptions = JSON.parse(localStorage.getItem("inscriptions")) || [];

    // Sauvegarder les données
    function sauvegarder() {
        localStorage.setItem("inscriptions", JSON.stringify(inscriptions));
    }

    // Afficher les inscriptions
    function afficherInscriptions(data = inscriptions) {
        liste.innerHTML = "";

        data.forEach(function(personne) {
            const tr = document.createElement("tr");

            tr.innerHTML = `
                <td>${personne.nom}</td>
                <td>${personne.age}</td>
                <td>${personne.activite}</td>
                <td>${personne.date}</td>
                <td>
                    <button class="delete-btn" data-id="${personne.id}">
                        Supprimer
                    </button>
                </td>
            `;

            liste.appendChild(tr);
        });

        total.textContent = inscriptions.length;
    }

    // Ajouter une inscription
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const nom = nomInput.value.trim();
        const age = Number(ageInput.value);
        const activite = activiteInput.value;

        if (!nom || !age || age < 1 || !activite) {
            alert("Remplissez tous les champs !");
            return;
        }

        const personne = {
            id: Date.now(),
            nom: nom,
            age: age,
            activite: activite,
            date: new Date().toLocaleString("fr-FR")
        };

        inscriptions.push(personne);

        sauvegarder();
        afficherInscriptions();

        form.reset();

        alert("Inscription réussie !");
    });

    // Supprimer une inscription
    liste.addEventListener("click", function(e) {
        if (e.target.classList.contains("delete-btn")) {
            const id = Number(e.target.dataset.id);

            if (confirm("Voulez-vous supprimer cette inscription ?")) {
                inscriptions = inscriptions.filter(function(personne) {
                    return personne.id !== id;
                });

                sauvegarder();
                afficherInscriptions();
            }
        }
    });

    // Rechercher un participant
    searchInput.addEventListener("input", function() {
        const recherche = searchInput.value.toLowerCase();

        const resultats = inscriptions.filter(function(personne) {
            return personne.nom.toLowerCase().includes(recherche);
        });

        afficherInscriptions(resultats);
    });

    // Affichage initial
    afficherInscriptions();

});