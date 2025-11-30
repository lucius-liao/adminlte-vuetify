<template>
  <v-container class="fill-height" fluid>
    <v-row justify="center" align="center">
      <v-col cols="12" sm="8" md="4">
        <v-card class="pa-6" elevation="8">
          <v-card-title class="text-h5 text-center mb-4">
            Login
          </v-card-title>
          <v-form ref="form">
            <v-text-field
              v-model="email"
              label="Email"
              type="email"
              outlined
              dense
              class="mb-3"
              :rules="emailRules"
            ></v-text-field>

            <v-text-field
              v-model="password"
              label="Password"
              type="password"
              outlined
              dense
              class="mb-3"
            ></v-text-field>

            <v-btn color="primary" block @click="login">
              Login
            </v-btn>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
<script setup >
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const router = useRouter() 
const form = ref(null)
const emailRules = [
  v => !!v || 'Email is required',
  v => /.+@.+\..+/.test(v) || 'Email format is incorrect'
]

const login = async () => {
  const result = await form.value.validate()
  if (!result.valid) {
    console.log('form invalid, stop login')
    return
  }

  console.log('logging in', email.value, password.value)
  localStorage.setItem('token', 'token')
  router.push('/')  
}
</script>