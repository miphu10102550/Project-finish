<template>
  <div class="profile-dropdown" @click="toggleDropdown">
    <div class="profile-header">
    <div class="nav-right"></div>    
      <span class="balance">0.00฿</span>
      <button class="dropdown-button">{{ username }} ⏷</button>
    </div>
    <div v-if="showDropdown" class="dropdown-menu">
      <router-link to="/profile" class="dropdown-item">👤 โปรไฟล์</router-link>
      <router-link to="/edit-profile" class="dropdown-item">✏️ แก้ไขโปรไฟล์</router-link>
      <router-link to="/wallet-history" class="dropdown-item">💰 ประวัติการเติมเงิน</router-link>
      <router-link to="/order-history" class="dropdown-item">🔄 ประวัติการสั่งซื้อ</router-link>
      <router-link to="/lucky-draw-history" class="dropdown-item">🎁 ประวัติการสุ่มสินค้า</router-link>
      <router-link to="/orders" class="dropdown-item">🧾 รายการสั่งซื้อ</router-link>
      <hr />
      <button class="dropdown-item logout" @click="logout">⏻ ออกจากระบบ</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const username = 'my8uwx_' // แทนด้วย username ที่ได้จาก store หรือ props

const showDropdown = ref(false)

function toggleDropdown() {
  showDropdown.value = !showDropdown.value
}

function logout() {
  // ใส่ logic ลบ token หรือ reset state ตามระบบของคุณ
  alert('ออกจากระบบแล้ว')
  router.push('/login')
}
</script>

<style scoped>
.profile-dropdown {
  position: relative;
  display: flex;
  align-items: center;
  float: right;
}
.profile-header {
  display: flex;
  align-items: center;
  background-color: #4a90e2;
  padding: 6px 10px;
  border-radius: 8px;
  color: white;
  cursor: pointer;
}
.balance {
  margin-right: 8px;
}
.dropdown-button {
  background: none;
  border: none;
  color: white;
  font-weight: bold;
  cursor: pointer;
}
.dropdown-menu {
  position: absolute;
  top: 100%;
  right: 0;
  background-color: #0099ff;
  border-radius: 8px;
  padding: 8px 0;
  margin-top: 6px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  min-width: 220px;
}
.dropdown-item {
  display: block;
  padding: 8px 16px;
  color: white;
  text-decoration: none;
  font-weight: 500;
}
.dropdown-item:hover {
  background-color: #007bce;
}
.logout {
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  color: white;
  padding: 8px 16px;
  font-weight: 500;
  cursor: pointer;
}
.logout:hover {
  background-color: #007bce;
}
</style>
