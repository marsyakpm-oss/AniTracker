import JournalManager from "./classes/JournalManager.js";

const journal = new JournalManager();
let currentEditIndex = null;

// =======================
// NAVIGATION
// =======================
function goHome() {
  window.location.href = "index.html";
}

function goToMyPicks() {
  window.location.href = "mypicks.html";
}

// =======================
// LOAD ENTRIES
// =======================
function loadJournal() {
  const entries = journal.getAllEntries();

  const container = document.getElementById("journalEntries");
  container.innerHTML = "";

  entries.forEach((entry, index) => {
    const card = document.createElement("div");
    card.className = "journal-card";

    card.innerHTML = `
      <img src="${entry.image}">
      <h3 class="journal-title">${entry.title}</h3>

      <div class="progress-badge">${entry.progress}</div>
      <p class="review-text">${entry.review || "No review yet..."}</p>

      <button class="journal-btn" onclick="editEntry(${index})">edit</button>
      <button class="journal-btn" onclick="deleteEntry(${index})">delete</button>
    `;

    container.appendChild(card);
  });
}

// =======================
// DELETE ENTRY
// =======================
function deleteEntry(index) {
  journal.deleteEntry(index);
  journal.showFeedback("Entry deleted.");
  loadJournal();
}

// =======================
// EDIT ENTRY
// =======================
function editEntry(index) {
  currentEditIndex = index;
  const entry = journal.entries[index];

  document.getElementById("editProgress").value = entry.progress;
  document.getElementById("editReview").value = entry.review;

  document.getElementById("editModal").classList.add("show");
}

function closeEdit() {
  document.getElementById("editModal").classList.remove("show");
}

// =======================
// SAVE EDIT
// =======================
function saveEdit() {
  const progress = document.getElementById("editProgress").value;
  const review = document.getElementById("editReview").value.trim();

  journal.updateEntry(currentEditIndex, { progress, review });

  journal.showFeedback("Changes saved.");
  closeEdit();
  loadJournal();
}

// =======================
// INITIAL LOAD
// =======================
loadJournal();

// =======================
// EXPORT FOR HTML
// =======================
window.goHome = goHome;
window.goToMyPicks = goToMyPicks;
window.editEntry = editEntry;
window.deleteEntry = deleteEntry;
window.closeEdit = closeEdit;
window.saveEdit = saveEdit;