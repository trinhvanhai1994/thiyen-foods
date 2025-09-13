<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-5xl mx-auto bg-white rounded shadow p-6">
      <h2 class="text-2xl font-bold mb-4">Quản lý đơn hàng</h2>
      <div class="mb-4 flex gap-2">
        <input v-model="search" placeholder="Tìm kiếm tên, SĐT..." class="border rounded px-3 py-2 flex-1" />
      </div>
      <table class="w-full border mt-4">
        <thead>
          <tr class="bg-gray-100">
            <th class="p-2 border">Mã ĐH</th>
            <th class="p-2 border">Khách hàng</th>
            <th class="p-2 border">SĐT</th>
            <th class="p-2 border">Tổng tiền</th>
            <th class="p-2 border">Trạng thái</th>
            <th class="p-2 border">Hành động</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in filteredOrders" :key="order.id">
            <td class="border p-2">{{ order.id }}</td>
            <td class="border p-2">{{ getCustomerName(order) }}</td>
            <td class="border p-2">{{ getCustomerPhone(order) }}</td>
            <td class="border p-2 text-green-600 font-bold">{{ formatPrice(order.total) }}</td>
            <td class="border p-2">
              <select v-model="order.status" @change="updateStatus(order)" class="border rounded px-2 py-1">
                <option value="pending">Chờ xử lý</option>
                <option value="processing">Đang giao</option>
                <option value="done">Hoàn thành</option>
              </select>
            </td>
            <td class="border p-2">
              <button @click="showDetail(order)" class="text-blue-500">Chi tiết</button>
            </td>
          </tr>
        </tbody>
      </table>
      <div v-if="detailOrder" class="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
        <div class="bg-white rounded shadow-lg p-6 w-full max-w-lg relative">
          <button @click="detailOrder=null" class="absolute top-2 right-2 text-gray-400 hover:text-gray-600">✕</button>
          <h3 class="text-xl font-bold mb-4">Chi tiết đơn hàng</h3>
          <div class="mb-2"><b>Mã ĐH:</b> {{ detailOrder.id }}</div>
          <div class="mb-2"><b>Khách:</b> {{ getCustomerName(detailOrder) }}</div>
          <div class="mb-2"><b>SĐT:</b> {{ getCustomerPhone(detailOrder) }}</div>
          <div class="mb-2"><b>Địa chỉ:</b> {{ getCustomerAddress(detailOrder) }}</div>
          <div class="mb-2"><b>Ghi chú:</b> {{ getCustomerNotes(detailOrder) }}</div>
          <div class="mb-2"><b>Trạng thái:</b> {{ detailOrder.status }}</div>
          <div class="mb-2"><b>Tổng tiền:</b> <span class="text-green-600 font-bold">{{ formatPrice(detailOrder.total) }}</span></div>
          <div class="mb-2"><b>Sản phẩm:</b>
            <ul class="list-disc ml-6">
              <li v-for="item in detailOrder.items" :key="item.id">
                {{ item.name }} x {{ item.quantity }} ({{ formatPrice(item.price) }})
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, computed, onMounted } from 'vue'
const orders = ref([])
const search = ref('')
const detailOrder = ref(null)

function loadOrders() {
  const data = localStorage.getItem('adminOrders')
  if (data) orders.value = JSON.parse(data)
}

onMounted(loadOrders)

const filteredOrders = computed(() => {
  if (!search.value) return orders.value
  return orders.value.filter(o =>
    (getCustomerName(o) || '').toLowerCase().includes(search.value.toLowerCase()) ||
    (getCustomerPhone(o) || '').includes(search.value)
  )
})

function getCustomerName(order) {
  return order.customerInfo && order.customerInfo.name ? order.customerInfo.name : ''
}

function getCustomerPhone(order) {
  return order.customerInfo && order.customerInfo.phone ? order.customerInfo.phone : ''
}

function getCustomerAddress(order) {
  return order.customerInfo && order.customerInfo.address ? order.customerInfo.address : ''
}

function getCustomerNotes(order) {
  return order.customerInfo && order.customerInfo.notes ? order.customerInfo.notes : ''
}

function updateStatus(order) {
  localStorage.setItem('adminOrders', JSON.stringify(orders.value))
}

function showDetail(order) {
  detailOrder.value = order
}

function formatPrice(val) {
  if (!val) return ''
  return Number(val).toLocaleString('vi-VN') + '₫'
}
</script> 