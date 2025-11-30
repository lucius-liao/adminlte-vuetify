<template>
  <v-menu>
    <template #activator="{ props }">
      <v-btn icon v-bind="props">
        <v-avatar size="32">
          <img src="https://cdn.vuetifyjs.com/images/john.jpg" alt="User" />
        </v-avatar>
      </v-btn>
    </template>
    <v-list>
      <v-list-item title="Personal Data" prepend-icon="mdi-account-circle" />
      <v-list-item title="Settings" prepend-icon="mdi-cog" />
      <v-divider />
      <v-list-item title="Logout" prepend-icon="mdi-logout" @click="logout" />
    </v-list>
  </v-menu>
</template>
<script setup>
import { useRouter } from 'vue-router'

// 取得 router
const router = useRouter()


const logout = () => {
  localStorage.removeItem('token') 
  router.push('/login')            
}
</script>
