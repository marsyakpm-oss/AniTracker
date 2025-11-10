// src/classes/JournalEntry.js
export default class JournalEntry {
    constructor(title, image, progress = "watching", review = "") {
        this.title = title;
        this.image = image;
        this.progress = progress;
        this.review = review;
        this.createdAt = Date.now();   
    }
}