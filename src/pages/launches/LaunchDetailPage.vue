<template>
  <q-page class="q-pa-md">
    <div v-if="loading" class="flex flex-center" style="height: 80vh">
      <q-spinner-dots color="primary" size="50px" />
    </div>

    <div v-else-if="error || !launch" class="text-center">
      <q-icon name="warning" color="negative" size="3em" />
      <p class="text-negative">Lancement non trouvé ou erreur de chargement.</p>
      <q-btn to="/launches" label="Retour à la liste" color="primary" />
    </div>

    <div v-else>
      <div class="text-h4 text-center q-mb-sm">{{ launch.name }}</div>
      <div class="text-subtitle1 text-center text-grey q-mb-lg">
        {{ new Date(launch.date_utc).toLocaleString('fr-FR', { dateStyle: 'full', timeStyle: 'medium' }) }}
      </div>

      <div class="row q-col-gutter-lg">
        <div class="col-12 col-md-4">
          <q-img :src="launch.links.patch.large || logo" class="q-mb-md" style="border-radius: 8px;" />
          <p>{{ launch.details || 'Aucun détail fourni pour cette mission.' }}</p>
        </div>

        <div class="col-12 col-md-8">
          <q-card flat bordered class="q-mb-md info-card">
            <q-card-section>
              <div class="text-h6">Fusée : {{ rocket?.name }}</div>
            </q-card-section>
            <q-separator />
            <q-card-section v-if="rocket">
              <p><strong>Type :</strong> {{ rocket.type }}</p>
              <p><strong>Description :</strong> {{ rocket.description }}</p>
            </q-card-section>
            <q-card-section v-else>
              <q-skeleton type="text" width="80%" />
              <q-skeleton type="text" />
            </q-card-section>
          </q-card>

          <q-card v-if="launch.crew?.length > 0" flat bordered class="q-mb-md info-card">
            <q-card-section>
              <div class="text-h6">Équipage</div>
            </q-card-section>
            <q-separator />
            <q-list>
              <q-item v-for="memberId in launch.crew" :key="memberId">
                <q-item-section avatar>
                  <q-avatar>
                    <img :src="getCrewMember(memberId)?.image || 'https://via.placeholder.com/40'">
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label>{{ getCrewMember(memberId)?.name }}</q-item-label>
                  <q-item-label caption>{{ getCrewMember(memberId)?.agency }} - {{ getCrewMember(memberId)?.status }}</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card>

          <q-card v-if="launch.cores?.length > 0" flat bordered class="info-card">
            <q-card-section>
              <div class="text-h6">Core</div>
            </q-card-section>
            <q-separator />
            <q-list separator>
              <q-item v-for="coreInfo in launch.cores" :key="coreInfo.core">
                <q-item-section v-if="getCore(coreInfo.core)">
                  <q-item-label>Numéro de série : {{ getCore(coreInfo.core).serial }}</q-item-label>
                  <q-item-label caption>
                    Vol n°{{ coreInfo.flight }} |
                    Réutilisé : {{ coreInfo.reused ? 'Oui' : 'Non' }} |
                    Atterrissage : {{ coreInfo.landing_success ? 'Succès' : 'Échec' }}
                  </q-item-label>
                </q-item-section>
                <q-item-section v-else>
                  <q-skeleton type="text" width="60%" />
                </q-item-section>
              </q-item>
            </q-list>
          </q-card>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import { useLaunchesStore } from 'src/stores/launches-store';
import { useRocketsStore } from 'src/stores/rockets-store';
import { useCrewStore } from 'src/stores/crew-store';
import { useCoresStore } from 'src/stores/cores-store';
import logo from 'src/assets/img/default.png';

const route = useRoute();
const launchId = route.params.id;

const launchesStore = useLaunchesStore();
const rocketsStore = useRocketsStore();
const crewStore = useCrewStore();
const coresStore = useCoresStore();

import { storeToRefs } from 'pinia';
const { currentLaunch: launch, loading, error } = storeToRefs(launchesStore);

const rocket = computed(() => launch.value?.rocket ? rocketsStore.getRocket(launch.value.rocket) : null);
const { getCrewMember } = crewStore;
const { getCore } = coresStore;

onMounted(async () => {
  await launchesStore.fetchLaunchById(launchId);

  if (launch.value) {
    if (launch.value.rocket) {
      rocketsStore.fetchRocket(launch.value.rocket);
    }
    launch.value.crew?.forEach(memberId => {
      crewStore.fetchCrewMember(memberId);
    });
    launch.value.cores?.forEach(coreInfo => {
      if (coreInfo.core) coresStore.fetchCore(coreInfo.core);
    });
  }
});

onUnmounted(() => {
  launchesStore.clearCurrentLaunch();
});
</script>

<style lang="scss" scoped>
.info-card {
  background: rgba(255, 255, 255, 0.05);
}
</style>
