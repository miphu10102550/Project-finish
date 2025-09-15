<template>
  <div class="product-container">
    <!-- ซ้าย: รูปสินค้าและ thumbnail -->
    <div class="product-gallery">
      <img class="main-image" src="@/image/15.png" alt="PC Set" />
    </div>

    <!-- ขวา: รายละเอียดสินค้า -->
    <div class="product-details">
      <h1 class="product-title">
        โปรโมชั่น Mouse ลด 50%
      </h1>
      <div class="product-meta">
        <span>รหัสสินค้า: <b>A0170059</b></span>
        <span class="divider">|</span>
        <span>การรับประกันสินค้า <b>20 วัน</b></span>
      </div>
      <ul class="spec-list">
        <li><b>MX8650 mouse sensor</b></li>
        <li><b>Charging time</b> 1 hour.</li>
        <li><b>Adjustable mouse sensitivity</b> 800/1200/1,600 DPI</li>
        <li><b>Connection support</b> Wireless / Bluetooth</li>
        <li><b>Support</b> Windows / MacOS / iOS / Android</li>
        <li><b>Battery</b> 300 mAh</li>
        <li><b>Product size</b> 12 x 6.3 x 3.8 cm.</li>
        <li><b>Supports pressing</b> 3 Millions</li>
        <li><b>Wireless working distance</b> 10 meters</li>
        <li><b>Available colors</b> black, white</li>
      </ul>
    </div>

    <!-- ขวาสุด: กล่องราคาและปุ่ม -->
    <div class="product-purchase">
      <div class="price-label">ราคาหน้าร้าน</div>
      <div class="price-main">350.-</div>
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
  id: 'A0170059',
  name: 'โปรโมชั่น Mouse ลด 50%',
  price: 350,
  image: '/src/image/15.png',
  warranty: '20 วัน',
  specs: [
    'MX8650 mouse sensor',
    'Charging time 1 hour.',
    'Adjustable mouse sensitivity 800/1200/1,600 DPI',
    'Connection support Wireless / Bluetooth',
    'Support Windows / MacOS / iOS / Android',
    'Battery 300 mAh',
    'Product size 12 x 6.3 x 3.8 cm.',
    'Supports pressing 3 Millions',
    'Wireless working distance 10 meters',
    'Available colors black, white',
  ],
}

function addToCart() {
  cartStore.addToCart(product)
  showPopup.value = true
}
</script>


<style scoped>
.product-container {
  display: flex;
  gap: 32px;
  max-width: 1200px;
  margin: 40px auto;
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 4px 24px #0001;
  padding: 32px 28px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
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
.thumbnail-row {
  display: flex;
  gap: 10px;
}
.thumbnail {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 6px;
  border: 1.5px solid #e0e0e0;
  opacity: 0.8;
  background: #fff;
  transition: border 0.2s, opacity 0.2s;
  cursor: pointer;
}
.thumbnail:hover {
  border: 1.5px solid #1976d2;
  opacity: 1;
}
.product-details {
  flex: 1.6;
  padding: 0 18px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}
.product-title {
  font-size: 1.45rem;
  font-weight: bold;
  margin-bottom: 10px;
  color: #222;
  line-height: 1.3;
}
.product-meta {
  font-size: 0.98rem;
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
  font-size: 1.05rem;
  color: #333;
}
.bonus-section {
  background: #fffbe7;
  border: 1px solid #ffe082;
  padding: 12px 18px;
  border-radius: 8px;
  margin-bottom: 18px;
  font-size: 1.01rem;
}
.bonus-title {
  color: #d32f2f;
  font-weight: bold;
  margin-bottom: 6px;
}
.bonus-price {
  color: #ff9800;
  font-weight: bold;
}
.bonus-section ul {
  margin: 8px 0 0 0;
  padding: 0;
  list-style: none;
}
.bonus-section li {
  font-size: 0.99rem;
  margin-bottom: 2px;
}
.product-purchase {
  flex: 0.9;
  background: #f8f8f8;
  border-radius: 14px;
  padding: 28px 22px;
  box-shadow: 0 1px 8px #0001;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 240px;
  max-height: 340px;
  margin-top: 70px; /* เพิ่มจาก 10px เป็น 50px */
  height: fit-content;
}
.price-label {
  font-size: 1.05rem;
  color: #888;
  margin-bottom: 4px;
}
.price-main {
  font-size: 2.3rem;
  color: #1976d2;
  font-weight: bold;
  margin-bottom: 8px;
}
.price-note {
  font-size: 1.01rem;
  color: #009688;
  margin-bottom: 18px;
}
.add-cart-btn {
  background: #2196f3;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 12px 38px;
  font-size: 1.15rem;
  font-weight: bold;
  cursor: pointer;
  margin-bottom: 14px;
  transition: background 0.2s;
  box-shadow: 0 2px 8px #1976d220;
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
</style>