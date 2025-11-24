<template>
  <Doughnut :data="chartData" :options="chartOptions" />
</template>

<script setup>
import { computed } from 'vue';
import { Doughnut } from 'vue-chartjs';
import { Chart as ChartJS, Title, Tooltip, Legend, ArcElement } from 'chart.js';

ChartJS.register(Title, Tooltip, Legend, ArcElement);

const props = defineProps({
  successful: {
    type: Number,
    required: true,
  },
  failed: {
    type: Number,
    required: true,
  },
});

const chartData = computed(() => ({
  labels: ['Réussis', 'Échoués'],
  datasets: [
    {
      backgroundColor: ['#42b883', '#ff6384'],
      data: [props.successful, props.failed],
    },
  ],
}));

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top',
      labels: {
        color: 'white',
        font: {
          size: 14,
        },
      },
    },
    title: {
      display: true,
      text: 'Statut des lancements passés',
      color: 'white',
      font: {
        size: 18,
      },
    },
  },
};
</script>
