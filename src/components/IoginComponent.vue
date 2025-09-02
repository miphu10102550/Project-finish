<template>
  <div class="login-card">
    <img src="@/image/1.png" alt="Login Image" class="login-image">
    <h1><span class="login-title">LOGIN</span> – <span class="login-title-blue">เข้าสู่ระบบ</span></h1>
    <div class="register-row">
      <span>หรือยังไม่มีบัญชีเลย?</span>
      <router-link to="/register" class="btn-link">สร้างบัญชี</router-link>
    </div>
    <label>ชื่อผู้ใช้งาน</label>
    <input v-model="username" type="text" class="input" placeholder="ชื่อผู้ใช้งาน" />

    <label>รหัสผ่าน</label>
    <div class="password-row">
      <input :type="showPassword ? 'text' : 'password'" v-model="password" class="input" placeholder="รหัสผ่าน" />
      <button class="icon-btn" @click="showPassword = !showPassword">
        <span v-if="showPassword">🙈</span>
        <span v-else>👁️</span>
      </button>
    </div>

    <div class="forgot-row">
      <router-link to="/reset-password" class="btn-link">ลืมรหัสผ่าน</router-link>
      <span>หรือเปล่า?</span>
    </div>
    <div class="remember-row">
      <input type="checkbox" id="remember" v-model="remember" />
      <label for="remember">จดจำการเข้าสู่ระบบ</label>
    </div>
    <button class="login-btn" @click="login">เข้าสู่ระบบ</button>
    <div class="divider">
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const username = ref('')
const password = ref('')
const showPassword = ref(false)
const remember = ref(false)
const router = useRouter()

function login() {
  // ตัวอย่าง: ตรวจสอบ username/password
  if (username.value && password.value) {
    // สมมุติ login สำเร็จ
    router.push('/profile')
  }
}
</script>

<style scoped>
.login-image {
  position: absolute;
  left: 8%;
  top: 50%;
  transform: translateY(-50%);
  width: 15%;
  height: auto;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0% {
    transform: translateY(-50%) scale(1);
  }
  50% {
    transform: translateY(-40%) scale(1.1);
  }
  100% {
    transform: translateY(-50%) scale(1);
  }
}

.login-image:hover {
  transform: scale(1.2); /* เพิ่มขนาดรูปขึ้น 20% เมื่อ hover */
}
.login-card {
  background: #23242a;
  border-radius: 16px;
  padding: 32px 24px 24px 24px;
  max-width: 420px;
  margin: 32px auto;
  color: #fff;
  box-shadow: 0 4px 32px #0006;
}
.login-title {
  color: #38a1f7;
  font-weight: bold;
  font-size: 2rem;
}
.login-title-blue {
  color: #38a1f7;
  font-weight: bold;
}
.register-row {
  margin: 12px 0 8px 0;
  display: flex;
  align-items: center;
  gap: 8px;
}
.btn-link {
  background: #3880ff;
  color: #fff;
  border-radius: 6px;
  padding: 4px 16px;
  text-decoration: none;
  font-weight: bold;
  margin-left: 6px;
  transition: background 0.2s;
}
.btn-link:hover {
  background: #4ec948;
}
.input {
  width: 100%;
  padding: 10px 12px;
  border-radius: 6px;
  border: none;
  margin: 8px 0 16px 0;
  background: #181a1b;
  color: #fff;
  font-size: 1rem;
}
.password-row {
  display: flex;
  align-items: center;
}
.icon-btn {
  background: none;
  border: none;
  color: #aaa;
  font-size: 1.2rem;
  margin-left: -36px;
  cursor: pointer;
}
.forgot-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.remember-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 18px;
}
.login-btn {
  width: 100%;
  background: #3880ff;
  color: #fff;
  border: 2px solid #3880ff;
  border-radius: 8px;
  padding: 12px 0;
  font-size: 1.1rem;
  font-weight: bold;
  margin-bottom: 18px;
  cursor: pointer;
  transition: background 0.2s, border 0.2s;
}
.login-btn:hover {
  background: #4ec948;
  border-color: #4ec948;
}
.divider {
  display: flex;
  align-items: center;
  text-align: center;
  margin: 18px 0 12px 0;
}
.divider::before, .divider::after {
  content: "";
  flex: 1;
  border-bottom: 2px solid #444;
}
.divider:not(:empty)::before {
  margin-right: .75em;
}
.divider:not(:empty)::after {
  margin-left: .75em;
}
.discord-btn {
  width: 100%;
  background: #7289da;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px 0;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
.discord-btn:hover {
  background: #5b6eae;
}
.discord-icon {
  font-size: 1.3em;
}
</style>