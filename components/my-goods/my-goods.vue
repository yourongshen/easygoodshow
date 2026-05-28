<template>
  <view class="goods-card">
    <!-- 左侧图片和勾选区域 -->
    <view class="goods-left">
      <view class="goods-radio" v-if="showRadio" @click="handleRadioClick">
        <view :class="['radio-circle', { 'radio-checked': goods.goods_state }]">
          <uni-icons v-if="goods.goods_state" type="checkmarkempty" size="14" color="#FFFFFF"></uni-icons>
        </view>
      </view>
      <image class="goods-image" :src="goods.goods_small_logo || defaultPic" mode="aspectFill"></image>
    </view>

    <!-- 右侧信息区域 -->
    <view class="goods-right">
      <view class="goods-name">{{ goods.goods_name }}</view>
      <view class="goods-bottom">
        <view class="goods-price">
          <text class="price-symbol">¥</text>
          <text class="price-value">{{ goods.goods_price }}</text>
        </view>
        <uni-number-box
          v-if="showNum"
          :min="1"
          :value="goods.goods_count"
          @change="handleNumberChange">
        </uni-number-box>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'my-goods',
  props: {
    goods: {
      type: Object,
      default: () => ({})
    },
    showRadio: {
      type: Boolean,
      default: false
    },
    showNum: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      defaultPic: 'https://img3.doubanio.com/f/movie/8dd0c794499fe925ae2ae89ee30cd225750457b4/pics/movie/celebrity-default-medium.png'
    }
  },
  methods: {
    handleRadioClick() {
      this.$emit('radio-change', {
        goods_id: this.goods.goods_id,
        goods_state: !this.goods.goods_state
      })
    },
    handleNumberChange(val) {
      this.$emit('num-change', {
        goods_id: this.goods.goods_id,
        goods_count: +val
      })
    }
  }
}
</script>

<style lang="scss">
.goods-card {
  display: flex;
  padding: 12px 16px;
  background-color: #FFFFFF;
  border-bottom: 1px solid #F0F0F0;
}

.goods-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.goods-radio {
  padding: 4px;
}

.radio-circle {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid #E5E5E5;
  background-color: #FFFFFF;
  display: flex;
  justify-content: center;
  align-items: center;
}

.radio-checked {
  border-color: #FF6B35;
  background-color: #FF6B35;
}

.goods-image {
  width: 100px;
  height: 100px;
  border-radius: 4px;
  flex-shrink: 0;
  background-color: #F5F5F5;
}

.goods-right {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-left: 12px;
  min-height: 100px;
}

.goods-name {
  font-size: 14px;
  color: #1F1F1F;
  line-height: 22px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.goods-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
}

.goods-price {
  display: flex;
  align-items: baseline;
}

.price-symbol {
  font-size: 12px;
  color: #FF6B35;
  font-weight: bold;
}

.price-value {
  font-size: 16px;
  color: #FF6B35;
  font-weight: bold;
}
</style>