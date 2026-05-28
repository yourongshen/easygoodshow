<template>
  <view class="search-container" @click="handleClick">
    <view class="search-box">
      <uni-icons type="search" size="16" color="#7F7F7F"></uni-icons>
      <text class="search-placeholder">搜索好物</text>
    </view>
  </view>
</template>

<script>
export default {
  name: 'my-search',
  methods: {
    handleClick() {
      this.$emit('click')
    }
  }
}
</script>

<style lang="scss">
.search-container {
  height: 50px;
  display: flex;
  align-items: center;
}

.search-box {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 40px;
  background-color: #FFFFFF;
  border-radius: 20px;
  width: 100%;
  gap: 8px;
}

.search-placeholder {
  font-size: 14px;
  color: #BFBFBF;
}
</style>