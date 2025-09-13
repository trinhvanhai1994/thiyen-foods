<template>
  <div class="min-h-screen bg-yellow-50 py-4 md:py-8">
    <div class="max-w-4xl mx-auto px-2 md:px-4">
      <div class="bg-white rounded-xl shadow-lg p-6 mb-6">
        <h1 class="text-2xl font-bold text-gray-800 mb-6">Tra cứu đơn hàng</h1>
        
        <!-- Search form -->
        <div class="mb-6">
          <div class="flex flex-col md:flex-row gap-4">
            <div class="flex-1">
              <label class="block text-sm font-medium text-gray-700 mb-2">Số điện thoại</label>
              <input 
                v-model="phoneNumber" 
                type="tel" 
                placeholder="Nhập số điện thoại đã đặt hàng"
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div class="flex items-end">
              <button 
                @click="searchOrders" 
                :disabled="!phoneNumber || loading"
                class="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold px-6 py-2 rounded-lg transition"
              >
                {{ loading ? 'Đang tìm...' : 'Tìm kiếm' }}
              </button>
            </div>
          </div>
        </div>

        <!-- Loading state -->
        <div v-if="loading" class="text-center py-12">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p class="mt-4 text-gray-600">Đang tìm kiếm đơn hàng...</p>
        </div>

        <!-- Error state -->
        <div v-else-if="error" class="bg-red-50 border border-red-200 rounded-lg p-4">
          <div class="flex">
            <svg class="w-5 h-5 text-red-400 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path>
            </svg>
            <div class="ml-3">
              <h3 class="text-sm font-medium text-red-800">Không tìm thấy đơn hàng</h3>
              <p class="text-sm text-red-700 mt-1">{{ error }}</p>
            </div>
          </div>
        </div>

        <!-- Orders list -->
        <div v-else-if="orders.length > 0" class="space-y-4">
          <h2 class="text-lg font-semibold text-gray-800 mb-4">Đơn hàng của bạn</h2>
          
          <div v-for="order in orders" :key="order.id" class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div class="flex-1">
                <div class="flex items-center gap-3 mb-2">
                  <h3 class="font-semibold text-gray-800">Đơn hàng #{{ order.id }}</h3>
                  <span :class="getStatusClass(order.status)" class="px-2 py-1 rounded-full text-xs font-medium">
                    {{ getStatusText(order.status) }}
                  </span>
                </div>
                
                <div class="text-sm text-gray-600 space-y-1">
                  <p>Ngày đặt: {{ formatDate(order.createdAt) }}</p>
                  <p>Tổng tiền: {{ formatPrice(order.total) }}</p>
                  <p v-if="order.items && order.items.length > 0">
                    Sản phẩm: {{ order.items.map(item => `${item.name} (x${item.quantity})`).join(', ') }}
                  </p>
                </div>
              </div>
              
              <div class="flex gap-2">
                <button 
                  @click="viewOrderDetail(order.id)"
                  class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                >
                  Xem chi tiết
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- No orders found -->
        <div v-else-if="searched" class="text-center py-12">
          <svg class="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
          </svg>
          <h2 class="text-xl font-bold text-gray-800 mb-2">Không tìm thấy đơn hàng</h2>
          <p class="text-gray-600">Không có đơn hàng nào được tìm thấy với số điện thoại này.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { orderAPI } from '../utils/api'

const router = useRouter()
const phoneNumber = ref('')
const orders = ref([])
const loading = ref(false)
const error = ref(null)
const searched = ref(false)

// Search orders by phone number
async function searchOrders() {
  if (!phoneNumber.value.trim()) {
    alert('Vui lòng nhập số điện thoại')
    return
  }

  loading.value = true
  error.value = null
  searched.value = false

  try {
    const response = await orderAPI.getOrdersByCustomer(phoneNumber.value.trim())
    console.log('Customer Orders API Response:', response) // Debug log
    
    // Handle different response formats
    if (response && response.success && response.orders) {
      // Format: {success: true, orders: [...]}
      orders.value = response.orders || []
      searched.value = true
    } else if (Array.isArray(response)) {
      // Format: [...] (direct array)
      orders.value = response
      searched.value = true
    } else if (response && response.data && Array.isArray(response.data)) {
      // Format: {data: [...]}
      orders.value = response.data
      searched.value = true
    } else if (response && response.orders && Array.isArray(response.orders)) {
      // Format: {orders: [...]}
      orders.value = response.orders
      searched.value = true
    } else {
      console.error('Unexpected customer orders response format:', response)
      error.value = 'Không thể tìm kiếm đơn hàng'
      orders.value = []
    }
  } catch (err) {
    console.error('Error searching orders:', err)
    error.value = err.message || 'Có lỗi xảy ra khi tìm kiếm'
    orders.value = []
  } finally {
    loading.value = false
  }
}

// View order detail
function viewOrderDetail(orderId) {
  router.push(`/order-success/${orderId}`)
}

// Format date
function formatDate(dateString) {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('vi-VN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// Format price
function formatPrice(price) {
  if (!price) return '0₫'
  return price.toLocaleString('vi-VN') + '₫'
}

// Get status text
function getStatusText(status) {
  const statusMap = {
    'PENDING': 'Chờ xác nhận',
    'confirmed': 'Đã xác nhận',
    'shipping': 'Đang giao',
    'delivered': 'Đã giao',
    'cancelled': 'Đã hủy',
    '': 'Chờ xác nhận'
  }
  return statusMap[status] || 'Chờ xác nhận'
}

// Get status class
function getStatusClass(status) {
  const classMap = {
    'PENDING': 'bg-yellow-100 text-yellow-800',
    'confirmed': 'bg-blue-100 text-blue-800',
    'shipping': 'bg-orange-100 text-orange-800',
    'delivered': 'bg-green-100 text-green-800',
    'cancelled': 'bg-red-100 text-red-800',
    '': 'bg-yellow-100 text-yellow-800'
  }
  return classMap[status] || 'bg-yellow-100 text-yellow-800'
}
</script> 