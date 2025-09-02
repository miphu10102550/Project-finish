<template>
  <div class="reset-bg">
    <div class="reset-card">
      <img src="@/image/1.png" alt="Reset Image" class="reset-image">
      <h1>
        <span class="reset-title">Reset Password</span>
        <span class="reset-title-blue"> – ลืมรหัสผ่าน</span>
      </h1>
      <div class="login-row">
        <span>นึก​รหัสผ่านออกแล้ว?</span>
        <router-link to="/login" class="btn-link">เข้าสู่ระบบ</router-link>
      </div>
      <label>อีเมล</label>
      <input
        v-model="email"
        type="email"
        class="input"
        placeholder="อีเมลที่ใช้ในการสมัครสมาชิกของคุณ"
      />
      <button class="reset-btn" @click="submit">ส่งรหัสยืนยัน</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const email = ref('')
function submit() {
  alert('ส่งรหัสยืนยันไปที่ ' + email.value)
}
</script>

<style scoped>
.reset-image {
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

.reset-image:hover {
  transform: scale(1.2); /* เพิ่มขนาดรูปขึ้น 20% เมื่อ hover */
}
.reset-bg {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #18191a;
}
.reset-card {
  background: #23242a;
  border-radius: 16px;
  padding: 24px 18px 18px 18px;
  max-width: 420px;
  width: 100%;
  color: #fff;
  box-shadow: 0 4px 32px #0006;
}
.reset-title {
  color: #38a1f7;
  font-weight: bold;
  font-size: 2rem;
}
.reset-title-blue {
  color: #38a1f7;
  font-weight: bold;
}
.login-row {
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
.reset-btn {
  width: 100%;
  background: #3880ff;
  color: #fff;
  border: 2px solid #3880ff;
  border-radius: 8px;
  padding: 12px 0;
  font-size: 1.1rem;
  font-weight: bold;
  margin-bottom: 8px;
  cursor: pointer;
  transition: background 0.2s, border 0.2s;
}
.reset-btn:hover {
  background: #4ec948;
  border-color: #4ec948;
}
</style>