const API_URL = "http://127.0.0.1:8000/api/livres";

const alertBox = document.getElementById("alert-box");
const form = document.getElementById("livre-form");
const formTitle = document.getElementById("form-title");
const btnSubmit = document.getElementById("btn-submit");
const btnCancel = document.getElementById("btn-cancel");
const btnRefresh = document.getElementById("btn-refresh");
const tbody = document.getElementById("livres-tbody");

const inputId = document.getElementById("livre-id");
const inputTitre = document.getElementById("titre");
const inputAuteur = document.getElementById("auteur");
const inputPrix = document.getElementById("prix");
const inputQuantite = document.getElementById("quantite");

function showAlert(message, type = "success") {
    alertBox.className = `alert alert-${type}`;
    alertBox.innerHTML = message;
    alertBox.classList.remove("d-none");
}

function hideAlert() {
    alertBox.classList.add("d-none");
}

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text ?? "";
    return div.innerHTML;
}

function formatValidationErrors(data) {
    if (data && data.errors) {
        const list = Object.values(data.errors).flat().map(e => `<li>${escapeHtml(e)}</li>`).join("");
        return `<strong>Erreur de validation :</strong><ul class="mb-0 mt-1">${list}</ul>`;
    }
    return escapeHtml(data?.message || "Une erreur est survenue.");
}

function resetForm() {
    form.reset();
    inputId.value = "";
    formTitle.textContent = "Ajouter un nouveau livre";
    btnSubmit.textContent = "Ajouter le livre";
    btnSubmit.className = "btn btn-primary";
    btnCancel.classList.add("d-none");
}

// Charger et afficher tous les livres
async function chargerLivres() {
    try {
        const res = await fetch(API_URL, {
            headers: { "Accept": "application/json" }
        });
        if (!res.ok) throw new Error("Impossible de charger le catalogue.");
        const json = await res.json();
        const livres = json.data || [];

        if (livres.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" class="text-center text-muted py-4">Aucun livre dans le catalogue.</td></tr>`;
            return;
        }

        tbody.innerHTML = livres.map(livre => `
            <tr>
                <td>${livre.id}</td>
                <td>${escapeHtml(livre.titre)}</td>
                <td>${escapeHtml(livre.auteur)}</td>
                <td>${Number(livre.prix).toFixed(2)}</td>
                <td>${livre.quantite}</td>
                <td class="text-end">
                    <button class="btn btn-sm btn-warning me-1" onclick="preparerModification(${livre.id})">Modifier</button>
                    <button class="btn btn-sm btn-danger" onclick="supprimerLivre(${livre.id}, '${escapeHtml(livre.titre).replace(/'/g, "\\'")}')">Supprimer</button>
                </td>
            </tr>
        `).join("");
    } catch (err) {
        showAlert(escapeHtml(err.message), "danger");
        tbody.innerHTML = `<tr><td colspan="6" class="text-center text-danger py-4">Erreur de connexion à l'API.</td></tr>`;
    }
}

// Ajouter ou Modifier un livre
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    hideAlert();

    const id = inputId.value;
    const payload = {
        titre: inputTitre.value.trim(),
        auteur: inputAuteur.value.trim(),
        prix: inputPrix.value === "" ? "" : Number(inputPrix.value),
        quantite: inputQuantite.value === "" ? "" : Number(inputQuantite.value),
    };

    const url = id ? `${API_URL}/${id}` : API_URL;
    const method = id ? "PUT" : "POST";

    try {
        const res = await fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
            },
            body: JSON.stringify(payload),
        });
        const data = await res.json();

        if (!res.ok) {
            showAlert(formatValidationErrors(data), "danger");
            return;
        }

        showAlert(escapeHtml(data.message || (id ? "Livre modifié." : "Livre ajouté.")), "success");
        resetForm();
        await chargerLivres();
    } catch (err) {
        showAlert("Erreur réseau : vérifiez que le serveur Laravel et CORS sont actifs.", "danger");
    }
});

// Préparer la modification d'un livre
async function preparerModification(id) {
    hideAlert();
    try {
        const res = await fetch(`${API_URL}/${id}`, {
            headers: { "Accept": "application/json" }
        });
        const json = await res.json();
        if (!res.ok) {
            showAlert(formatValidationErrors(json), "danger");
            return;
        }
        const livre = json.data;
        inputId.value = livre.id;
        inputTitre.value = livre.titre;
        inputAuteur.value = livre.auteur;
        inputPrix.value = livre.prix;
        inputQuantite.value = livre.quantite;
        formTitle.textContent = `Modifier le livre #${livre.id}`;
        btnSubmit.textContent = "Enregistrer les modifications";
        btnSubmit.className = "btn btn-warning";
        btnCancel.classList.remove("d-none");
        window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
        showAlert("Erreur lors de la récupération du livre.", "danger");
    }
}

// Supprimer un livre avec confirmation
async function supprimerLivre(id, titre) {
    hideAlert();
    if (!confirm(`Voulez-vous vraiment supprimer le livre "${titre}" ?`)) {
        return;
    }
    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
            headers: { "Accept": "application/json" }
        });
        const data = await res.json();
        if (!res.ok) {
            showAlert(formatValidationErrors(data), "danger");
            return;
        }
        showAlert(escapeHtml(data.message || "Livre supprimé."), "success");
        await chargerLivres();
    } catch (err) {
        showAlert("Erreur lors de la suppression du livre.", "danger");
    }
}

btnCancel.addEventListener("click", () => {
    hideAlert();
    resetForm();
});
btnRefresh.addEventListener("click", () => {
    hideAlert();
    chargerLivres();
});

chargerLivres();