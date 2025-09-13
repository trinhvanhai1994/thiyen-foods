<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-4xl mx-auto py-10 px-4">
      <h1 class="text-3xl font-bold text-green-700 mb-8 text-center">Admin Dashboard</h1>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <router-link to="/admin/products" class="block bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition cursor-pointer border border-gray-100 hover:border-green-400 text-decoration-none">
          <div class="flex items-center gap-4">
            <span class="bg-green-100 p-3 rounded-full">
              <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 7h18M3 12h18M3 17h18"/></svg>
            </span>
            <div>
              <div class="font-bold text-lg text-gray-800">Quản lý sản phẩm</div>
              <div class="text-gray-500 text-sm">Thêm, sửa, xoá sản phẩm</div>
            </div>
          </div>
        </router-link>
        <router-link to="/admin/orders" class="block bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition cursor-pointer border border-gray-100 hover:border-green-400 text-decoration-none">
          <div class="flex items-center gap-4">
            <span class="bg-green-100 p-3 rounded-full">
              <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17v-6a2 2 0 012-2h2a2 2 0 012 2v6m-6 0h6"/></svg>
            </span>
            <div>
              <div class="font-bold text-lg text-gray-800">Quản lý đơn hàng</div>
              <div class="text-gray-500 text-sm">Xem, xử lý đơn hàng</div>
            </div>
          </div>
        </router-link>
        <router-link to="/admin/reviews" class="block bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition cursor-pointer border border-gray-100 hover:border-green-400 text-decoration-none">
          <div class="flex items-center gap-4">
            <span class="bg-green-100 p-3 rounded-full">
              <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 8h2a2 2 0 012 2v8a2 2 0 01-2 2H7a2 2 0 01-2-2V10a2 2 0 012-2h2m4-4v4m0 0l-2-2m2 2l2-2"/></svg>
            </span>
            <div>
              <div class="font-bold text-lg text-gray-800">Quản lý đánh giá</div>
              <div class="text-gray-500 text-sm">Kiểm duyệt, xoá đánh giá</div>
            </div>
          </div>
        </router-link>
        <router-link to="/admin/users" class="block bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition cursor-pointer border border-gray-100 hover:border-green-400 text-decoration-none">
          <div class="flex items-center gap-4">
            <span class="bg-green-100 p-3 rounded-full">
              <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5.121 17.804A13.937 13.937 0 0112 15c2.485 0 4.797.657 6.879 1.804M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            </span>
            <div>
              <div class="font-bold text-lg text-gray-800">Quản lý người dùng</div>
              <div class="text-gray-500 text-sm">Danh sách, phân quyền</div>
            </div>
          </div>
        </router-link>
      </div>
    </div>
  </div>
</template>

<!-- Không cần style scoped vì đã dùng class Tailwind --> 