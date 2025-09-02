<template>
  <div class="register-card">
    <img src="@/image/1.png" alt="Register Image" class="register-image">
    <h1><span class="register-title">REGISTER</span> – <span class="register-title-blue">สมัครสมาชิก</span></h1>
    <div class="login-row">
      <span>มีบัญชีอยู่แล้ว?</span>
      <router-link to="/login" class="btn-link">เข้าสู่ระบบ</router-link>
    </div>
    
    <label>ชื่อผู้ใช้งาน</label>
    <input v-model="username" type="text" class="input" placeholder="ชื่อผู้ใช้งาน" />

    <label>อีเมล</label>
    <input v-model="email" type="email" class="input" placeholder="อีเมล" />

    <label>รหัสผ่าน</label>
    <div class="password-row">
      <input :type="showPassword ? 'text' : 'password'" v-model="password" class="input" placeholder="รหัสผ่าน" />
      <button class="icon-btn" @click="showPassword = !showPassword">
        <span v-if="showPassword">🙈</span>
        <span v-else>👁️</span>
      </button>
    </div>

    <label>ยืนยันรหัสผ่าน</label>
    <div class="password-row">
      <input :type="showConfirmPassword ? 'text' : 'password'" v-model="confirmPassword" class="input" placeholder="ยืนยันรหัสผ่าน" />
      <button class="icon-btn" @click="showConfirmPassword = !showConfirmPassword">
        <span v-if="showConfirmPassword">🙈</span>
        <span v-else>👁️</span>
      </button>
    </div>

    <div class="terms-row">
      <input type="checkbox" id="terms" v-model="acceptTerms" />
      <label for="terms">ฉันยอมรับ <a href="#" class="terms-link">เงื่อนไขการใช้งาน</a> และ <a href="#" class="terms-link">นโยบายความเป็นส่วนตัว</a></label>
    </div>
    
    <button class="register-btn" @click="register" :disabled="!canRegister">สมัครสมาชิก</button>
    <div class="divider">
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const username = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const acceptTerms = ref(false)
const router = useRouter()

const canRegister = computed(() => {
  return username.value && 
         email.value && 
         password.value && 
         confirmPassword.value && 
         password.value === confirmPassword.value && 
         acceptTerms.value
})

function register() {
  if (canRegister.value) {
    // ตัวอย่าง: ส่งข้อมูลการสมัคร
    console.log('Registration data:', {
      username: username.value,
      email: email.value,
      password: password.value
    })
    // สมมุติสมัครสำเร็จ
    router.push('/login')
  }
}
</script>

<style scoped>
.register-image {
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

.register-image:hover {
  transform: scale(1.2); /* เพิ่มขนาดรูปขึ้น 20% เมื่อ hover */
}

.register-card {
  background: #23242a;
  border-radius: 16px;
  padding: 32px 24px 24px 24px;
  max-width: 420px;
  margin: 32px auto;
  color: #fff;
  box-shadow: 0 4px 32px #0006;
}

.register-title {
  color: #38a1f7;
  font-weight: bold;
  font-size: 2rem;
}

.register-title-blue {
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

.terms-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 18px;
  font-size: 0.9rem;
}

.terms-row label {
  line-height: 1.4;
}

.terms-link {
  color: #38a1f7;
  text-decoration: none;
}

.terms-link:hover {
  text-decoration: underline;
}

.register-btn {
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
  transition: background 0.2s, border 0.2s, opacity 0.2s;
}

.register-btn:hover:not(:disabled) {
  background: #4ec948;
  border-color: #4ec948;
}

.register-btn:disabled {
  background: #555;
  border-color: #555;
  cursor: not-allowed;
  opacity: 0.6;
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
</style>