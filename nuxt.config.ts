// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01', // Hoặc giữ nguyên ngày bạn đang có
  devtools: { enabled: true },
  
  // Cấu hình Bootstrap nằm trong cùng object này
  app: {
    head: {
      link: [
        { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css' }
      ]
    }
  }
})