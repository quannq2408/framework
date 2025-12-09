<template>
  <div class="container mt-4">
    <h1>Lợi ích khi sử dụng Nuxt.js</h1>
    <ul>
      <li>Hỗ trợ SSR và CSR cho hiệu suất tối ưu.</li>
      <li>Quản lý routing tự động thông qua hệ thống Pages.</li>
      <li>Tích hợp dễ dàng với các thư viện quản lý trạng thái.</li>
      <li>Hỗ trợ SEO tốt hơn nhờ SSR.</li>
      <li>Quản lý cấu hình đơn giản với các modules có sẵn.</li>
    </ul>
    <div class="mt-3">
        <NuxtLink to="/" class="btn btn-primary me-2">Trở về trang chính</NuxtLink>
        <NuxtLink to="/about" class="btn btn-info">Xem so sánh với Vue.js</NuxtLink>
    </div>
  </div>
</template>