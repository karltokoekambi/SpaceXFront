import { defineStore } from 'pinia';
import { getCapsuleById } from 'src/services/spaceXService';

export const useCapsulesStore = defineStore('capsules', {
    state: () => ({
        capsules: new Map(),
        loading: new Set(),
        error: null,
    }),

    getters: {
        getCapsule: (state) => (id) => {
            return state.capsules.get(id);
        },
    },

    actions: {
        async fetchCapsule(id) {
            if (this.capsules.has(id) || this.loading.has(id)) return;

            this.loading.add(id);
            this.error = null;
            try {
                const response = await getCapsuleById(id);
                this.capsules.set(id, response.data);
            } catch (err) {
                this.error = err;
                console.error(`Erreur lors de la récupération de la capsule ${id}:`, err);
            } finally {
                this.loading.delete(id);
            }
        },
    },
});