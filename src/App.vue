<template>
  <nav class="top-navbar" v-if="$route.path !== '/home' && $route.path !== '/'">
    <div class="nav-section nav-left">
      <router-link to="/home" class="logo-link">
        <img src="@/image/logo-transparent.png" alt="Logo" class="logo-img" />
      </router-link>
    </div>
    <div class="nav-section nav-center">
      <router-link to="/home" class="nav-btn active">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9,22 9,12 15,12 15,22"/>
        </svg>
        <span class="nav-text">หน้าหลัก</span>
      </router-link>
      <router-link to="/info" class="nav-btn">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="8" cy="21" r="1"/>
          <circle cx="19" cy="21" r="1"/>
          <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57L23 6H6"/>
        </svg>
        <span class="nav-text">สินค้าทั่วไป</span>
      </router-link>
      <router-link to="/contact" class="nav-btn">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
        <span class="nav-text">ติดต่อเรา</span>
      </router-link>
    </div>
    <div class="nav-section nav-right">
      <router-link to="/login" class="nav-btn login-btn">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
          <polyline points="10,17 15,12 10,7"/>
          <line x1="15" y1="12" x2="3" y2="12"/>
        </svg>
        <span class="nav-text">เข้าสู่ระบบ</span>
      </router-link>
      <router-link to="/register" class="nav-btn register-btn">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <line x1="19" y1="8" x2="19" y2="14"/>
          <line x1="22" y1="11" x2="16" y2="11"/>
        </svg>
        <span class="nav-text">สมัครสมาชิก</span>
      </router-link>
    </div>
  </nav>
  <router-view />
</template>

<style scoped>
.top-navbar {
  display: flex;
  align-items: center;
  background: #161616;
  border-radius: 20px;
  border: 1.5px solid #fff2;
  padding: 10px 24px;
  margin: 16px 0 0 0;
  box-shadow: 0 2px 16px #0006;
  gap: 24px;
}

.nav-section {
  display: flex;
  align-items: center;
  gap: 16px;
}

.nav-left {
  margin-right: 16px;
}

.logo-link {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  width: 60px;
}

.logo-img {
  height: 28px;
  width: auto;
  object-fit: contain;
}

.nav-center {
  flex: 1;
  gap: 12px;
}

.nav-right {
  gap: 16px;
}

.nav-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #181818;
  color: #fff;
  border-radius: 12px;
  padding: 6px 14px; /* ปรับขนาดปุ่ม */
  font-weight: 700;
  font-size: 0.93rem;   /* ปรับขนาดตัวอักษร */
  text-decoration: none;
  border: 1.5px solid #fff2;
  transition: all 0.18s;
  box-shadow: none;
  position: relative;
  min-width: 0;
}

.nav-btn .icon {
  width: 16px;   /* ปรับขนาดไอคอน */
  height: 16px;
  stroke: currentColor;
  margin-right: 8px;
}

.nav-btn .nav-text {
  white-space: nowrap;
  font-weight: 700;
  letter-spacing: 0.2px;
}

.nav-btn.active {
  background: linear-gradient(90deg, #ff2e4d 0%, #ff5a36 100%);
  color: #fff;
  border-color: #ff5a36;
  box-shadow: 0 4px 16px #ff2e4d44;
}

.nav-btn:not(.active):hover {
  background: #232323;
  border-color: #ff5a36;
  color: #fff;
}

.login-btn {
  background: linear-gradient(90deg, #ff2e4d 0%, #ff5a36 100%) !important;
  color: #fff !important;
  border-color: #ff5a36 !important;
}

.login-btn:hover {
  background: linear-gradient(90deg, #ff5a36 0%, #ff2e4d 100%) !important;
}

.register-btn {
  background: #232323 !important;
  color: #bdbdbd !important;
  border: 1.5px solid #fff3 !important;
  opacity: 1;
}

.register-btn:hover {
  background: #ff2e4d !important;
  color: #fff !important;
  border-color: #ff5a36 !important;
}

@media (max-width: 900px) {
  .top-navbar {
    flex-direction: column;
    gap: 12px;
    padding: 10px 8px;
  }
  .nav-section {
    gap: 8px;
  }
  .nav-btn {
    padding: 8px 12px;
    font-size: 0.95rem;
  }
  .logo-img {
    height: 22px;
  }
}
</style>