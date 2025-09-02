<template>
  <div class="login-page-bg">
    <IoginComponent />
  </div>
</template>

<script setup>
import IoginComponent from '../components/IoginComponent.vue'
</script>

<style scoped>
.login-page-bg {
  min-height: 100vh;
  background: linear-gradient(135deg, #232526 0%, #414345 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>