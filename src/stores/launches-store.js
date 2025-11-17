import { defineStore } from 'pinia';
import { getLaunches, getLatestLaunch } from 'src/services/spaceXService';

export const useLaunchesStore = defineStore('launches', {
    state: () => ({
        launches: [],
        latestLaunch: null,
        loading: false,
        error: null,
    }),

    getters: {
        successfulLaunches: (state) => state.launches.filter((l) => l.success),
    },

    actions: {
        async fetchLaunches() {
            if (this.launches.length > 0) {
                return;
            }
            this.loading = true;
            this.error = null;
            try {
                const response = await getLaunches();
                this.launches = response.data.sort((a, b) => b.flight_number - a.flight_number);
            } catch (err) {
                console.error('Erreur dans le store Pinia (fetchLaunches):', err);
                this.error = err;
            } finally {
                this.loading = false;
            }
        },

        async fetchLatestLaunch(force = false) {
            if (this.latestLaunch && !force) {
                return;
            }

            this.loading = true;
            this.error = null;
            try {
                const response = await getLatestLaunch();
                this.latestLaunch = response.data;
            } catch (err) {
                console.error('Erreur dans le store Pinia (fetchLatestLaunch):', err);
                this.error = err;
            } finally {
                this.loading = false;
            }
        },
    },
});
