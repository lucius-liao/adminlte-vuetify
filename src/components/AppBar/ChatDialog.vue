<template>
  <v-dialog v-model="dialog" max-width="500">

    <v-card>
      <v-card-title class="bg-blue-grey-lighten-4">
        💬 Chat
      </v-card-title>

      <v-card-text class="chat-container">
        <div
          v-for="(msg, i) in messages"
          :key="i"
          :class="['chat-bubble', msg.from === 'me' ? 'me' : 'other']"
        >
          <div class="bubble-text">{{ msg.text }}</div>
          <div class="bubble-time">{{ msg.time }}</div>
        </div>
      </v-card-text>

      <v-divider></v-divider>

      <v-card-actions>
        <v-text-field
          v-model="newMessage"
          placeholder="Input Message..."
          variant="outlined"
          hide-details
          class="flex-grow-1"
          @keyup.enter="sendMessage"
        ></v-text-field>
        <v-btn color="primary" @click="sendMessage">Send</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
<script setup>
import { ref, defineProps, watch } from 'vue'

const props = defineProps({
  dialog: Boolean,
  chatUser: Object, // 可傳進要聊天的對象
})

const emit = defineEmits(['update:dialog'])

const dialog = ref(props.dialog)
const newMessage = ref('')
const messages = ref([
  { from: 'other', text: 'Hi~ How are you?', time: '10:00' },
  { from: 'me', text: 'Hello!', time: '10:01' },
])

watch(() => props.dialog, val => dialog.value = val)
watch(dialog, val => emit('update:dialog', val))

function sendMessage() {
  if (!newMessage.value.trim()) return
  messages.value.push({
    from: 'me',
    text: newMessage.value,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  })
  newMessage.value = ''
  setTimeout(() => {
    const el = document.querySelector('.chat-container')
    el.scrollTop = el.scrollHeight
  }, 100)
}
</script>

<style scoped>
.chat-container {
  max-height: 400px;
  overflow-y: auto;
  padding: 8px;
  background-color: #fafafa;
}

.chat-bubble {
  display: flex;
  flex-direction: column;
  margin: 8px 0;
}

.chat-bubble.me {
  align-items: flex-end;
}

.chat-bubble.other {
  align-items: flex-start;
}

.bubble-text {
  max-width: 70%;
  padding: 8px 12px;
  border-radius: 16px;
  background-color: #1976d2;
  color: white;
  word-break: break-word;
}

.chat-bubble.other .bubble-text {
  background-color: #e0e0e0;
  color: black;
}

.bubble-time {
  font-size: 0.75rem;
  color: #777;
  margin-top: 2px;
}
</style>