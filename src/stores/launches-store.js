import { defineStore } from 'pinia';
import { getLaunches, getLatestLaunch, getNextLaunch, getUpcomingLaunches, getLaunchById } from 'src/services/spaceXService';

export const useLaunchesStore = defineStore('launches', {
    state: () => ({
        launches: [],
        latestLaunch: null,
        nextLaunch: null,
        currentLaunch: null,
        upcomingLaunches: [],
        loading: false,
        error: null,
    }),

    getters: {
        successfulLaunches: (state) => state.launches.filter((l) => l.success),
        getLaunchFromLists: (state) => (id) => {
            return state.launches.find(l => l.id === id) || state.upcomingLaunches.find(l => l.id === id);
        }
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

        async fetchNextLaunch(force = false) {
            if (this.nextLaunch && !force) {
                return;
            }

            this.loading = true;
            this.error = null;
            try {
                const response = await getNextLaunch();
                this.nextLaunch = response.data;
            } catch (err) {
                console.error('Erreur dans le store Pinia (fetchNextLaunch):', err);
                this.error = err;
            } finally {
                this.loading = false;
            }
        },

        async fetchUpcomingLaunches() {
            if (this.upcomingLaunches.length > 0) {
                return;
            }
            this.loading = true;
            this.error = null;
            try {
                const response = await getUpcomingLaunches();
                this.upcomingLaunches = response.data;
            } catch (err) {
                console.error('Erreur dans le store Pinia (fetchUpcomingLaunches):', err);
                this.error = err;
            } finally {
                this.loading = false;
            }
        },

        async fetchLaunchById(id) {
            const existingLaunch = this.getLaunchFromLists(id);
            if (existingLaunch) {
                this.currentLaunch = existingLaunch;
                return;
            }

            this.loading = true;
            this.error = null;
            try {
                const response = await getLaunchById(id);
                this.currentLaunch = response.data;
            } catch (err) {
                console.error(`Erreur dans le store Pinia (fetchLaunchById ${id}):`, err);
                this.error = err;
            } finally {
                this.loading = false;
            }
        },

        clearCurrentLaunch() {
            this.currentLaunch = null;
        }
    },
});
