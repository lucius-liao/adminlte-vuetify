<template>
  <v-container fluid>
    <v-row dense>
      <v-col
        v-for="(card, i) in cards"
        :key="i"
        cols="12"
        md="6"
      >
        <v-card class="custom-card" elevation="2">
          <!-- Title 區 -->
          <div
            class="card-title"
            :style="{ backgroundColor: card.titleBg }"
          >
            <span class="text-white font-weight-medium">{{ card.title }}</span>
          </div>

          <!-- Card 內容 -->
          <v-card-text>
            {{ card.content }}
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
const cards = [
  {
    title: 'Sales Report',
    titleBg: '#1976d2',
    content: 'Summary of sales performance for Q3.'
  },
  {
    title: 'User Activity',
    titleBg: '#009688',
    content: 'Statistics and metrics of user interactions.'
  },
  {
    title: 'Server Status',
    titleBg: '#8e24aa',
    content: 'Monitoring and uptime details for all servers.'
  },
  {
    title: 'Notifications',
    titleBg: '#f57c00',
    content: 'Latest system notifications and alerts.'
  }
]
</script>

<style scoped>
.custom-card {
  border-radius: 16px; /* 卡片圓角 */
  overflow: hidden; /* 確保圓角生效 */
}

/* Title 區塊樣式 */
.card-title {
  padding: 12px 16px;
  color: white;
  font-size: 16px;
}
</style>
