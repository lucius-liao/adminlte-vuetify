<template>
  <v-menu v-model="menu" :close-on-content-click="false" offset-y>
    <template #activator="{ props }">
      <v-btn icon v-bind="props">
        <v-badge color="red" content="15" overlap>
          <v-icon>mdi-bell</v-icon>
        </v-badge>
      </v-btn>
    </template>

    <v-card width="320">
      <v-card-title class="text-h6">15 Notifications</v-card-title>
      <v-divider></v-divider>
      <v-list density="compact">
        <v-list-item title="4 new messages" subtitle="3 mins ago" />
        <v-list-item title="8 friend requests" subtitle="12 hours ago" />
        <v-list-item title="3 new reports" subtitle="2 days ago" />
      </v-list>
      <v-divider></v-divider>
      <v-card-actions>
        <v-btn text color="primary">See All Notifications</v-btn>
      </v-card-actions>
    </v-card>
  </v-menu>
</template>

<script setup>
import { ref } from 'vue'
const menu = ref(false)
</script>
