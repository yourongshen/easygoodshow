<template>
  <view class="cart-page">
    <!-- 有商品 -->
    <view class="cart-content" v-if="cart.length !== 0">
      <view class="cart-header">
        <uni-icons type="shop" size="18" color="#1F1F1F"></uni-icons>
        <text class="cart-header-text">我的收藏</text>
        <text class="cart-header-count">共 {{ checkedCount }} 件</text>
      </view>

      <view class="cart-list">
        <uni-swipe-action>
          <uni-swipe-action-item
            v-for="(goods, i) in cart"
            :key="goods.goods_id"
            :right-options="swipeOptions"
            @click="handleSwipeClick(goods)">
            <my-goods
              :goods="goods"
              :show-radio="true"
              :show-num="true"
              @radio-change="handleRadioChange"
              @num-change="handleNumChange">
            </my-goods>
          </uni-swipe-action-item>
        </uni-swipe-action>
      </view>

      <my-settle></my-settle>
    </view>

    <!-- 空购物车 -->
    <view class="cart-empty" v-else>
      <image class="empty-image" src="/static/cart_empty@2x.png" mode="aspectFit"></image>
      <text class="empty-text">收藏车空空如也</text>
      <view class="empty-btn" @click="goHome">去逛逛</view>
    </view>
  </view>
</template>

<script>
import badgeMix from '@/mixins/tabbar-badge.js'
import { mapState, mapMutations, mapGetters } from 'vuex'

export default {
  mixins: [badgeMix],
  computed: {
    ...mapState('m_cart', ['cart']),
    ...mapGetters('m_cart', ['checkedCount'])
  },
  data() {
    return {
      swipeOptions: [{
        text: '删除',
        style: { backgroundColor: '#FF6B35' }
      }]
    }
  },
  methods: {
    ...mapMutations('m_cart', ['updateGoodsState', 'updateGoodsCount', 'removeGoodsById']),
    handleRadioChange(e) { this.updateGoodsState(e) },
    handleNumChange(e) { this.updateGoodsCount(e) },
    handleSwipeClick(goods) { this.removeGoodsById(goods.goods_id) },
    goHome() { uni.switchTab({ url: '/pages/home/home' }) }
  }
}
</script>

<style lang="scss">
.cart-page {
  min-height: 100vh;
  background-color: #F5F5F5;
}

.cart-content {
  padding-bottom: 60px;
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background-color: #FFFFFF;
  border-bottom: 1px solid #F0F0F0;
}

.cart-header-text {
  font-size: 16px;
  font-weight: bold;
  color: #1F1F1F;
  flex: 1;
  margin-left: 8px;
}

.cart-header-count {
  font-size: 12px;
  color: #7F7F7F;
}

.cart-list {
  background-color: #FFFFFF;
}

.cart-empty {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-top: 120px;
}

.empty-image {
  width: 120px;
  height: 120px;
  margin-bottom: 16px;
}

.empty-text {
  font-size: 14px;
  color: #7F7F7F;
  margin-bottom: 24px;
}

.empty-btn {
  height: 44px;
  line-height: 44px;
  width: 120px;
  text-align: center;
  background-color: #FF6B35;
  color: #FFFFFF;
  border-radius: 8px;
  font-size: 14px;
  font-weight: bold;
}
</style>