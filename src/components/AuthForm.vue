<template>
  <div class="auth-container">
    <div class="auth-bg-circle c1"></div>
    <div class="auth-bg-circle c2"></div>
    <div class="auth-bg-circle c3"></div>
    <div class="auth-left">
      <h2 class="welcome-title">WELCOME</h2>
      <div class="welcome-headline">TO NEXT IT</div>
      <div class="welcome-desc">
      </div>
    </div>
    <div class="auth-right">
      <div class="auth-card">
  <h2 class="form-title" v-if="isLogin">Sign in</h2>
  <h2 class="form-title" v-else>Sign up</h2>
        <form @submit.prevent="isLogin ? handleLogin() : handleRegister()">
          <div class="input-group">
            <label>User Name</label>
            <input v-model="form.username" type="text" required placeholder="User Name" />
          </div>
          <div class="input-group">
            <label>Password</label>
            <div class="password-row">
              <input :type="showPassword ? 'text' : 'password'" v-model="form.password" required placeholder="Password" />
              <button type="button" class="show-btn" @click="showPassword = !showPassword">{{ showPassword ? 'SHOW' : 'HIDE' }}</button>
            </div>
          </div>
          <div v-if="!isLogin" class="input-group">
            <label>Email</label>
            <input v-model="form.email" type="email" required placeholder="Email" />
          </div>
          <div class="options-row">
            <label v-if="isLogin" class="remember-label"><input type="checkbox" v-model="form.remember" /> Remember me</label>
            <a v-if="isLogin" href="#" class="forgot-link" @click.prevent="forgotPassword">Forgot Password?</a>
          </div>
          <button class="main-btn" type="submit">{{ isLogin ? 'Sign in' : 'Sign up' }}</button>
        </form>
        <button class="google-btn" @click="signInWithGoogle">
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" class="google-icon" />
          Sign in with Google
        </button>
        <div class="switch-row">
          <span v-if="isLogin">Don't have an account? <a href="#" @click.prevent="isLogin = false">Sign Up</a></span>
          <span v-else>Already have an account? <a href="#" @click.prevent="isLogin = true">Sign In</a></span>
        </div>
        <div v-if="error" class="error-msg">{{ error }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { auth, provider, signInWithPopup, setPersistence, browserLocalPersistence } from '@/firebase.js'

const isLogin = ref(true)
const showPassword = ref(false)
const error = ref('')
const router = useRouter()
const form = ref({ username: '', password: '', email: '', remember: false })

function handleLogin() {
  error.value = ''
  // Mock login logic (replace with real API)
  if (form.value.username === 'admin' && form.value.password === '1234') {
    if (form.value.remember) {
      localStorage.setItem('auth', JSON.stringify({ username: form.value.username }))
    } else {
      sessionStorage.setItem('auth', JSON.stringify({ username: form.value.username }))
    }
    router.push('/home')
  } else {
    error.value = 'Invalid username or password'
  }
}

function handleRegister() {
  error.value = ''
  // Mock register logic (replace with real API)
  if (form.value.username && form.value.password && form.value.email) {
    localStorage.setItem('user_' + form.value.username, JSON.stringify({
      username: form.value.username,
      password: form.value.password,
      email: form.value.email
    }))
    isLogin.value = true
    error.value = 'Register success! Please sign in.'
  } else {
    error.value = 'Please fill all fields.'
  }
}

function forgotPassword() {
  error.value = 'Please contact admin to reset password.'
}

async function signInWithGoogle() {
  error.value = ''
  try {
    await setPersistence(auth, browserLocalPersistence)
    const result = await signInWithPopup(auth, provider)
    const user = result.user
    localStorage.setItem('auth', JSON.stringify({ username: user.displayName, email: user.email, photo: user.photoURL }))
    router.push('/home')
  } catch (e) {
    error.value = e.message || 'Google sign-in failed'
  }
}
</script>

<style scoped>

@import url('https://fonts.googleapis.com/css2?family=Prompt:wght@400;600;700&family=Kanit:wght@400;700&family=Sarabun:wght@400;700&display=swap');

.auth-container {
  display: flex;
  min-height: 100vh;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background: linear-gradient(120deg, #1976d2 0%, #2196f3 60%, #6dd5ed 100%);
}

/* วงกลมพื้นหลัง */
.auth-bg-circle {
  position: absolute;
  border-radius: 50%;
  filter: blur(2px);
  opacity: 0.22;
  z-index: 0;
  pointer-events: none;
}
.auth-bg-circle.c1 {
  width: 520px;
  height: 520px;
  left: -180px;
  top: -120px;
  background: radial-gradient(circle, #fff 0%, #1976d2 80%);
}
.auth-bg-circle.c2 {
  width: 340px;
  height: 340px;
  right: -120px;
  top: 80px;
  background: radial-gradient(circle, #fff 0%, #2196f3 80%);
}
.auth-bg-circle.c3 {
  width: 220px;
  height: 220px;
  left: 40vw;
  bottom: -80px;
  background: radial-gradient(circle, #fff 0%, #6dd5ed 80%);
}
.auth-left {
  flex: 1.2;
  color: #fff;
  font-family: 'Prompt', 'Kanit', 'Sarabun', Arial, sans-serif;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: 60px 48px 60px 80px;
  min-width: 340px;
  position: relative;
  z-index: 1;
}
.welcome-title {
  font-size: 2.5rem;
  font-weight: 800;
  letter-spacing: 1px;
  margin-bottom: 10px;
}
.welcome-headline {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 18px;
  letter-spacing: 0.5px;
}
.welcome-desc {
  font-size: 1.05rem;
  color: #e3eaf3;
  max-width: 420px;
  line-height: 1.7;
}
.auth-right {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1;
}
.auth-card {
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 8px 32px #0002;
  padding: 38px 32px 32px 32px;
  min-width: 340px;
  max-width: 370px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  color: #222;
  font-family: 'Prompt', 'Kanit', 'Sarabun', Arial, sans-serif;
}
.form-title {
  font-size: 2rem;
  font-weight: 700;
  color: #222;
  margin-bottom: 18px;
  text-align: left;
  font-family: 'Prompt', 'Kanit', 'Sarabun', Arial, sans-serif;
}
.input-group {
  margin-bottom: 18px;
  display: flex;
  flex-direction: column;
}
.input-group label {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 6px;
  color: #222;
  font-family: 'Prompt', 'Kanit', 'Sarabun', Arial, sans-serif;
}
.input-group input {
  padding: 10px 12px;
  border-radius: 8px;
  border: 1.5px solid #b3c6e0;
  font-size: 1rem;
  outline: none;
  background: #f7faff;
  transition: border 0.2s;
  color: #222;
  font-family: 'Prompt', 'Kanit', 'Sarabun', Arial, sans-serif;
}
.input-group input:focus {
  border: 1.5px solid #1976d2;
}
.password-row {
  display: flex;
  align-items: center;
  position: relative;
}
.password-row input {
  flex: 1;
}
.show-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #1976d2;
  font-weight: 600;
  cursor: pointer;
  font-size: 0.95rem;
  padding: 0 4px;
}
.options-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
  font-size: 0.95rem;
}
.remember-label {
  color: #1976d2;
  font-weight: 500;
}
.forgot-link {
  color: #1976d2;
  text-decoration: underline;
  font-weight: 500;
  cursor: pointer;
}
.main-btn {
  width: 100%;
  background: #1976d2;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 12px 0;
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 12px;
  cursor: pointer;
  transition: background 0.2s;
  box-shadow: 0 2px 8px #1976d2aa;
  font-family: 'Prompt', 'Kanit', 'Sarabun', Arial, sans-serif;
}
.main-btn:hover {
  background: #125ea7;
}
.google-btn {
  width: 100%;
  background: #fff;
  color: #1976d2;
  border: 1.5px solid #1976d2;
  border-radius: 8px;
  padding: 10px 0;
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: background 0.18s, border 0.18s;
  font-family: 'Prompt', 'Kanit', 'Sarabun', Arial, sans-serif;
}
.google-btn:hover {
  background: #e3eaf3;
  border: 1.5px solid #125ea7;
}
.google-icon {
  width: 22px;
  height: 22px;
}
.switch-row {
  text-align: center;
  margin-top: 8px;
  font-size: 0.97rem;
  color: #222;
  font-family: 'Prompt', 'Kanit', 'Sarabun', Arial, sans-serif;
}
.switch-row a {
  color: #1976d2;
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
  font-family: 'Prompt', 'Kanit', 'Sarabun', Arial, sans-serif;
}
.error-msg {
  color: #d32f2f;
  background: #ffeaea;
  border-radius: 6px;
  padding: 8px 12px;
  margin-top: 10px;
  text-align: center;
  font-size: 0.98rem;
  font-family: 'Prompt', 'Kanit', 'Sarabun', Arial, sans-serif;
}
@media (max-width: 1100px) {
  .auth-left {
    padding: 40px 16px 40px 16px;
    min-width: 0;
  }
}
@media (max-width: 900px) {
  .auth-container {
    flex-direction: column;
  }
  .auth-left, .auth-right {
    flex: unset;
    width: 100%;
    padding: 24px 0;
    min-width: 0;
  }
  .auth-card {
    min-width: 90vw;
    max-width: 98vw;
    padding: 32px 10px;
  }
}
</style>
