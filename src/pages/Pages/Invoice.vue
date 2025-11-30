<template>
  <v-container class="py-6">
    <!-- 🔵 標題區 -->
    <v-card class="mb-6" color="blue-darken-3" rounded="xl" elevation="4">
      <v-card-text class="d-flex justify-space-between align-center text-white">
        <div>
          <h2 class="text-h5 font-weight-bold mb-1">INVOICE</h2>
          <div class="text-body-2">#INV-2025-001</div>
        </div>
        <div>
          <v-btn icon="mdi-printer" variant="tonal" color="white" @click="printInvoice"></v-btn>
          <v-btn icon="mdi-download" variant="tonal" color="white" class="ms-2" @click="downloadPDF"></v-btn>
        </div>
      </v-card-text>
    </v-card>

    <!-- 🧍 客戶資訊 + 發票資訊 -->
    <v-row>
      <v-col cols="12" md="6">
        <v-card variant="outlined" rounded="lg" class="pa-4">
          <h3 class="text-h6 mb-2">Bill To</h3>
          <p class="mb-1">{{ invoice.customer.name }}</p>
          <p class="mb-1">{{ invoice.customer.address }}</p>
          <p>{{ invoice.customer.email }}</p>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card variant="outlined" rounded="lg" class="pa-4">
          <h3 class="text-h6 mb-2">Invoice Details</h3>
          <p class="mb-1">Date: {{ invoice.date }}</p>
          <p class="mb-1">Due Date: {{ invoice.dueDate }}</p>
          <p>Status: <strong>{{ invoice.status }}</strong></p>
        </v-card>
      </v-col>
    </v-row>

    <!-- 📋 明細表 -->
    <v-card class="mt-6" variant="outlined" rounded="lg">
      <v-table density="comfortable">
        <thead>
          <tr>
            <th class="text-left">#</th>
            <th class="text-left">Description</th>
            <th class="text-right">Qty</th>
            <th class="text-right">Unit Price</th>
            <th class="text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, i) in invoice.items" :key="i">
            <td>{{ i + 1 }}</td>
            <td>{{ item.desc }}</td>
            <td class="text-right">{{ item.qty }}</td>
            <td class="text-right">{{ currency(item.price) }}</td>
            <td class="text-right">{{ currency(item.qty * item.price) }}</td>
          </tr>
        </tbody>
      </v-table>

      <!-- 💵 總計 -->
      <v-divider></v-divider>
      <v-card-text class="text-right">
        <div>Subtotal: {{ currency(subtotal) }}</div>
        <div>Tax (5%): {{ currency(tax) }}</div>
        <div class="text-h6 font-weight-bold mt-2">Total: {{ currency(total) }}</div>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup>
import { computed, ref } from 'vue'

const invoice = ref({
  number: 'INV-2025-001',
  date: '2025-10-21',
  dueDate: '2025-11-21',
  status: 'Unpaid',
  customer: {
    name: 'John Doe',
    address: '1234 Maple Street, Taipei City, Taiwan',
    email: 'john@example.com'
  },
  items: [
    { desc: 'Website design', qty: 1, price: 12000 },
    { desc: 'Hosting (12 months)', qty: 1, price: 3000 },
    { desc: 'Domain (1 year)', qty: 1, price: 800 }
  ]
})

const subtotal = computed(() =>
  invoice.value.items.reduce((sum, item) => sum + item.qty * item.price, 0)
)
const tax = computed(() => subtotal.value * 0.05)
const total = computed(() => subtotal.value + tax.value)

const currency = (val) => `NT$ ${val.toLocaleString()}`

const printInvoice = () => window.print()
const downloadPDF = () => alert('PDF download feature coming soon!')
</script>

<style scoped>
th {
  background-color: #eceff1;
}
</style>
