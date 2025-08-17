// 1. 导入 Vue 和 Vuex

import {createStore} from 'vuex'
import moduleCart from '@/store/cart.js'
// 导入用户的 vuex 模块
import moduleUser from '@/store/user.js'


// 3. 创建 Store 的实例对象
const store = createStore({
  // TODO：挂载 store 模块
  modules: {
	  'm_cart': moduleCart,
	  // 挂载用户的 vuex 模块，访问路径为 m_user
	  'm_user': moduleUser,
	  }
  
})

// 4. 向外共享 Store 的实例对象
export default store