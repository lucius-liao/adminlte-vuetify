<template>
  <v-btn icon @click="toggleFullScreen">
    <v-icon>mdi-fullscreen</v-icon>
  </v-btn>
</template>

<script setup>
const toggleFullScreen = () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen()
  } else {
    document.exitFullscreen()
  }
}
</script>
