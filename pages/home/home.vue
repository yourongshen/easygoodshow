<template>
  <view class="home-container">
    <!-- 搜索框 -->
    <view class="search-section">
      <view class="search-box" @click="gotoSearch">
        <uni-icons type="search" size="16" color="#7F7F7F"></uni-icons>
        <text class="search-placeholder">搜索好物</text>
      </view>
    </view>

    <!-- 轮播图 - 使用本地图片 -->
    <view class="swiper-section">
      <swiper
        class="banner-swiper"
        :indicator-dots="true"
        :autoplay="true"
        :interval="3000"
        :duration="500"
        :circular="true"
        indicator-color="rgba(0,0,0,0.3)"
        indicator-active-color="#FF6B35">
        <swiper-item v-for="(item, i) in swiperList" :key="i">
          <image class="swiper-image" :src="item.image_src" mode="aspectFill"></image>
        </swiper-item>
      </swiper>
    </view>

    <!-- 分类导航 -->
    <view class="nav-section">
      <view class="nav-list">
        <view class="nav-item" v-for="(item, i) in navList" :key="i" @click="navClickHandler(item)">
          <image class="nav-icon" :src="item.image_src" mode="aspectFit"></image>
        </view>
      </view>
    </view>

    <!-- 楼层 -->
    <view class="floor-section">
      <view class="floor-item" v-for="(floor, i) in floorList" :key="i">
        <view class="floor-header">
          <text class="floor-title-text">{{ floor.floor_title.name || getFloorTitle(i) }}</text>
        </view>
        <view class="floor-content">
          <navigator class="floor-left" :url="floor.product_list[0].url">
            <image :src="floor.product_list[0].image_src" mode="aspectFill"></image>
          </navigator>
          <view class="floor-right">
            <navigator
              class="floor-right-item"
              v-for="(prod, i2) in floor.product_list"
              :key="i2"
              v-if="i2 > 0 && i2 <= 4"
              :url="prod.url">
              <image :src="prod.image_src" mode="aspectFill"></image>
            </navigator>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      // 使用本地图片作为轮播图数据
      swiperList: [
        { image_src: '/static/c1.png' },
        { image_src: '/static/c2.png' },
        { image_src: '/static/c3.png' }
      ],
      navList: [],
      floorList: []
    }
  },
  onLoad() {
    this.getNavList()
    this.getFloorList()
  },
  methods: {
    async getNavList() {
      try {
        const { data: res } = await uni.$http.get('/api/public/v1/home/catitems')
        if (res.meta.status !== 200) return uni.$showMsg('导航加载失败')
        this.navList = res.message
      } catch (e) {
        console.log('导航请求出错:', e)
        // 备用本地导航数据
        this.navList = [
          { image_src: '/static/c4.png', name: '分类' },
          { image_src: '/static/c5.png', name: '秒杀' },
          { image_src: '/static/c6.png', name: '特卖' },
          { image_src: '/static/c7.png', name: '更多' }
        ]
      }
    },
    navClickHandler(item) {
      if (item.name === '分类') {
        uni.switchTab({ url: '/pages/cate/cate' })
      }
    },
    getFloorTitle(i) {
      const titles = ['时尚女装', '户外运动', '箱包配饰']
      return titles[i] || '精选推荐'
    },
    async getFloorList() {
      try {
        const { data: res } = await uni.$http.get('/api/public/v1/home/floordata')
        if (res.meta.status !== 200) return uni.$showMsg('楼层加载失败')
        res.message.forEach(floor => {
          floor.product_list.forEach(prod => {
            prod.url = '/subpkg/goods_list/goods_list?' + prod.navigator_url.split('?')[1]
          })
        })
        this.floorList = res.message
      } catch (e) {
        console.log('楼层请求出错:', e)
        // 备用本地楼层数据
        this.floorList = [
          {
            floor_title: { name: '精选好物' },
            product_list: [
              { image_src: '/static/c8.png', url: '/subpkg/goods_list/goods_list?cid=1' },
              { image_src: '/static/c9.png', url: '/subpkg/goods_list/goods_list?cid=2' },
              { image_src: '/static/c1.png', url: '/subpkg/goods_list/goods_list?cid=3' },
              { image_src: '/static/c2.png', url: '/subpkg/goods_list/goods_list?cid=4' },
              { image_src: '/static/c3.png', url: '/subpkg/goods_list/goods_list?cid=5' }
            ]
          }
        ]
      }
    },
    gotoSearch() {
      uni.navigateTo({ url: '/subpkg/search/search' })
    }
  }
}
</script>

<style lang="scss">
/* 页面容器 */
.home-container {
  background-color: #F5F5F5;
  min-height: 100vh;
}

/* ===== 搜索框 ===== */
.search-section {
  padding: 12px 16px;
  background-color: #FF6B35;
}

.search-box {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  background-color: #FFFFFF;
  border-radius: 20px;
  gap: 8px;
}

.search-placeholder {
  font-size: 14px;
  color: #BFBFBF;
}

/* ===== 轮播图 ===== */
.swiper-section {
  padding: 16px;
  background-color: #FFFFFF;
}

.banner-swiper {
  height: 180px;
  border-radius: 12px;
  overflow: hidden;
}

.swiper-image {
  width: 100%;
  height: 100%;
}

/* ===== 分类导航 ===== */
.nav-section {
  padding: 16px;
  background-color: #FFFFFF;
}

.nav-list {
  display: flex;
  justify-content: space-around;
  align-items: center;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.nav-icon {
  width: 60px;
  height: 60px;
}

/* ===== 楼层区域 ===== */
.floor-section {
  padding: 16px;
}

.floor-item {
  margin-bottom: 16px;
}

.floor-header {
  margin-bottom: 12px;
}

.floor-title-text {
  font-size: 16px;
  font-weight: bold;
  color: #1F1F1F;
}

.floor-content {
  display: flex;
  gap: 8px;
  background-color: #FFFFFF;
  border-radius: 12px;
  padding: 12px;
}

.floor-left {
  width: 50%;
}

.floor-left image {
  width: 100%;
  height: 160px;
  border-radius: 8px;
}

.floor-right {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: 6px;
}

.floor-right-item image {
  width: 100%;
  height: 100%;
  border-radius: 6px;
}
</style>