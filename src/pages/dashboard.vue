<template>
  <v-container fluid>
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
          <v-card-title>流量統計</v-card-title>
          <v-card-text>
            <canvas id="trafficChart"></canvas>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card>
          <v-card-title>使用者比例</v-card-title>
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
  { title: '新用戶', value: '1,245', color: 'deep-purple', icon: 'mdi-account-plus' },
  { title: '銷售額', value: '$52,300', color: 'green', icon: 'mdi-cash' },
  { title: '訪問次數', value: '98K', color: 'cyan', icon: 'mdi-eye' },
  { title: '回報問題', value: '15', color: 'red', icon: 'mdi-alert-circle' },
])

onMounted(() => {
  // Line Chart
  new Chart(document.getElementById('trafficChart'), {
    type: 'line',
    data: {
      labels: ['1月', '2月', '3月', '4月', '5月'],
      datasets: [
        {
          label: '訪問數',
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
      labels: ['桌面', '手機', '平板'],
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
