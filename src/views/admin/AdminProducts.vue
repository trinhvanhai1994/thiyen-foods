<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-3xl mx-auto bg-white rounded shadow p-6">
      <h2 class="text-2xl font-bold mb-4">Quản lý sản phẩm</h2>
      <form @submit.prevent="saveProduct" class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <input v-model="form.name" placeholder="Tên sản phẩm" class="border rounded px-3 py-2" required />
        <input v-model.number="form.price" placeholder="Giá bán" type="number" class="border rounded px-3 py-2" required />
        <input v-model.number="form.oldPrice" placeholder="Giá gốc" type="number" class="border rounded px-3 py-2" />
        <input v-model="form.image" placeholder="URL ảnh" class="border rounded px-3 py-2" />
        <input v-model="form.shortDesc" placeholder="Mô tả ngắn" class="border rounded px-3 py-2 md:col-span-2" />
        <button type="submit" class="bg-green-500 text-white font-bold py-2 rounded hover:bg-green-600 md:col-span-2">{{ form.id ? 'Cập nhật' : 'Thêm mới' }}</button>
      </form>
      <table class="w-full border mt-4">
        <thead>
          <tr class="bg-gray-100">
            <th class="p-2 border">Ảnh</th>
            <th class="p-2 border">Tên</th>
            <th class="p-2 border">Giá</th>
            <th class="p-2 border">Giá gốc</th>
            <th class="p-2 border">Mô tả</th>
            <th class="p-2 border">Hành động</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in products" :key="p.id">
            <td class="border p-2"><img :src="p.image" class="w-16 h-16 object-cover rounded" /></td>
            <td class="border p-2">{{ p.name }}</td>
            <td class="border p-2 text-green-600 font-bold">{{ formatPrice(p.price) }}</td>
            <td class="border p-2 text-gray-400 line-through">{{ formatPrice(p.oldPrice) }}</td>
            <td class="border p-2 text-xs">{{ p.shortDesc }}</td>
            <td class="border p-2">
              <button @click="editProduct(p)" class="text-blue-500 mr-2">Sửa</button>
              <button @click="deleteProduct(p.id)" class="text-red-500">Xóa</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'
const products = ref([])
const form = ref({ id: null, name: '', price: '', oldPrice: '', image: '', shortDesc: '' })
function loadProducts() {
  const data = localStorage.getItem('adminProducts')
  if (data) products.value = JSON.parse(data)
  else products.value = [
    { id: 1, name: 'BỘT NGŨ HẮC MÈ ĐEN', price: 299000, oldPrice: 390000, image: '/images/products/details/black/1.png', shortDesc: 'Bột Ngũ Hắc Mè Đen là bữa ăn thay thế tiện lợi...' },
    { id: 2, name: 'COMBO 2 LON BỘT NGŨ HẮC MÈ ĐEN', price: 499000, oldPrice: 780000, image: '/images/products/combo-black.png', shortDesc: 'Combo tiết kiệm cho gia đình...' },
    { id: 3, name: 'BỘT NGŨ SẮC HỒNG ĐẬU', price: 299000, oldPrice: 390000, image: '/images/products/details/pink/1.png', shortDesc: 'Bột Ngũ Sắc Hồng Đậu là bữa ăn thay thế tiện lợi...' },
    { id: 4, name: 'COMBO 2 LON BỘT NGŨ SẮC HỒNG ĐẬU', price: 499000, oldPrice: 780000, image: '/images/products/combo-pink.png', shortDesc: 'Combo tiết kiệm cho gia đình...' }
  ]
}
onMounted(loadProducts)
function saveProduct() {
  if (!form.value.name || !form.value.price) return
  if (form.value.id) {
    // update
    const idx = products.value.findIndex(p => p.id === form.value.id)
    if (idx !== -1) products.value[idx] = { ...form.value }
  } else {
    // add
    form.value.id = Date.now()
    products.value.push({ ...form.value })
  }
  localStorage.setItem('adminProducts', JSON.stringify(products.value))
  form.value = { id: null, name: '', price: '', oldPrice: '', image: '', shortDesc: '' }
}
function editProduct(p) {
  form.value = { ...p }
}
function deleteProduct(id) {
  products.value = products.value.filter(p => p.id !== id)
  localStorage.setItem('adminProducts', JSON.stringify(products.value))
}
function formatPrice(val) {
  if (!val) return ''
  return Number(val).toLocaleString('vi-VN') + '₫'
}
</script> 