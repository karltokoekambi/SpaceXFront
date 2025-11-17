import { defineStore } from 'pinia';
import { getRocketById } from 'src/services/spaceXService';

export const useRocketsStore = defineStore('rockets', {
    state: () => ({
        rockets: new Map(),
        loading: new Set(),
        error: null,
    }),

    getters: {
        getRocket: (state) => (id) => {
            return state.rockets.get(id);
        },
    },

    actions: {
        async fetchRocket(id) {
            if (this.rockets.has(id) || this.loading.has(id)) return;

            this.loading.add(id);
            this.error = null;
            try {
                const response = await getRocketById(id);
                this.rockets.set(id, response.data);
            } catch (err) {
                this.error = err;
                console.error(`Erreur lors de la récupération de la fusée ${id}:`, err);
            } finally {
                this.loading.delete(id);
            }
        },
    },
});