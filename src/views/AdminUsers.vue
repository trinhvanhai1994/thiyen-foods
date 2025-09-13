<template>
  <AdminLayout>
    <div>
      <h2 class="text-2xl font-bold text-green-700 text-center mb-8">Khách Hàng</h2>
      
      <!-- Loading State -->
      <div v-if="loading" class="flex justify-center items-center py-8">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
        <span class="ml-2 text-gray-600">Đang tải dữ liệu...</span>
      </div>
      
      <!-- Error State -->
      <div v-else-if="error" class="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
        <div class="flex items-center">
          <svg class="w-5 h-5 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span class="text-red-700">{{ error }}</span>
        </div>
      </div>
      
      <!-- Users Table -->
      <div v-else class="bg-white rounded-xl shadow p-6 mb-6">
        <div class="mb-4 flex justify-between items-center">
          <h3 class="text-lg font-semibold text-gray-800">Danh sách khách hàng ({{ users.length }})</h3>
          <button 
            @click="loadUsers" 
            class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
            </svg>
            Làm mới
          </button>
        </div>
        
        <div class="overflow-x-auto">
          <table class="min-w-full text-sm border rounded-xl">
            <thead class="bg-green-50">
              <tr>
                <th class="px-3 py-2 text-left font-bold">Tên khách hàng</th>
                <th class="px-3 py-2 text-left font-bold">Số điện thoại</th>
                <th class="px-3 py-2 text-left font-bold">Địa chỉ</th>
                <th class="px-3 py-2 text-left font-bold">Số đơn hàng</th>
                <th class="px-3 py-2 text-left font-bold">Tổng giá trị</th>
                <th class="px-3 py-2 text-left font-bold">Đơn hàng gần nhất</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="user in users" :key="user.phone" class="border-b hover:bg-green-50 transition-colors duration-200">
                <td class="px-3 py-2 font-semibold">{{ user.name }}</td>
                <td class="px-3 py-2">{{ user.phone }}</td>
                <td class="px-3 py-2 max-w-xs truncate" :title="user.address">{{ user.address }}</td>
                <td class="px-3 py-2 text-center">
                  <span class="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                    {{ user.orders }}
                  </span>
                </td>
                <td class="px-3 py-2 font-semibold text-green-600">
                  {{ formatCurrency(user.totalValue) }}
                </td>
                <td class="px-3 py-2 text-gray-600">
                  {{ formatDate(user.lastOrderDate) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <!-- Empty State -->
        <div v-if="users.length === 0" class="text-center py-8 text-gray-500">
          <svg class="w-12 h-12 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
          </svg>
          <p>Chưa có dữ liệu khách hàng</p>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AdminLayout from './AdminLayout.vue'
import { orderAPI } from '../utils/api.js'

// Reactive data
const users = ref([])
const loading = ref(false)
const error = ref('')

// Load users from orders API
const loadUsers = async () => {
  loading.value = true
  error.value = ''
  
  try {
    console.log('Loading users from orders API...')
    const response = await orderAPI.getOrders()
    
    if (response.success && response.orders) {
      // Process orders to extract unique customers
      // Ưu tiên lấy thông tin từ customerInfo object, fallback về các field khác
      const customerMap = new Map()
      
      response.orders.forEach(order => {
        // Debug logging để kiểm tra cấu trúc dữ liệu
        console.log('Processing order:', order.id, 'customerInfo:', order.customerInfo)
        
        // Ưu tiên customerInfo, fallback về các field khác
        const phone = order.customerInfo?.phone || order.customerPhone || order.phone || 'N/A'
        const name = order.customerInfo?.name || order.customerName || order.name || 'N/A'
        const address = order.customerInfo?.address || order.address || 'N/A'
        
        // Debug logging để kiểm tra dữ liệu được extract
        console.log(`Order ${order.id}: phone=${phone}, name=${name}, address=${address}`)
        
        if (customerMap.has(phone)) {
          // Update existing customer
          const existingCustomer = customerMap.get(phone)
          existingCustomer.orders += 1
          existingCustomer.totalValue += order.total || 0
          
          // Update customer info if new order has more complete data
          if (name !== 'N/A' && existingCustomer.name === 'N/A') {
            existingCustomer.name = name
          }
          if (address !== 'N/A' && existingCustomer.address === 'N/A') {
            existingCustomer.address = address
          }
          
          // Update last order date if this order is more recent
          const orderDate = new Date(order.createdAt || order.created_at || Date.now())
          const lastOrderDate = new Date(existingCustomer.lastOrderDate)
          if (orderDate > lastOrderDate) {
            existingCustomer.lastOrderDate = order.createdAt || order.created_at
            // Update address and name from most recent order if available
            if (address !== 'N/A') {
              existingCustomer.address = address
            }
            if (name !== 'N/A') {
              existingCustomer.name = name
            }
          }
        } else {
          // Create new customer
          customerMap.set(phone, {
            name: name,
            phone: phone,
            address: address,
            orders: 1,
            totalValue: order.total || 0,
            lastOrderDate: order.createdAt || order.created_at || new Date().toISOString()
          })
        }
      })
      
      // Convert map to array and sort by last order date (newest first)
      users.value = Array.from(customerMap.values()).sort((a, b) => 
        new Date(b.lastOrderDate) - new Date(a.lastOrderDate)
      )
      
      console.log('Users loaded successfully:', users.value.length)
      console.log('Processed users data:', users.value)
    } else {
      throw new Error('Không thể tải dữ liệu khách hàng')
    }
  } catch (err) {
    console.error('Error loading users:', err)
    error.value = err.message || 'Có lỗi xảy ra khi tải dữ liệu khách hàng'
    
    // Fallback to mock data if API fails
    users.value = [
      { name: 'TRAN XUAN NGHIA', phone: '0396860584', address: 'C16 Khu đấu giá tân triều, thanh trì, hà nội Xã Tân Triều, Huyện Thanh Trì, Thành phố Hà Nội', orders: 2, totalValue: 1236000, lastOrderDate: '2025-07-24 10:59:19' },
      { name: 'Phuong Thao Vu', phone: '0987654321', address: '72, nguyễn trãi, r5 royal city Phường Thượng Đình, Quận Thanh Xuân, Thành phố Hà Nội', orders: 1, totalValue: 598000, lastOrderDate: '2025-07-24 07:19:45' },
      { name: 'Đoàn Hải Nam', phone: '0912345678', address: '4 Phạm Sư Mạnh Phường Phan Chu Trinh, Quận Hoàn Kiếm, Thành phố Hà Nội', orders: 1, totalValue: 618000, lastOrderDate: '2025-07-23 23:09:00' },
      { name: 'Vĩ Bùi', phone: '0901234567', address: '444 Cách Mạng Tháng 8 Phường 11, Quận 3, Thành phố Hồ Chí Minh', orders: 1, totalValue: 598000, lastOrderDate: '2025-07-23 12:43:35' },
      { name: 'Nguyen thanh vu', phone: '0934567890', address: '103/23 Hồ Thị Kỉ Phường 01, Quận 10, Thành phố Hồ Chí Minh', orders: 1, totalValue: 618000, lastOrderDate: '2025-07-23 10:22:22' },
    ]
  } finally {
    loading.value = false
  }
}

// Format currency
const formatCurrency = (amount) => {
  if (!amount) return '0 ₫'
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(amount)
}

// Format date
const formatDate = (dateString) => {
  if (!dateString) return 'N/A'
  try {
    const date = new Date(dateString)
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  } catch (err) {
    return dateString
  }
}

// Test function để kiểm tra cấu trúc dữ liệu API
const testApiData = async () => {
  try {
    console.log('Testing API data structure...')
    const response = await orderAPI.getOrders()
    console.log('Full API Response:', response)
    
    if (response.success && response.orders) {
      console.log('Orders count:', response.orders.length)
      response.orders.forEach((order, index) => {
        console.log(`Order ${index + 1}:`, {
          id: order.id,
          customerInfo: order.customerInfo,
          customerName: order.customerName,
          customerPhone: order.customerPhone,
          address: order.address,
          total: order.total,
          createdAt: order.createdAt
        })
      })
    }
  } catch (err) {
    console.error('Error testing API data:', err)
  }
}

// Load users on component mount
onMounted(() => {
  loadUsers()
  // Uncomment dòng dưới để test API data structure
  // testApiData()
})
</script> 