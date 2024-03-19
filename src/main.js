import { createApp } from 'vue'
import App from './App.vue'

import router from './router'
window.$router = router


import api from '@/api';

/**自定义组件 */
// import my_UI from '@/components/index.js'
// app.use(my_UI)
// import { initCustomPlugin } from '@/components'
// initCustomPlugin(app)

// import directives from '@/directives'
// app.use(directives)


const app = createApp(App)
app.use(router)
app.config.globalProperties.api = api

import constants from './utils/constants'
app.config.globalProperties.constants = constants

import ElementPlus from 'element-plus'
// import 'element-plus/dist/index.css'
import './assets/styles/element/index.scss'
app.use(ElementPlus)
// 如果您正在使用CDN引入，请删除下面一行。
import * as ElementPlusIconsVue from '@element-plus/icons-vue'


import './assets/styles/css/public.css'
import './assets/styles/css/main.css'
// 图标字体
import '@/assets/iconfont/iconfont.js'
import "./assets/iconfont/iconfont.css";


for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.mount('#app')




