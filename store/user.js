// export default {
//   // 开启命名空间
//   namespaced: true,

//   // state 数据
//   state: () => ({
//     // 收货地址
//     address: JSON.parse(uni.getStorageSync('address') || '{}'),
//   }),

//   // 方法
//   mutations: {
//     updateAddress(state, address) {
//       state.address = address
//       // 直接调用 saveAddressToStorage，无需 this.commit
//       this.saveAddressToStorage(state) 
//     },
//     saveAddressToStorage(state) {
//       uni.setStorageSync('address', JSON.stringify(state.address))
//     },
//   }

//   // 数据包装器
//   getters: {
// 	  addstr(state) {
//         if (!state.address.provinceName) return ''
  
//       // 拼接 省，市，区，详细地址 的字符串并返回给用户
//         return state.address.provinceName + state.address.cityName + state.address.countyName + this.address.detailInfo
//     }},
// }
export default {
  namespaced: true,
  state: () => ({
    // 初始化 address 为对象，避免 undefined
    address: JSON.parse(uni.getStorageSync('address') || '{}') 
  }),
  mutations: {
    // 更新地址（同时持久化到本地）
    updateAddress(state, newAddress) {
      state.address = newAddress
      this.saveAddressToStorage(state) 
    },
    // 单独抽离持久化方法
    saveAddressToStorage(state) {
      uni.setStorageSync('address', JSON.stringify(state.address))
    }
  },
  getters: {
    // 拼接地址字符串（严格校验 state.address）
    addstr(state) {
      // 如果 address 未初始化，直接返回空字符串
      if (!state.address || !state.address.provinceName) return '' 
      // 安全拼接省市区 + 详细地址
      return (
        state.address.provinceName + 
        state.address.cityName + 
        state.address.countyName + 
        (state.address.detailInfo || '') 
      )
    }
  }
}