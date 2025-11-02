// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr:false,
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/fonts',
    '@nuxtjs/color-mode',
    '@pinia/nuxt'
  ],
    colorMode: {
    classSuffix: '', // dark-mode নয়, শুধু dark/light
  },
   
})