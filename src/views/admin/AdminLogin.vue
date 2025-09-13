<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="bg-white p-8 rounded shadow-md w-full max-w-xs">
      <h2 class="text-2xl font-bold mb-6 text-center">Admin Login</h2>
      <form @submit.prevent="login">
        <div class="mb-4">
          <label class="block mb-1 font-semibold">Username</label>
          <input v-model="username" class="w-full border rounded px-3 py-2" />
        </div>
        <div class="mb-4">
          <label class="block mb-1 font-semibold">Password</label>
          <input v-model="password" type="password" class="w-full border rounded px-3 py-2" />
        </div>
        <div v-if="error" class="text-red-500 text-sm mb-2">{{ error }}</div>
        <button type="submit" class="w-full bg-green-600 text-white font-bold py-2 rounded hover:bg-green-700 transition">Đăng nhập</button>
      </form>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const username = ref('')
const password = ref('')
const error = ref('')
const router = useRouter()
function login() {
  if (username.value === 'admin' && password.value === 'thiyen1') {
    localStorage.setItem('adminLoggedIn', 'true')
    router.push('/admin')
  } else {
    error.value = 'Sai tài khoản hoặc mật khẩu!'
  }
}
</script> 