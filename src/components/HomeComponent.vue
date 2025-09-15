<template>
  <div>
    <nav class="top-navbar red-theme">
      <div class="nav-container">
        <!-- โลโก้ -->
        <div class="nav-section nav-left">
          <router-link to="/" class="logo-link">
            <img src="@/image/logo-transparent.png" class="logo-img" alt="logo" />
          </router-link>
        </div>
        
        <!-- เมนู -->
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
        
        <!-- ปุ่มขวา -->
        <div class="nav-section nav-right">
          <router-link to="/cart" class="nav-btn">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="9" cy="21" r="1"/>
              <circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            <span class="nav-text">ตะกร้าสินค้า</span>
          </router-link>
          <template v-if="isLoggedIn">
            <router-link to="/profile" class="nav-btn profile-btn">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="8" r="4"/>
                <path d="M4 20v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2"/>
              </svg>
              <span class="nav-text">โปรไฟล์</span>
            </router-link>
            <button class="nav-btn logout-btn" @click="logout">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
                <polyline points="10,17 15,12 10,7"/>
                <line x1="15" y1="12" x2="3" y2="12"/>
              </svg>
              <span class="nav-text">ออกจากระบบ</span>
            </button>
          </template>
          <template v-else>
            <router-link to="/login" class="nav-btn login-btn">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
                <polyline points="10,17 15,12 10,7"/>
                <line x1="15" y1="12" x2="3" y2="12"/>
              </svg>
              <span class="nav-text">เข้าสู่ระบบ</span>
            </router-link>
          </template>
        </div>
      </div>
    </nav>
    <main>
      <div class="banner-container">
        <img src="@/image/4.png" alt="Next IT Banner" class="main-banner" />
      </div>
      <slot />
    </main>
  <div class="news-header">
    <div class="news-icon-box">
  <svg class="news-icon" viewBox="0 0 24 24" fill="none" stroke="#f32121" stroke-width="1.5">
    <path stroke-linecap="round" stroke-linejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 1 1 0-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 0 1-1.44-4.282m3.102.069a18.03 18.03 0 0 1-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 0 1 8.835 2.535M10.34 6.66a23.847 23.847 0 0 0 8.835-2.535m0 0A23.74 23.74 0 0 0 18.795 3m.38 1.125a23.91 23.91 0 0 1 1.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 0 0 1.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 0 1 0 3.46" />
  </svg>
</div>
  <div>
   <div class="news-text-box">
  <div class="news-title">ข่าวสารและอัพเดต</div>
  <div class="news-subtitle">News & Updates</div>
</div>
  </div>
</div>
<div class="news-content-row">
    <div class="news-icon-box">
      <svg class="news-icon" viewBox="0 0 24 24" fill="none" stroke="#f32121" stroke-width="1.5">
        <path stroke-linecap="round" stroke-linejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 1 1 0-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 0 1-1.44-4.282m3.102.069a18.03 18.03 0 0 1-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 0 1 8.835 2.535M10.34 6.66a23.847 23.847 0 0 0 8.835-2.535m0 0A23.74 23.74 0 0 0 18.795 3m.38 1.125a23.91 23.91 0 0 1 1.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 0 0 1.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 0 1 0 3.46" />
      </svg>
    </div>
    <div>
      <div class="news-head"><b>Next IT</b></div>
      <div class="news-detail">ยินดีต้อนรับเข้าสู่เว็บไซต์สำหรับสินค้าของ Next IT 24/7</div>
      <div class="news-date">01/08/2025 00:00 น.</div>
    </div>
  </div>
  <div class="quick-link-row">
  <router-link to="/info" class="quick-link-card">
    <img src="@/image/5-transparent.png" alt="สินค้าทั้งหมด" class="quick-link-img" />
  </router-link>
  <router-link to="/cart" class="quick-link-card">
    <img src="@/image/8-transparent.png" alt="สคริปต์แนะนำ" class="quick-link-img" />
  </router-link>
  <router-link to="/contact" class="quick-link-card">
    <img src="@/image/6-transparent.png" alt="Discord" class="quick-link-img" />
  </router-link>
</div>
<div class="category-header">
  <div class="category-header-title">หมวดหมู่แนะนำ</div>
  <div class="category-header-subtitle">Category Recommended</div>
</div>
<div class="category-row">
  <div class="category-card-group">
    <div class="category-card-inner">
      <img src="@/image/9.png" alt="Maru Hub" class="category-img" />
      <div class="category-info">
        <div class="category-title">คอมประกอบ</div>
        <div class="category-desc">มีสินค้าทั้งหมด 3 ชิ้น</div>
        <router-link to="/info" class="category-btn">
          ดูสินค้าในหมวดหมู่ทั้งหมด
        </router-link>
      </div>
    </div>
    <div class="category-card-inner">
      <img src="@/image/10.png" alt="Pc Executor" class="category-img" />
      <div class="category-info">
        <div class="category-title">สินค้าไอที</div>
        <div class="category-desc">มีสินค้าทั้งหมด 2 ชิ้น</div>
        <router-link to="/info" class="category-btn">
          ดูสินค้าในหมวดหมู่ทั้งหมด
        </router-link>
      </div>
    </div>
  </div>
</div>
<div class="category-header">
  <div class="category-header-title">สินค้าแนะนำ</div>
  <div class="category-header-subtitle">Product Recommended</div>
</div>
<div class="product-recommend-row">
  <div class="product-card">
    <div class="product-img-wrap">
      <img src="@/image/pm-10.png" alt="Maru Hub Mobile" class="product-img" />
      <div class="product-badge">PC</div>
    </div>
    <div class="product-info">
      <div class="product-stock">
        <span class="stock-label">สต็อก</span> / เหลือ <b>2</b> ชิ้น
      </div>
      <div class="product-title">คอมประกอบ Next IT : Computer Set intel i5 13500 ไม่มีการ์ดจอแยก POWER 600W 80+ White <span class="product-type">[ คอมประกอบ]</span></div>
      <div class="product-price">18,900.-</div>
     <router-link to="/product1" class="product-btn" target="_blank">
  <svg width="22" height="22" fill="none" stroke="#fff" stroke-width="2" style="vertical-align:middle;margin-right:6px;">
    <path d="M6 6h15M6 12h15M6 18h15M3 6v12"/>
  </svg>
  สั่งซื้อตอนนี้เลย
</router-link>
    </div>
  </div>
  <div class="product-card">
    <div class="product-img-wrap">
      <img src="@/image/13.png" alt="Maru Hub Mobile" class="product-img" />
      <div class="product-badge">PC</div>
    </div>
    <div class="product-info">
      <div class="product-stock">
        <span class="stock-label">สต็อก</span> / เหลือ <b>1</b> ชิ้น
      </div>
      <div class="product-title">คอมประกอบ Next IT : Computer Set Intel Core i3-13100F (Gen 13) GPU NVIDIA GeForce RTX 3070 8GB 650W 80+ Bronze <span class="product-type"><br>[ คอมประกอบ ]</span></div>
      <div class="product-price">23,000.-</div>
      <router-link to="/product2" class="product-btn" target="_blank">
  <svg width="22" height="22" fill="none" stroke="#fff" stroke-width="2" style="vertical-align:middle;margin-right:6px;">
    <path d="M6 6h15M6 12h15M6 18h15M3 6v12"/>
  </svg>
  สั่งซื้อตอนนี้เลย
</router-link>
    </div>
  </div>
  <div class="product-card">
    <div class="product-img-wrap">
      <img src="@/image/12.png" alt="Maru Hub PC" class="product-img" />
      <div class="product-badge">PC</div>
    </div>
    <div class="product-info">
      <div class="product-stock">
        <span class="stock-label">สต็อก</span> / เหลือ <b>3</b> ชิ้น
      </div>
      <div class="product-title">คอมประกอบ Next IT : Computer Set intel Intel Core i3-13100F (Gen 13) GPU NVIDIA GeForce RTX 3060 12GB POWER 650W 80+ Bronze<span class="product-type"> [ คอมประกอบ ]</span></div>
      <div class="product-price">17,400.-</div>
      <router-link to="/product3" class="product-btn" target="_blank">
  <svg width="22" height="22" fill="none" stroke="#fff" stroke-width="2" style="vertical-align:middle;margin-right:6px;">
    <path d="M6 6h15M6 12h15M6 18h15M3 6v12"/>
  </svg>
  สั่งซื้อตอนนี้เลย
</router-link>
    </div>
  </div>
  <div class="product-card">
    <div class="product-img-wrap">
      <img src="@/image/14.png" alt="โปรโมชั่น 8.8" class="product-img" />
      <div class="product-badge">PC</div>
    </div>
    <div class="product-info">
      <div class="product-stock">
        <span class="stock-label">สต็อก</span> / เหลือ <b>29</b> ชิ้น
      </div>
      <div class="product-title">โปรโมชั่น 8.8 <span class="product-type">[ อุปกรณ์ IT ]</span></div>
      <div class="product-price">359. และ 559. บาท</div>
      <router-link to="/product4" class="product-btn" target="_blank">
  <svg width="22" height="22" fill="none" stroke="#fff" stroke-width="2" style="vertical-align:middle;margin-right:6px;">
    <path d="M6 6h15M6 12h15M6 18h15M3 6v12"/>
  </svg>
  สั่งซื้อตอนนี้เลย
</router-link>
    </div>
  </div>
  <div class="product-card">
    <div class="product-img-wrap">
      <img src="@/image/15.png" alt="โปรโมชั่น Mouse" class="product-img" />
      <div class="product-badge">PC</div>
    </div>
    <div class="product-info">
      <div class="product-stock">
        <span class="stock-label">สต็อก</span> / เหลือ <b>6</b> ชิ้น
      </div>
      <div class="product-title">โปรโมชั่น Mouse <span class="product-type">[ อุปกรณ์ IT ]</span></div>
      <div class="product-price">490.- บาท</div>
      <router-link to="/product5" class="product-btn" target="_blank">
  <svg width="22" height="22" fill="none" stroke="#fff" stroke-width="2" style="vertical-align:middle;margin-right:6px;">
    <path d="M6 6h15M6 12h15M6 18h15M3 6v12"/>
  </svg>
  สั่งซื้อตอนนี้เลย
</router-link>
    </div>
  </div>
</div>
</div>
</template>

<script>
import { AuthService } from '@/services/authService'
export default {
  name: 'FixedRedNavbar',
  data() {
    return {
      isLoggedIn: false
    }
  },
  mounted() {
    // Animation
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach((btn, index) => {
      setTimeout(() => {
        btn.style.opacity = '1';
        btn.style.transform = 'translateY(0)';
      }, index * 50);
    });
    this.checkLoginState();
    window.addEventListener('storage', this.syncLoginState);
  },
  beforeUnmount() {
    window.removeEventListener('storage', this.syncLoginState);
  },
  methods: {
    logout() {
      // Remove both AuthService and Google login
      AuthService.logout();
      localStorage.removeItem('auth');
      sessionStorage.removeItem('auth');
      this.isLoggedIn = false;
      window.location.reload();
    },
    syncLoginState() {
      this.checkLoginState();
    },
    checkLoginState() {
      // Check both AuthService and Google login
      const localAuth = localStorage.getItem('auth');
      const sessionAuth = sessionStorage.getItem('auth');
      this.isLoggedIn = AuthService.isLoggedIn() || !!localAuth || !!sessionAuth;
    }
  }
}
</script>

<style scoped>
/* Reset และ Base Styles */
* {
  box-sizing: border-box;
}

/* Top Navbar */
.top-navbar {
  position: relative;
  width: 100%;
  z-index: 1000;
}

.top-navbar.red-theme {
  background: #111; /* เปลี่ยนเป็นดำสนิท */
  border-radius: 16px;
  border: 1.5px solid #fff9;
  margin: 10px 0 0 0;
  box-shadow: 0 4px 24px rgba(244, 67, 54, 0.10);
  backdrop-filter: blur(8px);
  padding: 0;
}

/* Navigation Container */
.nav-container {
  display: flex;
  justify-content: flex-start; /* เดิมคือ space-between */
  align-items: center;
  padding: 6px 16px;
  max-width: 1400px;
  margin: 0 auto;
  gap: 10px;
  min-height: 0;
}

/* Navigation Sections */
.nav-section {
  display: flex;
  align-items: center;
}

.nav-left {
  flex-shrink: 0;
}

.nav-center {
  flex: unset;
  justify-content: flex-start;
  gap: 8px;
}

.nav-right {
  flex-shrink: 0;
  gap: 8px;
  margin-left: auto; /* เพิ่มบรรทัดนี้ */
}
/* Logo Styles */
.logo-link {
  display: block;
  transition: transform 0.3s ease;
}

.logo-link:hover {
  transform: scale(1.05);
}

.logo-img {
  height: 60px;
  width: auto;
  filter: drop-shadow(0 2px 8px rgba(33, 150, 243, 0.6));
  transition: filter 0.3s ease;
}

.logo-img:hover {
  filter: drop-shadow(0 4px 12px rgba(33, 150, 243, 0.8));
}

/* Navigation Buttons */
.nav-btn {
display: flex;
  align-items: center;
  gap: 6px;
  background: #181818;
  color: #fff;
  border-radius: 12px;
  padding: 6px 14px;      /* ปรับขนาดปุ่มให้เล็กลง */
  font-weight: 700;
  font-size: 0.93rem;     /* ปรับขนาดตัวอักษร */
  text-decoration: none;
  border: 1.5px solid #fff2;
  box-shadow: none;
  opacity: 1;
  transform: none;
  transition: all 0.2s;
  min-width: 0;
}

/* Button Icons */
.nav-btn .icon {
  width: 16px;
  height: 16px;
  stroke: currentColor;
  margin-right: 6px;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

/* Button Text */
.nav-btn .nav-text {
  white-space: nowrap;
  letter-spacing: 0.3px;
  font-weight: 600;
}

/* Button Hover States */
.nav-btn:hover {
 background: linear-gradient(90deg, #ff1744 0%, #ff5252 100%);
  color: #fff;
  border-color: #ff5252;
}

.nav-btn:hover .icon {
  transform: scale(1.1) rotate(5deg);
}

/* Active Button */
.nav-btn.active {
  background: linear-gradient(135deg, #ff1744 0%, #ff5252 100%);
  box-shadow: 
    0 4px 16px rgba(255, 23, 68, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.3);
}

.nav-btn.active .icon {
  animation: activeIconPulse 2s infinite ease-in-out;
}

@keyframes activeIconPulse {
  0%, 100% { 
    transform: scale(1);
    opacity: 1;
  }
  50% { 
    transform: scale(1.1);
    opacity: 0.8;
  }
}
.news-head {
  font-size: 1.25rem;
  font-weight: 700;
  color: #f32121;
  font-family: 'Prompt', 'Sarabun', 'Segoe UI', 'Tahoma', 'Geneva', 'sans-serif';
  letter-spacing: 0.3px;
}

.news-detail {
  font-size: 1.05rem;
  color: #fff;
  opacity: 0.95;
  font-family: 'Prompt', 'Sarabun', 'Segoe UI', 'Tahoma', 'Geneva', 'sans-serif';
}

.news-date {
  font-size: 0.95rem;
  color: #b0bec5;
  margin-top: 6px;
  font-family: 'Prompt', 'Sarabun', 'Segoe UI', 'Tahoma', 'Geneva', 'sans-serif';
}
/* Special Button Styles */
.login-btn {
   background: linear-gradient(90deg, #ff1744 0%, #ff5252 100%) !important;
  color: #fff !important;
  border-color: #ff5252 !important;
}

.login-btn:hover {
  background: linear-gradient(135deg, #ff1744 0%, #d32f2f 100%) !important;
  box-shadow: 
    0 6px 20px rgba(183, 28, 28, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.register-btn {
  background: #222 !important;
  color: #bbb !important;
  border: 1.5px solid #fff4 !important;
  font-weight: 700;
  opacity: 0.7;
}

.register-btn:hover {
  background: #b71c1c !important;
  color: #fff !important;
  border-color: #ff1744 !important;
  box-shadow: 
    0 6px 20px rgba(183, 28, 28, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.register-btn .icon {
  stroke: currentColor;
}

/* Ripple Effect */
.nav-btn::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transform: translate(-50%, -50%);
  transition: all 0.5s ease;
  z-index: 0;
}

.nav-btn:active::before {
  width: 300px;
  height: 300px;
  opacity: 0;
}

.nav-btn > * {
  position: relative;
  z-index: 1;
}

/* Banner Section */
.banner-container {
  padding: 20px;
  display: flex;
  justify-content: center;
}

.main-banner {
  width: 100%;
  max-width: 1200px;
  height: auto;
  border-radius: 16px;
  box-shadow: 
    0 8px 32px rgba(33, 150, 243, 0.15),
    0 4px 16px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.main-banner:hover {
  transform: translateY(-4px);
  box-shadow: 
    0 12px 40px rgba(33, 150, 243, 0.2),
    0 8px 24px rgba(0, 0, 0, 0.15);
}

/* Responsive Design */
@media (max-width: 1200px) {
  .nav-container {
    padding: 12px 20px;
  }
  
  .nav-btn {
    padding: 8px 16px;
    font-size: 0.9rem;
  }
}

@media (max-width: 900px) {
  .nav-container {
    flex-direction: column;
    gap: 15px;
    padding: 15px 20px;
  }
  
  .nav-section {
    justify-content: center;
  }
  
  .nav-center {
    order: 1;
    flex-wrap: wrap;
    gap: 8px;
  }
  
  .nav-left {
    order: 0;
  }
  
  .nav-right {
    order: 2;
  }
  
  .logo-img {
    height: 32px;
  }
}
.nav-btn {
    padding: 6px 10px;
    font-size: 0.9rem;
  }
  .nav-btn .icon {
    width: 15px;
    height: 15px;
    margin-right: 5px;
  }

@media (max-width: 600px) {
  .nav-container {
    padding: 10px 15px;
  }
  
  .nav-btn {
    padding: 5px 8px;
    font-size: 0.85rem;
  }
  
  .nav-btn .icon {
    width: 14px;
    height: 14px;
    margin-right: 4px;
  }
  
  .logo-img {
    height: 28px;
  }
  
  .banner-container {
    padding: 15px;
  }
  
  .main-banner {
    border-radius: 12px;
  }
}

@media (max-width: 480px) {
  .nav-btn .nav-text {
    display: none;
  }
  
  .nav-btn {
    padding: 8px;
    min-width: 44px;
    justify-content: center;
  }
  
  .nav-btn .icon {
    margin-right: 0;
    width: 20px;
    height: 20px;
  }
  
  .nav-center {
    gap: 6px;
  }
  
  .nav-right {
    gap: 6px;
  }
}

/* Accessibility */
.nav-btn:focus {
  outline: 2px solid rgba(255, 255, 255, 0.8);
  outline-offset: 2px;
}

.nav-btn:focus:not(:focus-visible) {
  outline: none;
}

/* Performance Optimizations */
.nav-btn {
  will-change: transform;
}

.logo-img {
  will-change: filter;
}

.main-banner {
  will-change: transform;
}
.news-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 8px;
  margin-bottom: 12px;
} 

.news-icon-box {
  background: rgba(33, 150, 243, 0.18);
  border-radius: 12px;
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 160px;
}

.news-icon {
  width: 40px;
  height: 40px;
  display: block;
}
.news-title {
  font-size: 2rem;
  font-weight: 700;
  color: #f32121;
  margin-bottom: 2px;
  font-family: 'Prompt', 'Sarabun', 'Segoe UI', 'Tahoma', 'Geneva', 'sans-serif';
  letter-spacing: 0.5px;
 
}
.news-subtitle {
  font-size: 1.1rem;
  color: #fff;
  opacity: 0.85;
  margin-top: 2px;
  font-weight: 600;
  font-family: 'Prompt', 'Sarabun', 'Segoe UI', 'Tahoma', 'Geneva', 'sans-serif';
  letter-spacing: 0.2px;
}
.news-content-row {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 24px;
}
.news-text-box {
  margin-left: 10px; /* ปรับค่าตามต้องการ */
}
.news-date {
  font-size: 0.95rem;
  color: #b0bec5;
  margin-top: 6px;
}
.quick-link-row {
  display: flex;
  gap: 24px;
  justify-content: center;
  margin: 32px 0 0 0;
  flex-wrap: wrap;
}

.quick-link-card {
  display: block;
  background: transparent;
  border-radius: 18px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.18);
  overflow: hidden;
  transition: transform 0.18s, box-shadow 0.18s;
  width: 320px;
  min-width: 220px;
  max-width: 100%;
  text-align: center;
}

.quick-link-card:hover {
  transform: translateY(-6px) scale(1.04);
  box-shadow: 0 8px 32px #2196f3a0, 0 2px 8px #0008;
}

.quick-link-img {
  width: 100%;
  height: auto;
  display: block;
  
}
@media (max-width: 900px) {
  .quick-link-row {
    gap: 14px;
  }
  .quick-link-card {
    width: 180px;
  }
}
@media (max-width: 600px) {
  .quick-link-row {
    gap: 8px;
  }
  .quick-link-card {
    width: 100px;
    min-width: 90px;
  }
  .category-row {
  display: flex;
  justify-content: center;
  margin: 32px 0 0 0;
}
}
.category-row {
  display: flex;
  justify-content: center;
  margin: 40px 0 0 0;
  padding: 0 8px;
}

.category-card-group {
  display: flex;
  gap: 32px;
  background: transparent;
  border: none;
  box-shadow: none;
  padding: 0;
  max-width: 100vw;
}

.category-card-inner {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  background: rgba(16,28,43,0.85);
  border: 2.5px solid #f32121;
  border-radius: 14px;
  box-shadow: 0 2px 16px #2196f355;
  min-width: 500px;
  max-width: 600px;
  width: 100%;
  margin: 0;
  overflow: hidden;
  transition: box-shadow 0.18s, transform 0.18s;
}

.category-card-inner:hover {
  box-shadow: 0 8px 32px #2196f3a0, 0 2px 8px #0008;
  transform: translateY(-4px) scale(1.02);
}

.category-img {
  width: 100%;
  height: 240px;           /* ปรับให้สูงขึ้น */
  object-fit: cover;       /* ให้ภาพเต็มกรอบ */
  border-radius: 8px 8px 0 0;
  background: linear-gradient(180deg, #4c1008 0%, #050201 100%);
  display: block;
  aspect-ratio: 16/7;      /* ช่วยให้ภาพไม่โดนบีบในจอเล็ก */
  margin: 0;               /* ลบ margin ถ้ามี */
  padding: 0;
}
.category-info {
  width: 100%;
  padding: 18px 18px 14px 18px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}

.category-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #ff7e7e;
  margin-bottom: 2px;
}

.category-desc {
  font-size: 1.05rem;
  color: #fff;
  opacity: 0.85;
  margin-bottom: 8px;
}

.category-btn {
  margin-top: 8px;
  background: #df5252;
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 8px 28px;
  font-size: 1.05rem;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.18s, transform 0.18s;
  box-shadow: 0 2px 8px #2196f355;
  white-space: nowrap;
  align-self: flex-end;
}

.category-btn:hover {
  background: #2196f3;
  transform: scale(1.05);
}

@media (max-width: 900px) {
  .category-card-group {
    flex-direction: column;
    gap: 24px;
    align-items: center;
  }
  .category-card-inner {
    min-width: 90vw;
    max-width: 98vw;
  }
  .category-img {
    height: 120px;
  }
}

@media (max-width: 600px) {
  .category-row {
    padding: 0 2px;
  }
  .category-card-inner {
    min-width: 98vw;
    max-width: 100vw;
    border-radius: 10px;
  }
  .category-img {
    height: 80px;
    border-radius: 6px 6px 0 0;
  }
  .category-info {
    padding: 10px 8px 8px 8px;
  }
  .category-title {
    font-size: 1rem;
  }
  .category-desc {
    font-size: 0.95rem;
  }
  .category-btn {
    font-size: 0.95rem;
    padding: 6px 14px;
    border-radius: 7px;
  }
}
.category-header {
  margin: 32px 0 0 0;
  padding-left: 170px;
}

.category-header-title {
  font-size: 2rem;
  font-weight: 700;
  color: #f42f2f;
  margin-bottom: 0;
  font-family: 'Prompt', 'Sarabun', 'Segoe UI', 'Tahoma', 'Geneva', 'sans-serif';
  line-height: 1.1;
  letter-spacing: 0.5px;
}

.category-header-subtitle {
  font-size: 1.05rem;
  color: #fff;
  opacity: 0.85;
  margin-top: 0;
  font-weight: 600;
  font-family: 'Prompt', 'Sarabun', 'Segoe UI', 'Tahoma', 'Geneva', 'sans-serif'; /* เพิ่มบรรทัดนี้ */
  letter-spacing: 0.2px;
}

@media (max-width: 900px) {
  .category-header {
    padding-left: 24px;
  }
}
@media (max-width: 600px) {
  .category-header {
    padding-left: 8px;
  }
  .category-header-title {
    font-size: 1.2rem;
  }
  .category-header-subtitle {
    font-size: 0.95rem;
  }
}
/* ...existing code... */
.product-recommend-row {
  display: flex;
  gap: 24px;
  justify-content: center;
  margin: 32px 0 48px 0;
  flex-wrap: wrap;
}
.product-card {
  background: #181f2a;
  border-radius: 22px;
  box-shadow: 0 4px 32px #2196f355, 0 2px 8px #0008;
  overflow: hidden;
  width: 420px;
  max-width: 98vw;
  display: flex;
  flex-direction: column;
  transition: transform 0.18s, box-shadow 0.18s;
  position: relative;
  border: 2.5px solid #0ff2;
  padding-bottom: 0;
}
.product-card:hover {
  transform: translateY(-6px) scale(1.03);
  box-shadow: 0 8px 40px #2196f3a0, 0 2px 8px #0008;
  border-color: #f32121;
}
.product-img-wrap {
  position: relative;
  width: 100%;
  background: #101c2b;
  min-height: 395px;
  display: flex;
  align-items: flex-start;
  justify-content: center;
}
.product-img {
  width: 100%;
  height: 395px;
  object-fit: cover;
  display: block;
  border-radius: 0;
  background: #222;
  transition: filter 0.2s;
}
.product-card:hover .product-img {
  filter: brightness(1.08) drop-shadow(0 4px 16px #2196f355);
}
.product-badge {
  position: absolute;
  top: 18px;
  left: 18px;
  background: linear-gradient(90deg, #ff3c3c 60%, #ffb300 100%);
  color: #fff;
  font-weight: 900;
  font-size: 1.15rem;
  padding: 7px 22px;
  border-radius: 10px;
  box-shadow: 0 2px 8px #0004;
  letter-spacing: 1px;
  z-index: 2;
  border: 2px solid #fff7;
  text-shadow: 0 2px 8px #0008;
  animation: badgePop 0.7s cubic-bezier(.7,-0.3,.5,1.5);
}
.product-price-tag {
  position: absolute;
  bottom: 18px;
  right: 18px;
  background: #fff;
  color: #f32121;
  font-weight: 900;
  font-size: 1.25rem;
  padding: 7px 22px;
  border-radius: 10px;
  box-shadow: 0 2px 8px #0004;
  z-index: 2;
  border: 2px solid #f32121;
  animation: priceTagFade 1s cubic-bezier(.7,-0.3,.5,1.5);
}
.product-info {
  padding: 18px 18px 14px 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  background: transparent;
}
.product-stock {
  color: #7ecfff;
  font-size: 1rem;
  margin-bottom: 2px;
}
.stock-label {
  color: #f32121;
  font-weight: 700;
}
.product-title {
  font-size: 1.18rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 2px;
}
.product-type {
  color: #ffb300;
  font-size: 1rem;
  font-weight: 600;
}
.product-price {
  font-size: 1.1rem;
  color: #fff;
  font-weight: 600;
  margin-bottom: 8px;
}
.product-feature-list {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
  flex-wrap: wrap;
}
.feature {
  background: #232c3a;
  color: #7ecfff;
  border-radius: 6px;
  padding: 3px 10px;
  font-size: 0.95rem;
  font-weight: 600;
  box-shadow: 0 1px 4px #2196f322;
  transition: background 0.18s;
}
.product-btn {
  margin-top: 8px;
  background: linear-gradient(90deg, #2196f3 0%, #f32121 100%);
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 12px 0;
  font-size: 1.15rem;
  font-weight: 700;
  text-decoration: none;
  text-align: center;
  box-shadow: 0 2px 8px #2196f355;
  transition: background 0.18s, transform 0.18s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  letter-spacing: 1px;
}
.product-btn:hover {
  background: linear-gradient(90deg, #f32121 0%, #2196f3 100%);
  transform: scale(1.04);
  box-shadow: 0 4px 16px #2196f3a0;
}
.product-btn:active {
  background: #f32121;
}
@media (max-width: 900px) {
  .product-recommend-row {
    gap: 12px;
  }
  .product-card {
    width: 98vw;
    min-width: unset;
    max-width: 99vw;
  }
  .product-img {
    height: 170px;
  }
}
@media (max-width: 600px) {
  .product-recommend-row {
    gap: 6px;
  }
  .product-card {
    width: 99vw;
    border-radius: 10px;
    padding-bottom: 0;
  }
  .product-img {
    height: 110px;
    border-radius: 0;
  }
  .product-info {
    padding: 10px 8px 8px 8px;
  }
  .product-title {
    font-size: 1rem;
  }
  .product-price {
    font-size: 1rem;
  }
  .product-btn {
    font-size: 0.98rem;
    padding: 8px 0;
    border-radius: 7px;
  }
  .product-badge, .product-price-tag {
    font-size: 0.95rem;
    padding: 5px 12px;
    border-radius: 7px;
  }
}
@keyframes badgePop {
  0% { transform: scale(0.7); opacity: 0; }
  80% { transform: scale(1.15); opacity: 1; }
  100% { transform: scale(1); }
}
@keyframes priceTagFade {
  0% { transform: translateY(20px); opacity: 0; }
  100% { transform: translateY(0); opacity: 1; }
}
</style>