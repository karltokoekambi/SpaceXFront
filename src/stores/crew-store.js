import { defineStore } from 'pinia';
import { getCrewMemberById } from 'src/services/spaceXService';

export const useCrewStore = defineStore('crew', {
    state: () => ({
        crew: new Map(),
        loading: new Set(),
        error: null,
    }),

    getters: {
        getCrewMember: (state) => (id) => {
            return state.crew.get(id);
        },
    },

    actions: {
        async fetchCrewMember(id) {
            if (this.crew.has(id) || this.loading.has(id)) return;

            this.loading.add(id);
            this.error = null;
            try {
                const response = await getCrewMemberById(id);
                this.crew.set(id, response.data);
            } catch (err) {
                this.error = err;
                console.error(`Erreur lors de la récupération du membre d'équipage ${id}:`, err);
            } finally {
                this.loading.delete(id);
            }
        },
    },
});