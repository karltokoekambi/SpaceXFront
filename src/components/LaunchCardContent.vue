<template>
  <div>
    <q-card-section>
      <div class="text-h5 text-center q-mb-md">{{ launch.name }}</div>
      <div class="text-subtitle2 text-center text-grey">
        {{
          new Date(launch.date_utc).toLocaleString('fr-FR', {
            dateStyle: 'full',
            timeStyle: 'medium',
          })
        }}
      </div>
    </q-card-section>

    <q-img
      :src="launch.links.patch.large || logo"
      spinner-color="white"
      style="max-height: 250px"
      fit="contain"
      class="q-my-md"
    />

    <q-card-section>
      <p class="text-body1">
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
        icon="article"
        :href="launch.links.article"
        target="_blank"
      />
      <q-btn
        v-if="launch.links.webcast"
        flat
        color="secondary"
        label="Vidéo"
        icon="videocam"
        :href="launch.links.webcast"
        target="_blank"
      />
    </q-card-actions>
  </div>
</template>

<script setup>
import logo from 'src/assets/img/default.png';

defineProps({
  launch: {
    type: Object,
    required: true,
  },
});
</script>