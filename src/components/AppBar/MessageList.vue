<template>
  <v-menu  v-model="menu" :close-on-content-click="false" offset-y>
    <template #activator="{ props }">
      <v-btn icon v-bind="props">
        <v-badge color="red" :content="messages.length" overlap>
          <v-icon>mdi-chat</v-icon>
        </v-badge>
      </v-btn>
    </template>
    <v-card max-width="400" elevation="6">
      <v-list>
        <v-list-item
          v-for="(msg, i) in messages"
          :key="i"
          @click="onSelect(msg)"
        >
          <template #prepend>
            <v-avatar size="40">
              <v-img :src="msg.avatar" alt="avatar" />
            </v-avatar>
          </template>

          <v-list-item-title>{{ msg.name }}</v-list-item-title>
          <v-list-item-subtitle>{{ msg.preview }}</v-list-item-subtitle>

          <template #append>
            <div class="text-right">
              <div class="text-caption text-grey">{{ msg.timeAgo }}</div>
              <v-icon
                size="18"
                :color="msg.starred ? 'amber' : 'grey'"
                class="mt-1"
                @click.stop="toggleStar(msg)"
              >
                {{ msg.starred ? 'mdi-star' : 'mdi-star-outline' }}
              </v-icon>
            </div>
          </template>
        </v-list-item>
      </v-list>
    </v-card>
  </v-menu>
</template>

<script setup>
import { ref } from 'vue'

const menu = ref(false)

const props = defineProps({
  messages: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['select', 'star'])

function onSelect(msg) {
  emit('select', msg)
}

function toggleStar(msg) {
  emit('star', msg)
}
</script>

<style scoped>
.text-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}
</style>