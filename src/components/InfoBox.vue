<template>
  <v-card
    v-if="visible"
    class="custom-card"
    :elevation="elevation"
    :style="{ borderTopColor: color, opacity: disabled ? 0.6 : 1, pointerEvents: disabled ? 'none' : 'auto' }"
  >
    <!-- 標題列 -->
    <v-card-title class="d-flex justify-space-between align-center">
      <span class="text-h6">{{ title }}</span>

      <div class="d-flex align-center" v-if="!disabled">
        <!-- 展開/收合 -->
        <v-btn
          v-if="collapsible"
          icon
          size="small"
          variant="text"
          @click="toggleExpand"
        >
          <v-icon>{{ expanded ? 'mdi-chevron-up' : 'mdi-chevron-down' }}</v-icon>
        </v-btn>

        <!-- 全螢幕/放大 -->
        <v-btn
          v-if="fullscreenable"
          icon
          size="small"
          variant="text"
          @click="toggleFull"
        >
          <v-icon>{{ fullscreen ? 'mdi-fullscreen-exit' : 'mdi-fullscreen' }}</v-icon>
        </v-btn>

        <!-- 關閉/隱藏 -->
        <v-btn
          v-if="closable"
          icon
          size="small"
          variant="text"
          color="red"
          @click="visible = false"
        >
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </div>
    </v-card-title>

    <!-- 可開闔內容 -->
    <v-expand-transition>
      <v-card-text v-show="expanded">
        <slot>
          <p>這裡是預設內容，你也可以傳入自訂內容。</p>
        </slot>
      </v-card-text>
    </v-expand-transition>
  </v-card>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  title: { type: String, default: 'Dashboard Info' },
  color: { type: String, default: '#1976d2' },
  elevation: { type: [String, Number], default: 2 },
  collapsible: { type: Boolean, default: true },   // 展開/收合按鈕
  fullscreenable: { type: Boolean, default: true },// 全螢幕按鈕
  closable: { type: Boolean, default: true },     // 關閉按鈕
  disabled: { type: Boolean, default: false }     // 禁用
})

const expanded = ref(true)
const fullscreen = ref(false)
const visible = ref(true)

const toggleExpand = () => (expanded.value = !expanded.value)
const toggleFull = () => {
  fullscreen.value = !fullscreen.value
  const el = document.documentElement
  if (fullscreen.value) el.requestFullscreen?.()
  else document.exitFullscreen?.()
}
</script>

<style scoped>
.custom-card {
  background-color: #fafafa;
  border-top: 4px solid;
  border-radius: 12px;
  padding: 0;
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}

.custom-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
}
</style>
