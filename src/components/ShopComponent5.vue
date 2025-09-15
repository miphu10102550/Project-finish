<template>
  <div class="shop-container"> 
    <div class="product-card" v-for="(product, idx) in products" :key="idx">
      <div class="product-header">
        <img :src="product.image" class="product-img" alt="product" />
        <div class="product-cpu">{{ product.cpu }}</div>
        <div class="product-model">{{ product.model }}</div>
        <div class="product-code">{{ product.code }}</div>
      </div>
      <div class="product-spec">
        <div v-for="(spec, i) in product.specs" :key="i" class="spec-item">
          <span class="spec-icon">{{ spec.icon }}</span>
          <span class="spec-text">{{ spec.text }}</span>
        </div>
      </div>
      <div class="product-price">
        <span class="price-label">ราคา</span>
        <span class="price-value">{{ product.price }} บาท</span>
      </div>
      <router-link :to="`/product${idx+33}`" class="order-btn">สั่งซื้อตอนนี้เลย</router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ShopComponent5',
  data() {
    return {
      products: [
        {
          image: '/src/image/58.png',
          cpu: 'NUBWO GAMING',
          model: 'CHAIR NXRG-02 RED',
          code: 'IT',
          specs: [
            { icon: '🪑', text: 'วัสดุหนัง PU คุณภาพสูง' },
            { icon: '🦾', text: 'โครงเหล็กแข็งแรง รับน้ำหนักได้ 120 กก.' },
            { icon: '↕️', text: 'ปรับเอนได้ 135 องศา' },
            { icon: '🛠️', text: 'ที่วางแขน 2D ปรับระดับได้' },
            { icon: '🧼', text: 'ทำความสะอาดง่าย' },
            { icon: '🛡️', text: 'ประกันศูนย์ 1 ปี' },
          ],
          price: '3,490',
        },
        {
          image: '/src/image/59.png',
          cpu: 'NUBWO GAMING',
          model: 'CHAIR NXRG-03 PURPLE',
          code: 'IT',
          specs: [
            { icon: '🪑', text: 'วัสดุหนัง PU คุณภาพสูง' },
            { icon: '🦾', text: 'โครงเหล็กแข็งแรง รับน้ำหนักได้ 120 กก.' },
            { icon: '↕️', text: 'ปรับเอนได้ 135 องศา' },
            { icon: '🛠️', text: 'ที่วางแขน 2D ปรับระดับได้' },
            { icon: '🧼', text: 'ทำความสะอาดง่าย' },
            { icon: '🛡️', text: 'ประกันศูนย์ 1 ปี' },
          ],
          price: '4,490',
        },
        {
          image: '/src/image/60.png',
          cpu: 'NUBWO GAMING',
          model: 'CHAIR NXRG-03 YELLOW',
          code: 'IT',
          specs: [
            { icon: '🪑', text: 'วัสดุหนัง PU คุณภาพสูง' },
            { icon: '🦾', text: 'โครงเหล็กแข็งแรง รับน้ำหนักได้ 120 กก.' },
            { icon: '↕️', text: 'ปรับเอนได้ 135 องศา' },
            { icon: '🛠️', text: 'ที่วางแขน 2D ปรับระดับได้' },
            { icon: '🧼', text: 'ทำความสะอาดง่าย' },
            { icon: '🛡️', text: 'ประกันศูนย์ 1 ปี' },
          ],
          price: '4,390',
        },
        {
          image: '/src/image/61.png',
          cpu: 'NUBWO GAMING',
          model: 'CHAIR X120 BLACK-RED',
          code: 'IT',
          specs: [
            { icon: '🪑', text: 'วัสดุหนัง PU คุณภาพสูง' },
            { icon: '🦾', text: 'โครงเหล็กแข็งแรง รับน้ำหนักได้ 120 กก.' },
            { icon: '↕️', text: 'ปรับเอนได้ 135 องศา' },
            { icon: '🛠️', text: 'ที่วางแขน 2D ปรับระดับได้' },
            { icon: '🧼', text: 'ทำความสะอาดง่าย' },
            { icon: '🛡️', text: 'ประกันศูนย์ 1 ปี' },
          ],
          price: '3,190',
        },
        {
          image: '/src/image/62.png',
          cpu: 'LOGA GAMING',
          model: 'KEYBOARD TRI-MODE SIZE 98%',
          code: 'IT',
          specs: [
            { icon: '⌨️', text: 'คีย์บอร์ดไร้สาย TRI-MODE (Bluetooth/2.4G/สาย)' },
            { icon: '🔋', text: 'แบตเตอรี่ในตัว 4000mAh' },
            { icon: '🧩', text: 'Hot-Swap รองรับเปลี่ยนสวิตช์' },
            { icon: '🚦', text: 'ไฟ RGB 18 โหมด' },
            { icon: '💻', text: 'รองรับ Windows/Mac/Android/iOS' },
            { icon: '🛡️', text: 'ประกันศูนย์ 1 ปี' },
          ],
          price: '3,190',
        },
        {
          image: '/src/image/63.png',
          cpu: 'LOGA GAMING',
          model: 'KEYBOARD TRI-MODE SIZE 98%',
          code: 'IT',
          specs: [
            { icon: '⌨️', text: 'คีย์บอร์ดไร้สาย TRI-MODE (Bluetooth/2.4G/สาย)' },
            { icon: '🔋', text: 'แบตเตอรี่ในตัว 4000mAh' },
            { icon: '🧩', text: 'Hot-Swap รองรับเปลี่ยนสวิตช์' },
            { icon: '🚦', text: 'ไฟ RGB 18 โหมด' },
            { icon: '💻', text: 'รองรับ Windows/Mac/Android/iOS' },
            { icon: '🛡️', text: 'ประกันศูนย์ 1 ปี' },
          ],
          price: '3,190',
        },
        {
          image: '/src/image/64.png',
          cpu: 'SARU GAMING',
          model: 'KEYBOARD KX88',
          code: 'IT',
          specs: [
            { icon: '⌨️', text: 'คีย์บอร์ดมีสาย 104 คีย์' },
            { icon: '🔋', text: 'ไม่มีแบตเตอรี่ (ใช้ไฟจากสาย)' },
            { icon: '🚦', text: 'ไฟ LED 9 โหมด' },
            { icon: '💻', text: 'รองรับ Windows/Mac' },
            { icon: '🛡️', text: 'ประกันศูนย์ 1 ปี' },
          ],
          price: '3,990',
        },
        {
          image: '/src/image/65.png',
          cpu: 'DARMOSHARK GAMING',
          model: 'KEYBOARD TOP 75',
          code: 'IT',
          specs: [
            { icon: '⌨️', text: 'คีย์บอร์ดไร้สาย 75% (Bluetooth/2.4G/สาย)' },
            { icon: '🔋', text: 'แบตเตอรี่ในตัว 4000mAh' },
            { icon: '🧩', text: 'Hot-Swap รองรับเปลี่ยนสวิตช์' },
            { icon: '🚦', text: 'ไฟ RGB 16 โหมด' },
            { icon: '💻', text: 'รองรับ Windows/Mac/Android/iOS' },
            { icon: '🛡️', text: 'ประกันศูนย์ 1 ปี' },
          ],
          price: '2,190',
        },
        {
          image: '/src/image/66.png',
          cpu: 'LOGA GAMING',
          model: 'KEYBOARD TRI-MODE SIZE 98%',
          code: 'IT',
          specs: [
            { icon: '⌨️', text: 'คีย์บอร์ดไร้สาย TRI-MODE (Bluetooth/2.4G/สาย)' },
            { icon: '🔋', text: 'แบตเตอรี่ในตัว 4000mAh' },
            { icon: '🧩', text: 'Hot-Swap รองรับเปลี่ยนสวิตช์' },
            { icon: '🚦', text: 'ไฟ RGB 18 โหมด' },
            { icon: '💻', text: 'รองรับ Windows/Mac/Android/iOS' },
            { icon: '🛡️', text: 'ประกันศูนย์ 1 ปี' },
          ],
          price: '3,290',
        },
      ],
    };
  },
}
</script>

<style scoped>
.shop-container {
  display: flex;
  gap: 2rem;
  justify-content: center;
  flex-wrap: wrap;
  padding: 2rem 0;
}
.product-card {
  background: #181f2a;
  border-radius: 20px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.3);
  width: 350px;
  padding: 1.5rem;
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  transition: box-shadow 0.2s, transform 0.2s;
}
.product-card:hover {
  box-shadow: 0 8px 32px #2196f3a0, 0 2px 8px #0008;
  transform: translateY(-4px) scale(1.02);
}
.product-header {
  text-align: center;
  margin-bottom: 1rem;
}
.product-img {
  width: 180px;
  height: 180px;
  object-fit: contain;
  margin-bottom: 0.5rem;
}
.product-cpu {
  font-size: 2rem;
  font-weight: bold;
  color: #ffb300;
}
.product-model {
  font-size: 1.2rem;
  margin-bottom: 0.2rem;
}
.product-code {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: #ff4d4f;
  color: #fff;
  padding: 0.3rem 1rem;
  border-radius: 10px;
  font-weight: bold;
  font-size: 1rem;
}
.product-spec {
  margin: 1rem 0;
  width: 100%;
}
.spec-item {
  display: flex;
  align-items: center;
  margin-bottom: 0.5rem;
  font-size: 1rem;
}
.spec-icon {
  margin-right: 0.5rem;
  font-size: 1.2rem;
}
.product-price {
  font-size: 1.3rem;
  font-weight: bold;
  margin-bottom: 1rem;
  color: #ffb300;
}
.price-label {
  margin-right: 0.5rem;
  color: #fff;
}
.order-btn {
  background: linear-gradient(90deg, #2196f3 0%, #ff4d4f 100%);
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 0.8rem 2rem;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s;
  text-decoration: none;
}
.order-btn:hover {
  background: linear-gradient(90deg, #ff4d4f 0%, #2196f3 100%);
}
@media (max-width: 1200px) {
  .product-card {
    width: 300px;
  }
}
@media (max-width: 900px) {
  .shop-container {
    flex-direction: column;
    gap: 18px;
    align-items: center;
  }
  .product-card {
    width: 95vw;
    min-width: 0;
  }
}
</style>
<style scoped>
.detailed-spec {
  background: #202a38;
  border-radius: 14px;
  margin: 1.2rem 0 1.2rem 0;
  padding: 1.1rem 1.2rem 1.1rem 1.2rem;
  color: #e0e0e0;
  font-size: 1.04rem;
  box-shadow: 0 2px 12px #0003;
}
.spec-title {
  color: #ffc107;
  font-size: 1.18rem;
  font-weight: bold;
  margin-bottom: 0.7rem;
  font-family: 'Kanit', 'Prompt', Arial, sans-serif;
}
.spec-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.spec-list li {
  margin-bottom: 0.35rem;
  line-height: 1.5;
  font-family: 'Kanit', 'Prompt', Arial, sans-serif;
}
</style>