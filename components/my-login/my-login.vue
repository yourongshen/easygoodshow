<template>
  <view class="container">
    <!-- 登录页面 -->
    <view v-if="currentPage === 'login'" class="page login-page">
      <uni-icons type="contact-filled" size="100" color="#AFAFAF"></uni-icons>
      <button class="main-btn" @click="simulateLogin">一键登录</button>
      <view class="link-text">还没有账号？<text @click="goToRegister">去注册</text></view>
    </view>

    <!-- 注册页面 -->
    <view v-if="currentPage === 'register'" class="page register-page">
      <text class="title">注册新账号</text>
      <button class="main-btn" @click="simulateRegister">一键注册</button>
      <view class="link-text">已有账号？<text @click="goToLogin">去登录</text></view>
    </view>

    <!-- 用户中心页面 -->
    <view v-if="currentPage === 'user'" class="page user-page">
      <view class="user-header">
        <image class="avatar" src="https://picsum.photos/120/120" alt="用户头像"></image>
        <view class="user-info">
          <view class="user-name">游客用户</view>
          <view class="user-id">ID: 88886666</view>
        </view>
      </view>

      <view class="function-list">
        <view class="function-item" @click="showToast('我的订单')">我的订单</view>
        <view class="function-item" @click="showToast('收藏夹')">收藏夹</view>
        <view class="function-item" @click="showToast('设置')">设置</view>
      </view>

      <!-- 退出登录按钮 - 点击直接跳转登录页 -->
      <button class="logout-btn" @click="logoutToLogin">退出登录</button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      currentPage: 'login' // 当前显示的页面：login/register/user
    };
  },
  methods: {
    // 页面切换方法
    goToRegister() {
      this.currentPage = 'register';
    },
    goToLogin() {
      this.currentPage = 'login';
    },
    goToUserCenter() {
      this.currentPage = 'user';
    },

    // 模拟登录
    simulateLogin() {
      uni.showToast({
        title: '登录成功',
        icon: 'success',
        duration: 1500
      });
      setTimeout(() => {
        this.goToUserCenter();
      }, 1500);
    },

    // 模拟注册
    simulateRegister() {
      uni.showToast({
        title: '注册成功',
        icon: 'success',
        duration: 1500
      });
      setTimeout(() => {
        this.goToLogin();
      }, 1500);
    },

    // 退出登录 - 直接跳转到登录页
    logoutToLogin() {
      uni.showToast({
        title: '已退出登录',
        icon: 'success',
        duration: 1500
      });
      // 显示提示后跳1.5秒跳转到登录页
      setTimeout(() => {
        this.goToLogin();
      }, 1500);
    },

    // 功能点击提示
    showToast(text) {
      uni.showToast({
        title: `点击了${text}`,
        icon: 'none',
        duration: 1500
      });
    }
  }
};
</script>

<style lang="scss">
.container {
  width: 100%;
  min-height: 100vh;
  background-color: #f5f5f5;

  .page {
    width: 100%;
    min-height: 100vh;
    padding: 30rpx;
    box-sizing: border-box;
  }

  // 登录页面样式
  .login-page {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    .main-btn {
      width: 90%;
      border-radius: 100px;
      background-color: #c00000;
      margin: 30rpx 0;
    }
  }

  // 注册页面样式
  .register-page {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    .title {
      font-size: 36rpx;
      font-weight: bold;
      margin-bottom: 50rpx;
    }

    .main-btn {
      width: 90%;
      border-radius: 100px;
      background-color: #c00000;
      margin: 30rpx 0;
    }
  }

  // 通用链接文字样式
  .link-text {
    font-size: 28rpx;
    color: #999;
    margin-top: 20rpx;

    text {
      color: #c00000;
      margin-left: 10rpx;
      text-decoration: underline;
    }
  }

  // 用户中心样式
  .user-page {
    padding-top: 50rpx;

    .user-header {
      display: flex;
      align-items: center;
      margin-bottom: 50rpx;
      padding-bottom: 30rpx;
      border-bottom: 1px solid #eee;

      .avatar {
        width: 120rpx;
        height: 120rpx;
        border-radius: 50%;
        margin-right: 30rpx;
      }

      .user-info {
        .user-name {
          font-size: 34rpx;
          font-weight: bold;
          margin-bottom: 10rpx;
        }

        .user-id {
          font-size: 26rpx;
          color: #999;
        }
      }
    }

    .function-list {
      .function-item {
        height: 90rpx;
        line-height: 90rpx;
        background-color: #fff;
        border-radius: 16rpx;
        padding: 0 30rpx;
        margin-bottom: 20rpx;
        font-size: 30rpx;
      }
    }

    .logout-btn {
      width: 100%;
      background-color: #c00000;
      color: #fff;
      border-radius: 100px;
      height: 90rpx;
      line-height: 90rpx;
      margin-top: 60rpx;
    }
  }
}
</style>
