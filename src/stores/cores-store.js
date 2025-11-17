import { defineStore } from 'pinia';
import { getCoreById } from 'src/services/spaceXService';

export const useCoresStore = defineStore('cores', {
    state: () => ({
        cores: new Map(),
        loading: new Set(),
        error: null,
    }),

    getters: {
        getCore: (state) => (id) => {
            return state.cores.get(id);
        },
    },

    actions: {
        async fetchCore(id) {
            if (this.cores.has(id) || this.loading.has(id)) return;

            this.loading.add(id);
            this.error = null;
            try {
                const response = await getCoreById(id);
                this.cores.set(id, response.data);
            } catch (err) {
                this.error = err;
                console.error(`Erreur lors de la récupération du core ${id}:`, err);
            } finally {
                this.loading.delete(id);
            }
        },
    },
});