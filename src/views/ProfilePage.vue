<template>
  <div class="profile-bg">
    <div class="profile-container">
      <div class="profile-card">
        <h2>โปรไฟล์ของฉัน</h2>
        <div v-if="user">
          <form @submit.prevent="updateProfile">
            <label>ชื่อ-นามสกุล</label>
            <input v-model="fullname" type="text" required />
            <label>อีเมล</label>
            <input v-model="email" type="email" required />
            <label>ชื่อผู้ใช้งาน</label>
            <input v-model="username" type="text" required disabled />
            <label>รหัสผ่านใหม่ (ถ้าต้องการเปลี่ยน)</label>
            <input v-model="password" type="password" placeholder="รหัสผ่านใหม่หรือเว้นว่างไว้" />
            <button type="submit">บันทึกการเปลี่ยนแปลง</button>
          </form>
          <button @click="logout" class="logout-btn">ออกจากระบบ</button>
        </div>
        <div v-else>
          <p>กรุณาเข้าสู่ระบบก่อน</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { AuthService } from '@/services/authService'

const router = useRouter()
const route = useRoute()
const user = ref(null)
const fullname = ref('')
const email = ref('')
const username = ref('')
const password = ref('')

function loadUser() {
  // Try AuthService first
  let current = AuthService.getCurrentUser()
  if (!current) {
    // Try Google login (localStorage/sessionStorage 'auth')
    let authData = localStorage.getItem('auth') || sessionStorage.getItem('auth')
    if (authData) {
      try {
        const googleUser = JSON.parse(authData)
        current = {
          fullname: googleUser.username || '',
          email: googleUser.email || '',
          username: googleUser.username || '',
          password: '',
          photo: googleUser.photo || ''
        }
      } catch (e) {
        current = null
      }
    }
  }
  if (current) {
    user.value = current
    fullname.value = current.fullname
    email.value = current.email
    username.value = current.username
  } else {
    user.value = null
    fullname.value = ''
    email.value = ''
    username.value = ''
  }
}

onMounted(loadUser)
watch(() => route.fullPath, loadUser)

function updateProfile() {
  if (!fullname.value || !email.value || !username.value) return
  // Only allow update if not Google login
  if (AuthService.getCurrentUser()) {
    const newProfile = {
      fullname: fullname.value,
      email: email.value,
      username: username.value,
      password: password.value ? password.value : user.value.password
    }
    AuthService.updateProfile(newProfile)
    loadUser()
    alert('บันทึกข้อมูลสำเร็จ')
    password.value = ''
  } else {
    alert('ไม่สามารถแก้ไขโปรไฟล์ Google ได้')
  }
}

function logout() {
  AuthService.logout()
  localStorage.removeItem('auth')
  sessionStorage.removeItem('auth')
  router.push('/login')
}
</script>

<style scoped>
.profile-bg {
  min-height: 100vh;
  background: linear-gradient(120deg, #ff4d4f 0%, #ff7b7b 60%, #ffeaea 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}
.profile-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100vw;
}
.profile-card {
  background: #fff;
  border-radius: 24px;
  box-shadow: 0 8px 32px #ff4d4f33;
  padding: 36px 32px;
  min-width: 320px;
  max-width: 400px;
  width: 100%;
  color: #222;
  font-family: 'Prompt', 'Segoe UI', 'Inter', Arial, sans-serif;
}
.profile-card h2 {
  color: #ff4d4f;
  margin-bottom: 18px;
  font-size: 1.5rem;
  font-weight: bold;
}
.profile-card label {
  display: block;
  margin-top: 12px;
  margin-bottom: 4px;
  color: #222;
  font-weight: 500;
}
.profile-card input {
  width: 100%;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1.5px solid #ffeaea;
  margin-bottom: 8px;
  background: #fff6f6;
  color: #222;
  font-size: 1rem;
  font-family: inherit;
}
.profile-card button {
  width: 100%;
  background: linear-gradient(90deg, #ff4d4f 0%, #ff7b7b 100%);
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 12px 0;
  font-size: 1.08rem;
  font-weight: bold;
  margin-top: 16px;
  cursor: pointer;
  box-shadow: 0 2px 12px #ff4d4f22;
  transition: background 0.2s, box-shadow 0.2s, transform 0.1s;
}
.profile-card button:hover {
  background: linear-gradient(90deg, #ff7b7b 0%, #ff4d4f 100%);
  box-shadow: 0 4px 16px #ff4d4f44;
  transform: translateY(-2px) scale(1.01);
}
.logout-btn {
  background: #fff;
  color: #ff4d4f;
  border: 1.5px solid #ff4d4f;
  margin-top: 10px;
}
.logout-btn:hover {
  background: #ffeaea;
  color: #ff4d4f;
  box-shadow: 0 4px 16px #ff4d4f44;
}
</style>
