<template>
  <div class="min-h-screen flex bg-gray-50">
    <!-- Sidebar -->
    <aside class="w-56 bg-white shadow h-screen flex flex-col py-6 px-4">
      <div class="text-2xl font-bold mb-8 text-green-600 text-center">Admin</div>
      <router-link to="/admin" class="mb-2 px-3 py-2 rounded hover:bg-green-50 font-semibold" active-class="bg-green-100 text-green-700">Dashboard</router-link>
      <router-link to="/admin/products" class="mb-2 px-3 py-2 rounded hover:bg-green-50 font-semibold" active-class="bg-green-100 text-green-700">Quản lý sản phẩm</router-link>
      <router-link to="/admin/orders" class="mb-2 px-3 py-2 rounded hover:bg-green-50 font-semibold" active-class="bg-green-100 text-green-700">Quản lý đơn hàng</router-link>
      <button @click="logout" class="mt-auto px-3 py-2 rounded bg-red-100 text-red-600 font-bold hover:bg-red-200">Đăng xuất</button>
    </aside>
    <!-- Main content -->
    <main class="flex-1 p-8">
      <router-view />
    </main>
  </div>
</template>
<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function logout() {
  localStorage.removeItem('adminLoggedIn')
  router.push('/admin/login')
}
</script> 