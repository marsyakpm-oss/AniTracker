// src/classes/JournalManager.js
import JournalEntry from "./JournalEntry.js";

export default class JournalManager {
    constructor(storageKey = "animeJournal") {
        this.storageKey = storageKey;
        this.entries = this.loadEntries();
    }

    // Load from localStorage
    loadEntries() {
        const saved = JSON.parse(localStorage.getItem(this.storageKey)) || [];
        return saved.map(e => new JournalEntry(e.title, e.image, e.progress, e.review));
    }

    // Save to localStorage
    saveEntries() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.entries));
    }

    // CREATE
    addEntry(title, image) {
        const newEntry = new JournalEntry(title, image);
        this.entries.push(newEntry);
        this.saveEntries();
        return newEntry;
    }

    // READ
    getAllEntries() {
        return this.entries;
    }

    // UPDATE
    updateEntry(index, updatedData) {
        if (!this.entries[index]) return false;

        this.entries[index].progress = updatedData.progress;
        this.entries[index].review = updatedData.review;

        this.saveEntries();
        return true;
    }

    // DELETE
    deleteEntry(index) {
        if (!this.entries[index]) return false;

        this.entries.splice(index, 1);
        this.saveEntries();
        return true;
    }

    // FEEDBACK (modal)
    showFeedback(message) {
        const modal = document.getElementById("feedbackModal");
        const msg = document.getElementById("feedbackMessage");
        const btn = document.getElementById("feedbackOkBtn");

        if (!modal || !msg || !btn) {
            alert(message); // fallback if HTML not present
            return;
        }

        msg.textContent = message;
        modal.style.display = "flex";

        btn.onclick = () => {
            modal.style.display = "none";
        };
    }

}