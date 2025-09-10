// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxt/image', '@nuxtjs/i18n'],
  css: ['~/main.css'],
  vite: {
    plugins: [tailwindcss()],
    server: {
      watch: {
        ignored: ['**/node_modules/**', '**/.git/**'],
      },
    },
  },
  i18n: {
    defaultLocale: 'en',
    locales: [
      { code: 'en', name: 'English', file: 'en.json', dir: 'ltr' },
      { code: 'fa', name: 'Persian', file: 'fa.json', dir: 'rtl' },
    ],
    strategy: 'no_prefix',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'lang',
      alwaysRedirect: true,
      fallbackLocale: 'en',
      cookieCrossOrigin: true,
    },
  },
  app: {
    head: {
      title: 'Danial Nasr',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'i \'m web developer' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: 'https://avatars.githubusercontent.com/u/110593548' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com'  },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous'  },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Vazirmatn&display=swap'  }
      ],
    },
  },
  experimental: {
    defaults: {
      nuxtLink: {
        activeClass: 'bg-black/5 dark:bg-white/5',
      },
    },
  },
})
