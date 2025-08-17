// import { mapGetters } from 'vuex'

// // 导出一个 mixin 对象
// export default {
//   computed: {
//     ...mapGetters('m_cart', ['total']),
//   },
//   watch: {
//       // 监听 total 值的变化
//       total() {
//         // 调用 methods 中的 setBadge 方法，重新为 tabBar 的数字徽章赋值
//         this.setBadge()
//       },
//     },
//   onShow() {
//     // 在页面刚展示的时候，设置数字徽标
//     this.setBadge()
//   },
//   methods: {
//     setBadge() {
//       // 调用 uni.setTabBarBadge() 方法，为购物车设置右上角的徽标
//       uni.setTabBarBadge({
//         index: 2,
//         text: this.total + '', // 注意：text 的值必须是字符串，不能是数字
//       })
//     },
//   },
// }
import { mapGetters } from 'vuex'

// 导出一个 mixin 对象
export default {
  computed: {
    ...mapGetters('m_cart', ['total']),
  },
  watch: {
    // 监听 total 值的变化
    total() {
      this.setBadge()
    },
  },
  onShow() {
    this.setBadge()
  },
  methods: {
    setBadge() {
      // 1. 获取当前页面路径
      const currentPage = getCurrentPages().pop()
      // 2. 定义所有 TabBar 页面的路径（从 app.json 的 tabBar.list 中复制）
      const tabBarPages = [
        'pages/home/home',
        'pages/cate/cate',
        'pages/cart/cart',
        'pages/my/my'
      ]
      // 3. 只有当前页面是 TabBar 页面时，才执行设置徽标的操作
      if (tabBarPages.includes(currentPage.route)) {
        uni.setTabBarBadge({
          index: 2, // 购物车在 tabBar 中的索引
          text: this.total + '', // 转为字符串
        })
      }
    },
  },
}
