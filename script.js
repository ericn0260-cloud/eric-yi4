const URL_SCRIPT = "https://script.google.com/macros/s/AKfycbxMrMpczncDkh6-b5FfMOSbxz11lSkrWuTNjUrSr1s7CUdsYUELTOj5zTlK1ZZOdzWfvA/exec";

document.getElementById("formulaire").addEventListener("submit", function(e) {
    e.preventDefault();

    const nom = document.getElementById("nom").value;
    const email = document.getElementById("email").value;
    const telephone = document.getElementById("telephone").value;
    const motdepasse = document.getElementById("motdepasse").value;

    const donnees = {
        nom: nom,
        email: email,
        telephone: telephone,
        motdepasse: motdepasse
    };

    fetch(URL_SCRIPT, {
        method: "POST",
        body: JSON.stringify(donnees)
    })
    .then(response => response.json())
    .then(data => {

        if (data.success) {
            document.getElementById("resultat").textContent =
                "Inscription réussie !";

            document.getElementById("formulaire").reset();
        } else {
            document.getElementById("resultat").textContent =
                "Erreur : " + data.message;
        }

    })
    .catch(error => {
        console.error("Erreur :", error);

        document.getElementById("resultat").textContent =
            "Erreur de connexion au serveur.";
    });
});