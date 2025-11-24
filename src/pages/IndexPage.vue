<template>
  <q-page class="q-pa-md">
    <h4 class="text-h4 text-center q-mb-md">Tableau de Bord</h4>
    
    <div v-if="loadingLaunches || loadingLatest || loadingNext" class="flex flex-center" style="height: 50vh">
      <q-spinner-dots color="primary" size="50px" />
      <p class="q-ml-md text-h6">Chargement des données...</p>
    </div>

    <div v-else-if="error" class="text-center">
      <q-icon name="warning" color="negative" size="3em" />
      <p class="text-negative">
        Une erreur est survenue lors de la récupération des données.
      </p>
      <p>Détail : {{ error.message }}</p>
    </div>

    <div v-else>
      <!-- Ligne pour les cartes de lancements -->
      <div class="row q-col-gutter-md justify-center">
        <div class="col-12 col-md-6">
          <q-card v-if="latestLaunch" class="dashboard-card" flat bordered>
            <q-card-section class="bg-grey-10">
              <div class="text-h6 text-center">Dernier Lancement</div>
            </q-card-section>
            <q-separator />
            <LaunchCardContent :launch="latestLaunch" />
          </q-card>
        </div>

        <div class="col-12 col-md-6">
          <q-card v-if="nextLaunch" class="dashboard-card" flat bordered>
            <q-card-section class="bg-grey-10">
              <div class="text-h6 text-center">Prochain Lancement</div>
            </q-card-section>
            <q-separator />
            <LaunchCardContent :launch="nextLaunch" />
          </q-card>
        </div>
      </div>

      <!-- Ligne pour le graphique -->
      <div class="row justify-center q-mt-xl">
        <div class="col-12">
          <q-card class="dashboard-card" flat bordered>
          <q-card-section>
            <div v-if="successfulLaunchesCount > 0 || failedLaunchesCount > 0" style="height: 350px">
              <LaunchesStatusChart
                :successful="successfulLaunchesCount"
                :failed="failedLaunchesCount"
              />
            </div>
            <div v-else class="text-center text-grey">
              Données statistiques indisponibles.
            </div>
          </q-card-section>
        </q-card>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { onMounted, computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useLaunchesStore } from 'src/stores/launches-store';
import LaunchCardContent from 'src/components/LaunchCardContent.vue';
import LaunchesStatusChart from 'src/components/LaunchesStatusChart.vue';

const launchesStore = useLaunchesStore();

const { latestLaunch, nextLaunch, launches, loading: storeLoading, error } = storeToRefs(launchesStore);
const { fetchLatestLaunch, fetchNextLaunch, fetchLaunches } = launchesStore;

const successfulLaunchesCount = computed(() => launches.value.filter(l => l.success === true && !l.upcoming).length);
const failedLaunchesCount = computed(() => launches.value.filter(l => l.success === false && !l.upcoming).length);

const loadingLaunches = computed(() => launches.value.length === 0 && storeLoading.value);
const loadingLatest = computed(() => !latestLaunch.value && storeLoading.value);
const loadingNext = computed(() => !nextLaunch.value && storeLoading.value);

onMounted(() => {
  Promise.all([fetchLatestLaunch(), fetchNextLaunch(), fetchLaunches()]);
});
</script>

<style lang="scss" scoped>
.dashboard-card {
  border: 1px solid $primary;
  box-shadow: 0 0 15px rgba($primary, 0.3);
  background: rgba(0, 0, 0, 0.2);
}
</style>
