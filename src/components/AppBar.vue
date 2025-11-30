<template>
  <v-app-bar app color="blue-grey-darken-3" dark>
    <!-- 左側與中間內容 -->
    <template v-if="!searchActive">
      <v-app-bar-nav-icon @click="$emit('toggle-drawer')" />
      <v-btn to="/" variant="text" class="text-white">Home</v-btn>
      <v-btn to="/Contact" variant="text" class="text-white">Contact</v-btn>
      <v-spacer />
    </template>

    <!-- 搜尋按鈕永遠存在（控制狀態） -->
    <SearchButton />

    <!-- 搜尋以外的右側按鈕 -->
    <template v-if="!searchActive">
      <ChatButton />
      <NotificationButton />
      <FullscreenButton />
      <UserMenu />
    </template>
  </v-app-bar>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import ChatButton from '@/components/appbar/ChatButton.vue'
import MessageOverViewButton from '@/components/appbar/MessageOverViewButton.vue'
import SearchButton from '@/components/appbar/SearchButton.vue'
import MessageButton from '@/components/appbar/MessageButton.vue'
import NotificationButton from '@/components/appbar/NotificationButton.vue'
import FullscreenButton from '@/components/appbar/FullscreenButton.vue'
import UserMenu from '@/components/appbar/UserMenu.vue'

const searchActive = ref(false)

const handleSearchToggle = (e) => {
  searchActive.value = e.detail
}

onMounted(() => {
  window.addEventListener('searchbar-focus', handleSearchToggle)
})

onBeforeUnmount(() => {
  window.removeEventListener('searchbar-focus', handleSearchToggle)
})
</script>
<style scoped>
/* 🔹 搜尋時整個 AppBar 淡化背景 */
.search-active {
  transition: background-color 0.3s ease, backdrop-filter 0.3s ease;
  background-color: rgba(10, 10, 10, 0.6) !important;
  backdrop-filter: blur(6px);
}
</style>