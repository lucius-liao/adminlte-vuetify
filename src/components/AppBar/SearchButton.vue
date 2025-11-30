<template>
  <div class="d-flex align-center w-100 justify-end position-relative">
    <!-- 放大鏡按鈕 -->
    <v-btn icon @click="toggleSearch">
      <v-icon>{{ showSearch ? 'mdi-close' : 'mdi-magnify' }}</v-icon>
    </v-btn>

    <!-- 展開後的搜尋欄 -->
    <v-expand-x-transition>
      <div
        v-if="showSearch"
        class="search-overlay d-flex align-center w-100"
      >
        <v-text-field
          v-model="search"
          placeholder="Search..."
          variant="outlined"
          hide-details
          density="comfortable"
          class="flex-grow-1"
          autofocus
          @keyup.esc="closeSearch"
        />
      </div>
    </v-expand-x-transition>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const search = ref('')
const showSearch = ref(false)

const toggleSearch = () => {
  showSearch.value = !showSearch.value
}

const closeSearch = () => {
  showSearch.value = false
}

// 通知 AppBar 狀態
watch(showSearch, (val) => {
  window.dispatchEvent(new CustomEvent('searchbar-focus', { detail: val }))
})
</script>

<style scoped>
.search-overlay {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  padding: 0 16px;
  background: rgba(30, 30, 30, 0.95);
  backdrop-filter: blur(6px);
  z-index: 10;
}
</style>
