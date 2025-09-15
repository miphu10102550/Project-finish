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
      <router-link :to="`/product${idx+6}`" class="order-btn">สั่งซื้อตอนนี้เลย</router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ShopComponent3',
  data() {
    return {
      products: [
        {
          image: '/src/image/30.png',
          cpu: 'Galaxy S25 FE',
          model: 'mobile',
          code: 'mobile',
          specs: [
            { icon: '📱', text: 'จอ 6.7" AMOLED 120Hz' },
            { icon: '⚡', text: 'Exynos 2400' },
            { icon: '💾', text: 'RAM 8GB / ROM 256GB' },
            { icon: '📸', text: 'กล้องหลัง 50MP + 12MP + 8MP' },
            { icon: '🔋', text: 'แบต 4,900 mAh, ชาร์จไว 45W' },
            { icon: '🛡️', text: 'กันน้ำ IP68, ประกันศูนย์ไทย 1 ปี + IT City 1 ปี' },
          ],
          price: '22,900',
        },
        {
          image: '/src/image/31.png',
          cpu: ' Galaxy Z Fold7',
          model: 'mobile',
          code: 'mobile',
          specs: [
            { icon: '📱', text: 'จอใน 8.0" / จอนอก 6.5" AMOLED 120Hz' },
            { icon: '⚡', text: 'Snapdragon 8 Elite' },
            { icon: '💾', text: 'RAM 12GB / ROM 256GB' },
            { icon: '📸', text: 'กล้องหลัง 50+12+10MP, กล้องหน้า 10MP' },
            { icon: '🔋', text: 'แบต 4,400 mAh' },
            { icon: '🛡️', text: 'กันน้ำ IP48, ประกันศูนย์ 1 ปี' },    
          ],
          price: '67,900',
        },
        {
          image: '/src/image/32.png',
          cpu: ' Galaxy A26 5G',
          model: 'mobile',
          code: 'mobile',
          specs: [
            { icon: '📱', text: 'จอ 6.7" FHD+ sAMOLED 120Hz' },
            { icon: '⚡', text: 'Exynos 1380' },
            { icon: '💾', text: 'RAM 8GB / ROM 256GB' },
            { icon: '🔋', text: 'แบต 5,000 mAh' },
            { icon: '💧', text: 'กันน้ำ IP67' },
            { icon: '📸', text: 'กล้องหน้า 13MP' },   
          ],
          price: '10,900',
        },
        // เพิ่มอีก 3 สินค้าใหม่ (ตัวอย่าง)
        {
          image: '/src/image/33.png',
          cpu: 'Galaxy S25 Ultra',
          model: 'mobile',
          code: 'mobile',
          specs: [
            { icon: '📱', text: 'จอ 6.9" QHD+ Dynamic AMOLED 2X 1-120Hz' },
            { icon: '⚡', text: 'Snapdragon 8 Elite' },
            { icon: '💾', text: 'RAM 12GB / ROM 512GB' },
            { icon: '📸', text: 'กล้องหลัง 12+50+10MP, กล้องหน้า 12MP' },
            { icon: '🔋', text: 'แบต 5,000 mAh' },
            { icon: '🛡️', text: 'กันน้ำ IP68 ประกันศูนย์ 1 ปี' },
          ],
          price: '52,900',
        },
        {
          image: '/src/image/34.png',
          cpu: 'Galaxy S24 Ultra',
          model: 'mobile',
          code: 'mobile',
          specs: [
            { icon: '📱', text: 'จอ 6.7" Dynamic AMOLED 2X QHD+ 2600 nits' },
            { icon: '⚡', text: 'Snapdragon 8 Gen 3' },
            { icon: '💾', text: 'RAM 12GB / ROM 512GB' },
            { icon: '📸', text: 'กล้องหลัง 200MP + 12MP + 10MP + 10MP' },
            { icon: '🔋', text: 'แบต 4,900 mAh' },
            { icon: '🛡️', text: 'กันน้ำ IP68 ประกันศูนย์ 1 ปี' },
          ],
          price: '42,900',
        },
        {
          image: '/src/image/35.png',
          cpu: 'OPPO Reno 14 Pro 5G',
          model: 'mobile',
          code: 'mobile',
          specs: [
            { icon: '📱', text: 'จอ 6.7" AMOLED 120Hz' },
            { icon: '⚡', text: 'MediaTek Dimensity 7050' },
            { icon: '💾', text: 'RAM 12GB / ROM 256GB' },
            { icon: '📸', text: 'กล้องหลัง 50MP + 8MP + 2MP, กล้องหน้า 32MP' },
            { icon: '🔋', text: 'แบต 5,000 mAh ชาร์จไว 67W' },
            { icon: '🛡️', text: 'กันน้ำ IP65 ประกันศูนย์ 1 ปี' },
          ],
          price: '24,900',
        },
        {
          image: '/src/image/36.png',
          cpu: 'XIAOMI Redmi 14C',
          model: 'mobile',
          code: 'mobile',
          specs: [
            { icon: '📱', text: 'จอ 6.74" IPS LCD 90Hz' },
            { icon: '⚡', text: 'MediaTek Helio G85' },
            { icon: '💾', text: 'RAM 4GB / ROM 128GB' },
            { icon: '📸', text: 'กล้องหลัง 50MP + 2MP + 2MP, กล้องหน้า 8MP' },
            { icon: '🔋', text: 'แบต 5,000 mAh ชาร์จไว 18W' },
            { icon: '🛡️', text: 'ประกันศูนย์ 1 ปี' },
          ],
          price: '3,990',
        },
        {
          image: '/src/image/37.png',
          cpu: 'XIAOMI 15',
          model: 'mobile',
          code: 'mobile',
          specs: [
            { icon: '📱', text: 'จอ 6.36" AMOLED 120Hz' },
            { icon: '⚡', text: 'Snapdragon 8 Gen 3' },
            { icon: '💾', text: 'RAM 12GB / ROM 256GB' },
            { icon: '📸', text: 'กล้องหลัง 50MP + 50MP + 12MP, กล้องหน้า 32MP' },
            { icon: '🔋', text: 'แบต 4,610 mAh ชาร์จไว 67W' },
            { icon: '🛡️', text: 'กันน้ำ IP68 ประกันศูนย์ 1 ปี' },
          ],
          price: '26,990',
        },
        {
          image: '/src/image/38.png',
          cpu: 'Realme GT6',
          model: 'mobile',
          code: 'mobile',
          specs: [
            { icon: '📱', text: 'จอ 6.78" AMOLED 120Hz' },
            { icon: '⚡', text: 'Snapdragon 8 Gen 3' },
            { icon: '💾', text: 'RAM 16GB / ROM 512GB' },
            { icon: '📸', text: 'กล้องหลัง 50MP + 50MP + 8MP, กล้องหน้า 32MP' },
            { icon: '🔋', text: 'แบต 5,500 mAh ชาร์จไว 120W' },
            { icon: '🛡️', text: 'กันน้ำ IP54 ประกันศูนย์ 1 ปี' },
          ],
          price: '24,499',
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