import { createApp } from 'vue'
import { createHead } from '@unhead/vue/client'
import App from './App.vue'
import { createAppRouter } from './router'
import '@fontsource-variable/cinzel/wght.css'
import '@fontsource-variable/nunito/wght.css'
import '@fontsource/zen-maru-gothic/400.css'
import '@fontsource/zen-maru-gothic/700.css'
import './styles/main.css'

createApp(App).use(createAppRouter()).use(createHead()).mount('#app')
