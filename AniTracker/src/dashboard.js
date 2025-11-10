import AnimeAPI from "./classes/animeApi.js";
import JournalManager from "./classes/JournalManager.js";

// Create OOP instances
const api = new AnimeAPI();
const journal = new JournalManager();

// ===============================
// SEARCH ANIME 
// ===============================
async function searchAnime() {
    const query = document.getElementById("searchInput").value.trim();
    const resultsDiv = document.getElementById("results");

    if (!query) {
        resultsDiv.innerHTML = "<p>Please enter a search term.</p>";
        return;
    }

    resultsDiv.innerHTML = "<p>Loading...</p>";

    const list = await api.searchAnime(query);

    if (!list || list.length === 0) {
        resultsDiv.innerHTML = "<p>No results found.</p>";
        return;
    }

    displayResults(list);
}

// ===============================
// RANDOM ANIME 
// ===============================
async function randomAnime() {
    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "<p>Loading random pick...</p>";

    const anime = await api.randomAnime();

    if (!anime) {
        resultsDiv.innerHTML = "<p>Error loading random anime.</p>";
        return;
    }

    displayResults([anime]);
}

// ===============================
// DISPLAY RESULTS 
// ===============================
function displayResults(animeList) {
    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";

    animeList.forEach(anime => {
        const card = document.createElement("div");
        card.className = "anime-card";

        card.innerHTML = `
            <img src="${anime.images.jpg.image_url}" class="anime-img">
            <h3>${anime.title}</h3>
            <p>${anime.type || "Unknown Type"}</p>
            <p>Score: ${anime.score || "N/A"}</p>
            <button class="view-btn" onclick="openAnime('${anime.mal_id}')">View</button>
        `;

        resultsDiv.appendChild(card);
    });
}

// ===============================
// OPEN MODAL 
// ===============================
async function openAnime(id) {
    const modal = document.getElementById("animeModal");
    modal.style.display = "flex";

    const anime = await api.getAnimeById(id);
    if (!anime) return;

    // Main details
    document.getElementById("modalImg").src = anime.images.jpg.image_url;
    document.getElementById("modalTitle").textContent = anime.title;
    document.getElementById("modalSynopsis").textContent =
        anime.synopsis || "No synopsis available.";

    document.getElementById("modalScore").textContent =
        `Score: ${anime.score || "N/A"}`;
    document.getElementById("modalRating").textContent =
        anime.rating || "No rating";
    document.getElementById("modalSource").textContent =
        `Source: ${anime.source || "Unknown"}`;

    document.getElementById("modalRank").textContent =
        `Rank: ${anime.rank || "N/A"}`;
    document.getElementById("modalPopularity").textContent =
        `Popularity: ${anime.popularity || "N/A"}`;

    document.getElementById("modalGenres").textContent =
        anime.genres.map(g => g.name).join(", ") || "Unknown";

    document.getElementById("modalProducers").textContent =
        anime.producers.map(p => p.name).join(", ") || "Unknown";

    document.getElementById("modalAired").textContent =
        `${anime.aired.from?.split("T")[0] || "?"} → ${anime.aired.to?.split("T")[0] || "?"}`;

    // MAL link
    document.getElementById("modalLink").href = anime.url;

    // store selected anime for journal
    window.selectedAnime = anime;
}

// ===============================
// CLOSE MODAL
// ===============================
function closeModal() {
    document.getElementById("animeModal").style.display = "none";
}

// ===============================
// ADD TO JOURNAL 
// ===============================
function addToJournal() {
    if (!window.selectedAnime) return;

    const { title, images } = window.selectedAnime;
    const image = images.jpg.image_url;

    journal.addEntry(title, image);               
    journal.showFeedback("Added to your journal!"); 

    closeModal();
}

// ===============================
// NAVIGATION
// ===============================
function goToJournal() {
  window.location.href = "journal.html";
}

function goToMyPicks() {
  window.location.href = "mypicks.html";
}

// Make functions accessible in HTML
window.searchAnime = searchAnime;
window.randomAnime = randomAnime;
window.openAnime = openAnime;
window.closeModal = closeModal;
window.addToJournal = addToJournal;
window.goToJournal = goToJournal;
window.goToMyPicks = goToMyPicks;