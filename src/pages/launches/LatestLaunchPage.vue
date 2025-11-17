<template>
  <q-page class="q-pa-md flex flex-center">
    <div v-if="loading" class="flex flex-center">
      <q-spinner-dots color="primary" size="40px" />
      <p class="q-ml-sm">Chargement du dernier lancement...</p>
    </div>

    <div v-else-if="error" class="text-center">
      <q-icon name="warning" color="negative" size="3em" />
      <p class="text-negative">
        Une erreur est survenue lors de la récupération des données.
      </p>
      <p>Détail : {{ error.message }}</p>
    </div>

    <q-card v-else-if="latestLaunch" class="latest-launch-card" flat bordered>
      <q-card-section>
        <div class="text-h5 text-center q-mb-md">{{ latestLaunch.name }}</div>
        <div class="text-subtitle2 text-center text-grey">
          {{
            new Date(latestLaunch.date_utc).toLocaleString('fr-FR', {
              dateStyle: 'full',
              timeStyle: 'medium',
            })
          }}
        </div>
      </q-card-section>

      <q-img
        :src="latestLaunch.links.patch.large"
        spinner-color="white"
        style="max-height: 300px"
        fit="contain"
      />

      <q-card-section>
        <p class="text-body1">
          {{ latestLaunch.details || 'Aucun détail disponible.' }}
        </p>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right">
        <q-btn
          v-if="latestLaunch.links.article"
          flat
          color="primary"
          label="Article"
          icon="article"
          :href="latestLaunch.links.article"
          target="_blank"
        />
        <q-btn
          v-if="latestLaunch.links.webcast"
          flat
          color="secondary"
          label="Vidéo"
          icon="videocam"
          :href="latestLaunch.links.webcast"
          target="_blank"
        />
      </q-card-actions>
    </q-card>
  </q-page>
</template>

<script setup>
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useLaunchesStore } from 'src/stores/launches-store';

const launchesStore = useLaunchesStore();

const { latestLaunch, loading, error } = storeToRefs(launchesStore);
const { fetchLatestLaunch } = launchesStore;

onMounted(() => {
  fetchLatestLaunch();
});
</script>

<style lang="scss" scoped>
.latest-launch-card {
  width: 100%;
  max-width: 600px;
  background: rgba(0,0,0,0.3);
  border: 1px solid $primary;
  box-shadow: 0 0 20px rgba($primary, 0.4);
}
</style>