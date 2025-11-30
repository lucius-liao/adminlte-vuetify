<template>
  <div>
    <MessageList
      :messages="messages"
      @select="openChat"
      @star="toggleStar"
    />

    <ChatDialog
      v-model:dialog="showChat"
      :chat-user="selectedUser"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import MessageList from '@/components/appbar/MessageList.vue'
import ChatDialog from '@/components/appbar/ChatDialog.vue'

const showChat = ref(false)
const selectedUser = ref(null)

const messages = ref([
  {
    name: 'Alice Wang',
    preview: 'Hi~ Are you available tomorrow?',
    timeAgo: '2 hours ago',
    avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
    starred: true,
  },
  {
    name: 'Bob Chen',
    preview: 'I had sent the docu!',
    timeAgo: 'yesterday',
    avatar: 'https://randomuser.me/api/portraits/men/2.jpg',
    starred: false,
  },
  {
    name: 'Cindy Lee',
    preview: 'Thanks for your help 🙏',
    timeAgo: '3 days ago',
    avatar: 'https://randomuser.me/api/portraits/women/3.jpg',
    starred: false,
  },
])

function openChat(msg) {
  selectedUser.value = msg
  showChat.value = true
}

function toggleStar(msg) {
  msg.starred = !msg.starred
}
</script>
