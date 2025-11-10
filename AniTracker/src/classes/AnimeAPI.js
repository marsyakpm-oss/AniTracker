// src/classes/AnimeAPI.js
export default class AnimeAPI {
    constructor() {
        this.baseUrl = "https://api.jikan.moe/v4";
    }

    // Search anime by query
    async searchAnime(query) {
        try {
            const res = await fetch(`${this.baseUrl}/anime?q=${query}`);
            const data = await res.json();
            return data.data || [];
        } catch (err) {
            return null; 
        }
    }

    // Get random anime
    async randomAnime() {
        try {
            const res = await fetch(`${this.baseUrl}/random/anime`);
            const data = await res.json();
            return data.data;
        } catch (err) {
            return null;
        }
    }

    // Get anime by ID
    async getAnimeById(id) {
        try {
            const res = await fetch(`${this.baseUrl}/anime/${id}`);
            const data = await res.json();
            return data.data;
        } catch (err) {
            return null;
        }
    }
}