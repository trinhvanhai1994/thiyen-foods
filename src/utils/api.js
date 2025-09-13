// API utility functions
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://your-domain'

console.log('Environment variables:')
console.log('VITE_API_BASE_URL:', import.meta.env.VITE_API_BASE_URL)
console.log('MODE:', import.meta.env.MODE)
console.log('Using API_BASE_URL:', API_BASE_URL)

export const apiConfig = {
  baseURL: API_BASE_URL,
  timeout: 10000,
}

// Helper function để tạo URL ảnh với cache-busting
export function getImageUrlWithCacheBusting(imageUrl) {
  if (!imageUrl) return ''
  
  // Thêm timestamp để tránh cache
  const timestamp = Date.now()
  const separator = imageUrl.includes('?') ? '&' : '?'
  return `${imageUrl}${separator}_t=${timestamp}`
}

// Helper function to make API calls
export async function apiCall(endpoint, options = {}) {
  const url = `${apiConfig.baseURL}${endpoint}`
  
  console.log('API Call:', url) // Debug log
  console.log('API Options:', options) // Debug log
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0',
    },
    timeout: apiConfig.timeout,
  }

  const finalOptions = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  }

  try {
    const response = await fetch(url, finalOptions)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    console.log('API Response:', data) // Debug log
    console.log('API Response Type:', typeof data) // Debug log
    console.log('API Response Keys:', Object.keys(data || {})) // Debug log
    
    return data
  } catch (error) {
    console.error('API call failed for URL:', url)
    console.error('Error details:', error.message)
    
    // Return mock data for development/testing
    if (endpoint.includes('/products/list')) {
      console.log('Returning mock products data')
      const baseUrl = import.meta.env.VITE_API_BASE_URL
      return [
        { id: 1, name: 'BỘT NGŨ HẮC MÈ ĐEN', price: 299000, oldPrice: 390000, image: getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/black/1.png`), shortDesc: 'Bột Ngũ Hắc Mè Đen là bữa ăn thay thế tiện lợi...' },
        { id: 2, name: 'COMBO 2 LON BỘT NGŨ HẮC MÈ ĐEN', price: 499000, oldPrice: 780000, image: getImageUrlWithCacheBusting(`${baseUrl}/images/products/combo-black.png`), shortDesc: 'Combo tiết kiệm cho gia đình...' },
        { id: 3, name: 'BỘT NGŨ SẮC HỒNG ĐẬU', price: 299000, oldPrice: 390000, image: getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/pink/1.png`), shortDesc: 'Bột Ngũ Sắc Hồng Đậu là bữa ăn thay thế tiện lợi...' },
        { id: 4, name: 'COMBO 2 LON BỘT NGŨ SẮC HỒNG ĐẬU', price: 499000, oldPrice: 780000, image: getImageUrlWithCacheBusting(`${baseUrl}/images/products/combo-pink.png`), shortDesc: 'Combo tiết kiệm cho gia đình...' },
        { id: 52, name: 'COMBO 2 (1 BỘT NGŨ HẮC MÈ ĐEN + 1 BỘT NGŨ SẮC HỒNG ĐẬU)', price: 499000, oldPrice: 780000, image: getImageUrlWithCacheBusting(`${baseUrl}/images/products/Combo-mix.png`), shortDesc: 'Combo tiết kiệm cho gia đình...' }
      ]
    }
    
    if (endpoint.includes('/products/') && !endpoint.includes('/list')) {
      const id = endpoint.split('/').pop()
      console.log('Returning mock product data for ID:', id)
      const baseUrl = import.meta.env.VITE_API_BASE_URL
      
      // Gallery dựa trên loại sản phẩm
      let gallery = []
      if (id == 1 || id == 2) {
        // Sản phẩm mè đen
        gallery = [
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/black/1.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/black/2.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/black/3.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/black/4.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/black/5.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/black/6.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/black/7.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/black/8.png`)
        ]
      } else if (id == 3 || id == 4) {
        // Sản phẩm hồng đậu
        gallery = [
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/pink/1.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/pink/2.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/pink/3.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/pink/4.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/pink/5.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/pink/6.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/pink/7.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/pink/8.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/pink/9.png`)
        ]
    
      } else if (id == 52) {
        gallery = [
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/mix/0.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/mix/1.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/mix/2.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/mix/3.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/mix/4.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/mix/5.png`),  
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/mix/1.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/mix/6.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/mix/7.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/mix/8.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/mix/9.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/mix/10.png`),
          getImageUrlWithCacheBusting(`${baseUrl}/images/products/details/mix/11.png`),
        ]
      }

      return {
        id: parseInt(id),
        name: id == 1 ? 'BỘT NGŨ HẮC MÈ ĐEN' : 
              id == 2 ? 'COMBO 2 LON BỘT NGŨ HẮC MÈ ĐEN' :
              id == 3 ? 'BỘT NGŨ SẮC HỒNG ĐẬU' :
              id == 4 ? 'COMBO 2 LON BỘT NGŨ SẮC HỒNG ĐẬU' :
              id == 52 ? 'COMBO 2 (1 BỘT NGŨ HẮC MÈ ĐEN + 1 BỘT NGŨ SẮC HỒNG ĐẬU)' : `Sản phẩm ${id}`,
        price: id == 2 || id == 4 ? 499000 : 299000,
        oldPrice: id == 2 || id == 4 ? 780000 : 390000,
        image: getImageUrlWithCacheBusting(id <= 2 ? `${baseUrl}/images/products/details/black/1.png` : `${baseUrl}/images/products/details/pink/1.png`),
        shortDesc: 'Mô tả sản phẩm...',
        gallery: gallery,
        discount: id == 2 || id == 4 ? 36 : 23,
        rating: 5,
        reviewCount: 32,
        stock: 100,
        category: id <= 2 ? 'me-den' : 'hong-dau',
        quantity: '500g/lon',
        benefits: 'Bổ sung dinh dưỡng, tăng cường sức khỏe, hỗ trợ tiêu hóa.',
        ingredients: id <= 2 ? 'Mè đen, đậu đen, đậu xanh, đậu đỏ, đậu nành, gạo lứt, hạt sen, hạt điều, hạt óc chó, hạt hạnh nhân.' : 'Đậu đỏ, đậu xanh, đậu nành, gạo lứt, hạt sen, hạt điều, hạt óc chó, hạt hạnh nhân, hạt macca.',
        specifications: 'Sản phẩm được sản xuất tại nhà máy đạt tiêu chuẩn ISO 22000:2018 và GMP Codex (TCVN 5603:2023)',
        technology: 'Công nghệ sấy lạnh giữ nguyên dinh dưỡng.',
        storage: 'Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp.'
      }
    }
    
    // Mock data for orders API
    if (endpoint.includes('/api/extend/orders')) {
      if (options.method === 'POST') {
        // Mock create order response
        console.log('Mock Create Order - Request Body:', options.body)
        return {
          success: true,
          orderId: 'ORD' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase(),
          message: 'Đơn hàng đã được tạo thành công'
        }
      } else if (endpoint.includes('/api/extend/orders/customer/')) {
        // Mock get orders by customer phone
        const phone = endpoint.split('/').pop()
        return {
          success: true,
          orders: [
            {
              id: 'ORD' + Date.now(),
              customerName: 'Nguyễn Văn A',
              phone: phone,
              createdAt: new Date().toISOString(),
              status: 'confirmed',
              total: 618000,
              type: 'THI_YEN',
              items: [
                {
                  name: 'BỘT NGŨ HẮC MÈ ĐEN',
                  quantity: 2
                }
              ]
            }
          ]
        }
      } else if (endpoint.includes('/api/extend/orders/') && endpoint.includes('/status')) {
        // Mock update order status
        const urlParts = endpoint.split('/')
        const orderId = urlParts[urlParts.length - 2] // Get orderId from URL
        const statusParam = endpoint.includes('?status=') ? endpoint.split('?status=')[1] : 'PENDING'
        
        console.log('Mock Update Status - OrderId:', orderId, 'Status:', statusParam)
        
        return {
          success: true,
          message: `Cập nhật trạng thái đơn hàng ${orderId} thành ${statusParam} thành công`
        }
      } else if (endpoint.includes('/api/extend/orders/') && !endpoint.includes('/status')) {
        // Mock get order by ID response
        const orderId = endpoint.split('/').pop()
        return {
          success: true,
          order: {
            id: orderId,
            customerInfo: {
              name: 'Nguyễn Văn A',
              phone: '0123456789',
              address: '123 Đường ABC',
              province: '79',
              district: '760',
              ward: '26734'
            },
            items: [
              {
                id: 1,
                name: 'BỘT NGŨ HẮC MÈ ĐEN',
                price: 299000,
                quantity: 2
              }
            ],
            subTotal: 598000,
            shippingFee: 20000,
            total: 618000,
            status: 'confirmed',
            type: 'THI_YEN',
            createdAt: new Date().toISOString()
          }
        }
      } else {
        // Mock get all orders response
        return {
          success: true,
          orders: [
            { id: '2507240002', customerName: 'TRAN XUAN NGHIA', createdAt: '2025-07-24 10:59:19', address: 'C16 Khu đấu giá tân triều, thanh trì, hà nội Xã Tân Triều, Huyện Thanh Trì, Thành phố Hà Nội', status: 'confirmed', paymentMethod: 'COD', total: 618000, type: 'THI_YEN' },
            { id: '2507240001', customerName: 'Phuong Thao Vu', createdAt: '2025-07-24 07:19:45', address: '72, nguyễn trãi, r5 royal city Phường Thượng Đình, Quận Thanh Xuân, Thành phố Hà Nội', status: 'confirmed', paymentMethod: 'COD', total: 598000, type: 'THI_YEN' },
            { id: '2507230003', customerName: 'Đoàn Hải Nam', createdAt: '2025-07-23 23:09:00', address: '4 Phạm Sư Mạnh Phường Phan Chu Trinh, Quận Hoàn Kiếm, Thành phố Hà Nội', status: 'shipping', paymentMethod: 'COD', total: 618000, type: 'THI_YEN' },
            { id: '2507230002', customerName: 'Vĩ Bùi', createdAt: '2025-07-23 12:43:35', address: '444 Cách Mạng Tháng 8 Phường 11, Quận 3, Thành phố Hồ Chí Minh', status: 'delivered', paymentMethod: 'COD', total: 598000, type: 'THI_YEN' },
            { id: '2507230001', customerName: 'Nguyen thanh vu', createdAt: '2025-07-23 10:22:22', address: '103/23 Hồ Thị Kỉ Phường 01, Quận 10, Thành phố Hồ Chí Minh', status: 'confirmed', paymentMethod: 'COD', total: 618000, type: 'THI_YEN' },
          ]
        }
      }
    }
    
    throw error
  }
}

// Product API functions
export const productAPI = {
  // Get all products
  getProducts: () => apiCall('/your-domain'),
  
  // Get product by ID
  getProduct: (id) => apiCall(`/api/thiyen/products/${id}`),
  
  // Get product details
  getProductDetails: (id) => apiCall(`/api/thiyen/products/${id}/details`),
}

// Order API functions
export const orderAPI = {
  // Create new order
  createOrder: async (orderData) => {
    const response = await apiCall('/api/extend/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
    return response;
  },
  
  // Get order by ID
  getOrderById: async (orderId) => {
    return await apiCall(`/api/extend/orders/${orderId}`);
  },
  
  // Get all orders (admin)
  getOrders: async () => {
    return await apiCall('/api/extend/orders');
  },
  
  // Get orders by customer phone
  getOrdersByCustomer: async (phone) => {
    return await apiCall(`/api/extend/orders/customer/${phone}`);
  },
  
  // Update order status
  updateOrderStatus: async (orderId, status) => {
    return await apiCall(`/api/extend/orders/${orderId}/status?status=${status}`, {
      method: 'PUT'
    })
  },
}

// Admin API functions
export const adminAPI = {
  // Admin login
  login: (credentials) => apiCall('/api/thiyen/admin/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),
  
  // Get admin products
  getAdminProducts: () => apiCall('/api/thiyen/admin/products'),
  
  // Create/Update product
  saveProduct: (productData) => apiCall('/api/thiyen/admin/products', {
    method: productData.id ? 'PUT' : 'POST',
    body: JSON.stringify(productData),
  }),
  
  // Delete product
  deleteProduct: (productId) => apiCall(`/api/thiyen/admin/products/${productId}`, {
    method: 'DELETE',
  }),
}

// Product management API functions
export const productManagementAPI = {
  // Get all products (for admin)
  getProducts: () => apiCall('/your-domain'),
  
  // Create new product
  createProduct: (productData) => apiCall('/api/thiyen/products', {
    method: 'POST',
    body: JSON.stringify(productData),
  }),
  
  // Update product
  updateProduct: (id, productData) => apiCall(`/api/thiyen/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(productData),
  }),
  
  // Delete product
  deleteProduct: (id) => apiCall(`/api/thiyen/products/${id}`, {
    method: 'DELETE',
  }),
} 