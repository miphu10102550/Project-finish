<template>
  <div class="product-container">
    <div class="product-gallery">
      <img class="main-image" src="@/image/13.png" alt="PC Set" />
    </div>
    <div class="product-details">
      <h1 class="product-title">
        คอมประกอบ Next IT : Computer Set Intel Core i3-13100F (Gen 13) GPU NVIDIA GeForce RTX 3070 8GB 650W 80+ Bronze
      </h1>
      <div class="product-meta">
        <span>รหัสสินค้า: <b>A0170056</b></span>
        <span class="divider">|</span>
        <span>การรับประกันสินค้า <b>20 วัน</b></span>
      </div>
      <ul class="spec-list">
        <li><b>CPU</b> : Intel Core i3-13100F (Gen 13)</li>
        <li><b>MB</b> : H610M</li>
        <li><b>RAM</b> : 16GB DDR4 3200MHz (8GB x 2)</li>
        <li><b>VGA</b> : NVIDIA GeForce RTX 3070 8GB</li>
        <li><b>SSD</b> : M.2 512GB</li>
        <li><b>CASE</b> : เลือกเคสได้</li>
        <li><b>PSU</b> : 650W 80+ Bronze</li>
      </ul>
    </div>
    <div class="product-purchase">
      <div class="price-label">ราคาหน้าร้าน</div>
      <div class="price-main">23,000.-</div>
      <div class="price-note">ราคานี้เฉพาะออนไลน์เท่านั้น</div>
      <button class="add-cart-btn" @click="addToCart">ใส่ตะกร้า</button>
    </div>
    <div v-if="showPopup" class="popup-overlay">
      <div class="popup-box">
        <div class="popup-text">เพิ่มใส่ในตะกร้าเรียบร้อย</div>
        <button class="popup-btn" @click="showPopup = false">ปิด</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/cartStore'
import { ref } from 'vue'
const cartStore = useCartStore()
const showPopup = ref(false)

const product = {
  id: 'A0170056',
  name: 'คอมประกอบ Next IT : Computer Set Intel Core i3-13100F (Gen 13) GPU NVIDIA GeForce RTX 3070 8GB 650W 80+ Bronze',
  price: 23000,
  image: '/src/image/13.png',
  warranty: '20 วัน',
  specs: [
    'CPU : Intel Core i3-13100F (Gen 13)',
    'MB : H610M',
    'RAM : 16GB DDR4 3200MHz (8GB x 2)',
    'VGA : NVIDIA GeForce RTX 3070 8GB',
    'SSD : M.2 512GB',
    'CASE : เลือกเคสได้',
    'PSU : 650W 80+ Bronze',
  ],
}

function addToCart() {
  cartStore.addToCart(product)
  showPopup.value = true
}
</script>

<style scoped>
/* Layout เหมือนตัวอย่าง */
.product-container {
  display: flex;
  gap: 32px;
  max-width: 1200px;
  margin: 40px auto;
  background: #fff;
  border-radius: 22px;
  box-shadow: 0 4px 32px #0002;
  padding: 32px 32px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  align-items: flex-start;
}
.product-gallery {
  flex: 1.1;
  min-width: 380px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.main-image {
  width: 380px;
  border-radius: 16px;
  box-shadow: 0 2px 16px #0002;
  margin-bottom: 0;
  background: #f8f8f8;
}
.product-details {
  flex: 2;
  padding: 0 24px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}
.product-title {
  font-size: 1.6rem;
  font-weight: bold;
  margin-bottom: 12px;
  color: #222;
  line-height: 1.3;
}
.product-meta {
  font-size: 1.05rem;
  color: #888;
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.divider {
  color: #ccc;
}
.spec-list {
  list-style: none;
  padding: 0;
  margin: 0 0 18px 0;
}
.spec-list li {
  margin-bottom: 7px;
  font-size: 1.08rem;
  color: #333;
}
.product-purchase {
  flex: 0.8;
  background: #fafbfc;
  border-radius: 18px;
  padding: 38px 32px 32px 32px;
  box-shadow: 0 2px 24px #0001;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 260px;
  max-width: 320px;
  margin-top: 0;
  height: fit-content;
}
.price-label {
  font-size: 1.08rem;
  color: #888;
  margin-bottom: 6px;
}
.price-main {
  font-size: 2.5rem;
  color: #2196f3;
  font-weight: bold;
  margin-bottom: 8px;
}
.price-note {
  font-size: 1.08rem;
  color: #009688;
  margin-bottom: 18px;
}
.add-cart-btn {
  background: #2196f3;
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 14px 0;
  font-size: 1.18rem;
  font-weight: bold;
  width: 100%;
  cursor: pointer;
  margin-bottom: 0;
  transition: background 0.2s;
  box-shadow: 0 2px 12px #1976d220;
}
.add-cart-btn:hover {
  background: #1769aa;
}
.popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0,0,0,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.popup-box {
  background: #fff;
  border-radius: 14px;
  padding: 32px 28px 18px 28px;
  box-shadow: 0 4px 24px #0002;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.popup-text {
  font-size: 1.15rem;
  color: #1976d2;
  margin-bottom: 18px;
  font-weight: bold;
}
.popup-btn {
  background: #1976d2;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 8px 24px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s;
}
.popup-btn:hover {
  background: #1256a3;
}
@media (max-width: 1100px) {
  .product-container {
    flex-direction: column;
    padding: 18px 6px;
    gap: 18px;
  }
  .product-purchase {
    margin-top: 0;
    width: 100%;
    min-width: unset;
    max-width: 400px;
    align-self: center;
  }
  .main-image {
    width: 100%;
    min-width: 0;
    max-width: 400px;
  }
}
.product-gallery {
  flex: 1;
  min-width: 320px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.main-image {
  width: 320px;
  border-radius: 12px;
  box-shadow: 0 2px 12px #0002;
  margin-bottom: 18px;
  background: #f8f8f8;
}
.divider {
  color: #ccc;
}
.spec-list {
  list-style: none;
  padding: 0;
  margin: 0 0 18px 0;
}
.spec-list li {
  margin-bottom: 7px;
  font-size: 1.05rem;
  color: #333;
}
.bonus-section {
  background: #fffbe7;
}
.add-cart-btn:hover {
  background: #1769aa;
}
.purchase-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  align-items: flex-start;
}
.action-link {
  color: #1976d2;
  text-decoration: underline;
  font-size: 1rem;
  cursor: pointer;
  transition: color 0.2s;
}
.action-link:hover {
  color: #d32f2f;
}
.popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0,0,0,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.popup-box {
  background: #fff;
  border-radius: 14px;
  padding: 32px 28px 18px 28px;
  box-shadow: 0 4px 24px #0002;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.popup-text {
  font-size: 1.15rem;
  color: #1976d2;
  margin-bottom: 18px;
  font-weight: bold;
}
.popup-btn {
  background: #1976d2;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 8px 24px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s;
}
.popup-btn:hover {
  background: #1256a3;
}
@media (max-width: 1100px) {
  .product-container {
    flex-direction: column;
    padding: 18px 6px;
    gap: 18px;
  }
  .product-purchase {
    margin-top: 0;
    width: 100%;
    min-width: unset;
    max-width: 400px;
    align-self: center;
  }
}
</style>