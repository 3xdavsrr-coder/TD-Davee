const form = document.querySelector("#form-tache");
const champ = document.querySelector("#champ-tache");
const liste = document.querySelector("#liste-taches");

function ajouterTache(titre) {
  const li = document.createElement("li");
  li.textContent = titre;

  const supprimer = document.createElement("button");
  supprimer.type = "button";
  supprimer.textContent = "Supprimer";
  supprimer.addEventListener("click", () => li.remove());

  li.appendChild(supprimer);
  liste.appendChild(li);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const titre = champ.value.trim();

  if (titre !== "") {
    ajouterTache(titre);
    champ.value = "";
  }
});
