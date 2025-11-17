<template> 
  <q-page class="q-pa-md">
    <h4 class="text-h4 text-center q-mb-md">Lancements à venir</h4>

    <div v-if="loading" class="flex flex-center">
      <q-spinner-dots color="primary" size="40px" />
      <p class="q-ml-sm">Chargement des données...</p>
    </div>

    <div v-else-if="error" class="text-center">
      <q-icon name="warning" color="negative" size="3em" />
      <p class="text-negative">
        Une erreur est survenue lors de la récupération des données.
      </p>
      <p>Détail : {{ error.message }}</p>
    </div>

    <div v-else class="q-gutter-md row justify-center">
      <q-card
        v-for="launch in upcomingLaunches"
        :key="launch.id"
        class="launch-card"
        flat
        bordered
        @click="goToDetails(launch.id)"
      >
        <q-img
          :src="launch.links.patch.small || logo"
          spinner-color="white"
          style="height: 140px"
        >
          <div class="absolute-bottom text-subtitle2 text-center">
            {{ launch.name }}
          </div>
        </q-img>

        <q-card-section>
          <p>
            <strong>Date :</strong>
            {{ new Date(launch.date_utc).toLocaleDateString('fr-FR') }}
          </p>
          <p class="text-caption ellipsis-3-lines">
            {{ launch.details || 'Aucun détail disponible pour le moment.' }}
          </p>
        </q-card-section>

        <q-separator />

        <q-card-actions align="right">
          <q-btn
            v-if="launch.links.article"
            flat
            color="primary"
            label="Article"
            :href="launch.links.article"
            @click.stop
            target="_blank"
          />
          <q-btn
            v-if="launch.links.webcast"
            flat
            color="secondary"
            label="Vidéo"
            :href="launch.links.webcast"
            @click.stop
            target="_blank"
          />
        </q-card-actions>
      </q-card>
    </div>
  </q-page>
</template>

<script setup>
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';
import { useLaunchesStore } from 'src/stores/launches-store';
import logo from 'src/assets/img/default.png';

const launchesStore = useLaunchesStore();
const router = useRouter();

const { upcomingLaunches, loading, error } = storeToRefs(launchesStore);

const { fetchUpcomingLaunches } = launchesStore;

const goToDetails = (id) => {
  router.push(`/launches/${id}`);
};

onMounted(() => {
  fetchUpcomingLaunches();
});
</script>

<style lang="scss" scoped>
.launch-card {
  width: 100%;
  max-width: 300px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-color: $primary;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.ellipsis-3-lines {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  min-height: 60px;
}

.launch-card:hover {
  transform: scale(1.03);
  box-shadow: 0 0 15px rgba($primary, 0.6);
}
</style>