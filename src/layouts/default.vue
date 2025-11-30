<template>
  <v-app>
    <!-- 📦 側邊欄 -->
    <Sidebar v-model:drawer="drawer" v-model:rail="rail" />

    <!-- 🔝 頂部工具列 -->
    <AppBar @toggle-drawer="toggleDrawer" />

    <!-- 📄 主內容 -->
    <v-main>
      <v-container fluid>
        <div class="d-flex align-center justify-space-between mb-4">
          <h2 class="text-h5 font-weight-medium">{{ pageTitle }}</h2>
          <v-breadcrumbs :items="breadcrumbs"></v-breadcrumbs>
        </div>
        <router-view />
        <AppFooter />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import Sidebar from '@/components/SideBar.vue'
import AppBar from '@/components/AppBar.vue'
import AppFooter from '@/components/AppFooter.vue'
const drawer = ref(true)
const rail = ref(true)
const route = useRoute()
const pageTitle = computed(() => route.meta.title || 'Page')

const breadcrumbs = computed(() => [
  { title: 'Home', href: '/' },
  { title: pageTitle.value, disabled: true },
])


// 三階段切換
const toggleDrawer = () => {
  if (!drawer.value) {
    // 完全關閉 -> 打開(完整版)
    drawer.value = true
    rail.value = false
  } else if (drawer.value && !rail.value) {
    // 全版 -> 縮成 rail 模式
    rail.value = true
  } else {
    // rail 模式 -> 關閉
    drawer.value = false
    rail.value = false
  }
}
</script>