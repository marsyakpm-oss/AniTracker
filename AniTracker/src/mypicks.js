import AnimeAPI from "./classes/animeApi.js";
import JournalManager from "./classes/JournalManager.js";

const api = new AnimeAPI();
const journal = new JournalManager();

// ===============================
// NAVIGATION
// ===============================
function goHome() {
  window.location.href = "index.html";
}

function goToJournal() {
  window.location.href = "journal.html";
}

// ===============================
// APPLY FILTERS + FETCH RESULTS
// ===============================
async function applyPicks() {
  const resultsDiv = document.getElementById("pickResults");
  resultsDiv.innerHTML = "<p>Loading...</p>";

  let type = document.getElementById("pickType").value;
  let genre = document.getElementById("pickGenre").value;
  let sort = document.getElementById("pickSort").value;

  // ✅ Start with quality defaults
  let url = `https://api.jikan.moe/v4/anime?order_by=score&sort=desc&sfw=true&limit=20&page=1`;

  // ✅ Type fixes
  if (type === "anime") {
    url += "&type=tv";
  } else if (type === "movie") {
    url += "&type=movie";
  }

  // ✅ Genre
  if (genre) {
    url += `&genres=${genre}`;
  }

  try {
    const res = await fetch(url);
    const data = await res.json();

    let list = data.data || [];

    list = list.filter(a => a.score >= 6.5);

    if (sort === "asc") {
      list.sort((a, b) => a.popularity - b.popularity);
    } else if (sort === "desc") {
      list.sort((a, b) => b.popularity - a.popularity);
    } else if (sort === "yearAsc") {
      list.sort((a, b) => (a.year || 0) - (b.year || 0));
    } else if (sort === "yearDesc") {
      list.sort((a, b) => (b.year || 0) - (a.year || 0));
    }

    if (!list.length) {
      resultsDiv.innerHTML = "<p>No results found.</p>";
      return;
    }

    displayPickResults(list);

  } catch (err) {
    console.error(err);
    resultsDiv.innerHTML = "<p>Error loading recommendations.</p>";
  }
}

// ===============================
// DISPLAY PICK RESULTS
// ===============================
function displayPickResults(list) {
  const container = document.getElementById("pickResults");
  container.innerHTML = "";

  list.forEach(anime => {
    const card = document.createElement("div");
    card.className = "anime-card";

    card.innerHTML = `
      <img src="${anime.images.jpg.image_url}" class="anime-img">
      <h3>${anime.title}</h3>
      <p>${anime.type || ""}</p>
      <p>Score: ${anime.score || "N/A"}</p>
      <button class="view-btn" onclick="openPicksAnime('${anime.mal_id}')">View</button>
    `;

    container.appendChild(card);
  });
}

// ===============================
// OPEN PICKS MODAL
// ===============================
async function openPicksAnime(id) {
  const modal = document.getElementById("picksModal");
  modal.style.display = "flex";

  const anime = await api.getAnimeById(id);
  if (!anime) return;

  document.getElementById("picksImg").src = anime.images.jpg.image_url;
  document.getElementById("picksTitle").textContent = anime.title;
  document.getElementById("picksSynopsis").textContent =
    anime.synopsis || "No synopsis available.";

  document.getElementById("picksScore").textContent =
    `Score: ${anime.score || "N/A"}`;
  document.getElementById("picksRating").textContent = anime.rating || "";
  document.getElementById("picksSource").textContent = anime.source || "";

  document.getElementById("picksRank").textContent =
    `Rank: ${anime.rank || "N/A"}`;
  document.getElementById("picksPopularity").textContent =
    `Popularity: ${anime.popularity || "N/A"}`;

  document.getElementById("picksGenres").textContent =
    anime.genres.map(g => g.name).join(", ") || "Unknown";

  document.getElementById("picksProducers").textContent =
    anime.producers.map(p => p.name).join(", ") || "Unknown";

  document.getElementById("picksAired").textContent =
    `${anime.aired.from?.split("T")[0] || "?"} → ${anime.aired.to?.split("T")[0] || "?"}`;

  document.getElementById("picksLink").href = anime.url;

  window.picksSelected = anime;
}

function closePicksModal() {
  document.getElementById("picksModal").style.display = "none";
}

// ===============================
// ADD TO JOURNAL
// ===============================
function addPicksToJournal() {
  if (!window.picksSelected) return;

  const { title, images } = window.picksSelected;

  journal.addEntry(title, images.jpg.image_url);
  journal.showFeedback("Added to your anime journal!");

  closePicksModal();
}

// ===============================
// EXPORT FUNCTIONS
// ===============================
window.goHome = goHome;
window.goToJournal = goToJournal;
window.applyPicks = applyPicks;
window.openPicksAnime = openPicksAnime;
window.closePicksModal = closePicksModal;
window.addPicksToJournal = addPicksToJournal;