<template>
  <!-- 底部展示提示容器 -->
  <view class="my-display-container">
    <!-- 展示说明文字 -->
    <view class="display-info">
      <text>商品展示示例 · 不支持交易</text>
    </view>
    
    <!-- 提示按钮 -->
    <view class="btn-tip" @click="showTip">
      浏览指南
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {};
  },
  methods: {
    // 点击提示按钮显示说明
    showTip() {
      uni.showToast({
        title: '本页面仅用于商品展示，无购买功能',
        icon: 'none',
        duration: 2000
      })
    }
  }
}
</script>

<style lang="scss">
.my-display-container {
  /* 保持底部固定定位 */
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 50px;
  background-color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 15px;
  font-size: 14px;
  box-shadow: 0 -2px 10px rgba(0,0,0,0.05);

  .display-info {
    color: #666;
  }

  .btn-tip {
    height: 36px;
    line-height: 36px;
    padding: 0 15px;
    background-color: #f5f5f5;
    color: #333;
    border-radius: 18px;
  }
}
</style>