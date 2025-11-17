<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar class="bg-black text-primary">
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="toggleLeftDrawer"
        />

        <q-toolbar-title>SpaceX Explorer</q-toolbar-title>

      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label header> Navigation </q-item-label>

        <q-item clickable to="/" exact>
          <q-item-section avatar>
            <q-icon name="home" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Accueil</q-item-label>
          </q-item-section>
        </q-item>

        <q-expansion-item
          expand-separator
          icon="rocket_launch"
          label="Lancements"
          default-opened
        >
          <q-item clickable to="/launches" class="q-pl-lg">
            <q-item-section avatar>
              <q-icon name="view_list" />
            </q-item-section>
            <q-item-section>
              <q-item-label>Tous les lancements</q-item-label>
            </q-item-section>
          </q-item>

          <q-item clickable to="/launches/latest" class="q-pl-lg">
            <q-item-section avatar>
              <q-icon name="new_releases" />
            </q-item-section>
            <q-item-section>
              <q-item-label>Dernier lancement</q-item-label>
            </q-item-section>
          </q-item>
        </q-expansion-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue';

const leftDrawerOpen = ref(false);

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value;
}
</script>
