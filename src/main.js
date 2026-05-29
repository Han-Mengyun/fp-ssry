import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import AOS from 'aos'
import 'aos/dist/aos.css'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/pagination'
import './assets/style.css'

const app = createApp(App)
app.use(router)
app.mount('#app')

// 初始化 AOS
AOS.init({
  duration: 800,
  once: true
})
