<template>
  <v-container fluid class="pa-0">
    <v-row>
      <v-col cols="12" md="3" v-for="(card, i) in cards" :key="i">
        <v-card :color="card.color" dark>
          <v-card-title class="text-h6 d-flex align-center justify-space-between">
            <div>{{ card.title }}</div>
            <v-icon size="30">{{ card.icon }}</v-icon>
          </v-card-title>
          <v-card-subtitle class="text-h5 font-weight-bold">
            {{ card.value }}
          </v-card-subtitle>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="8">
        <v-card>
          <v-card-title>Traffic Statistic</v-card-title>
          <v-card-text>
            <canvas id="trafficChart"></canvas>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card>
          <v-card-title>User Rate</v-card-title>
          <v-card-text>
            <canvas id="pieChart"></canvas>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import Chart from 'chart.js/auto'

const cards = ref([
  { title: 'New Users', value: '1,245', color: 'deep-purple', icon: 'mdi-account-plus' },
  { title: 'Sales', value: '$52,300', color: 'green', icon: 'mdi-cash' },
  { title: 'Visit Time', value: '98K', color: 'cyan', icon: 'mdi-eye' },
  { title: 'Report Question', value: '15', color: 'red', icon: 'mdi-alert-circle' },
])

onMounted(() => {
  // Line Chart
  new Chart(document.getElementById('trafficChart'), {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
      datasets: [
        {
          label: 'Visitor Number',
          data: [300, 500, 400, 700, 800],
          borderColor: '#42A5F5',
          fill: false,
        },
      ],
    },
  })

  // Pie Chart
  new Chart(document.getElementById('pieChart'), {
    type: 'doughnut',
    data: {
      labels: ['PC', 'Cellphone', 'PAD'],
      datasets: [
        {
          data: [60, 30, 10],
          backgroundColor: ['#42A5F5', '#66BB6A', '#FFA726'],
        },
      ],
    },
  })
})
</script>
