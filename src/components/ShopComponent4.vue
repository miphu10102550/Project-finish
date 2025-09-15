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
      <router-link :to="`/product${idx+24}`" class="order-btn">สั่งซื้อตอนนี้เลย</router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ShopComponent4',
  data() {
    return {
      products: [
        {
          image: '/src/image/49.png',
          cpu: 'ACER Nitro V15',
          model: 'laptop',
          code: 'laptop',
          specs: [
            { icon: '💻', text: 'จอ 15.6" FHD IPS 144Hz' },
            { icon: '⚡', text: 'Intel Core i5-13420H' },
            { icon: '💾', text: 'RAM 16GB DDR5' },
            { icon: '💽', text: 'SSD 512GB PCIe Gen4' },
            { icon: '🎮', text: 'RTX 2050 4GB GDDR6' },
            { icon: '🔋', text: 'แบตเตอรี่ 57Wh' },
          ],
          price: '28,990',
        },
        {
          image: '/src/image/50.png',
          cpu: 'ACER Nitro V 16S',
          model: 'laptop',
          code: 'laptop',
          specs: [
            { icon: '💻', text: 'จอ 16" WUXGA IPS 165Hz' },
            { icon: '⚡', text: 'Intel Core i7-13620H' },
            { icon: '💾', text: 'RAM 16GB DDR5' },
            { icon: '💽', text: 'SSD 1TB PCIe Gen4' },
            { icon: '🎮', text: 'RTX 4060 8GB GDDR6' },
            { icon: '🔋', text: 'แบตเตอรี่ 76Wh' },
          ],
          price: '37,990',
        },
        {
          image: '/src/image/51.png',
          cpu: 'MSI Cyborg 15',
          model: 'laptop',
          code: 'laptop',
          specs: [
            { icon: '💻', text: 'จอ 15.6" FHD IPS 144Hz' },
            { icon: '⚡', text: 'Intel Core i5-12450H' },
            { icon: '💾', text: 'RAM 8GB DDR5' },
            { icon: '💽', text: 'SSD 512GB PCIe Gen4' },
            { icon: '🎮', text: 'RTX 2050 4GB GDDR6' },
            { icon: '🔋', text: 'แบตเตอรี่ 53.5Wh' },
          ],
          price: '33,990',
        },
        {
          image: '/src/image/52.png',
          cpu: 'ASUS TUF Gaming F16',
          model: 'laptop',
          code: 'laptop',
          specs: [
            { icon: '💻', text: 'จอ 16" FHD+ 165Hz' },
            { icon: '⚡', text: 'Intel Core i7-13650HX' },
            { icon: '💾', text: 'RAM 16GB DDR5' },
            { icon: '💽', text: 'SSD 1TB PCIe Gen4' },
            { icon: '🎮', text: 'RTX 4060 8GB GDDR6' },
            { icon: '🔋', text: 'แบตเตอรี่ 90Wh' },
          ],
          price: '44,990',
        },
        {
          image: '/src/image/53.png',
          cpu: 'ACER Nitro Lite 16',
          model: 'laptop',
          code: 'laptop',
          specs: [
            { icon: '💻', text: 'จอ 16" WUXGA IPS 165Hz' },
            { icon: '⚡', text: 'Intel Core i5-13420H' },
            { icon: '💾', text: 'RAM 16GB DDR5' },
            { icon: '💽', text: 'SSD 512GB PCIe Gen4' },
            { icon: '🎮', text: 'RTX 3050 6GB GDDR6' },
            { icon: '🔋', text: 'แบตเตอรี่ 57Wh' },
          ],
          price: '26,990',
        },
        {
          image: '/src/image/54.png',
          cpu: 'ASUS V16',
          model: 'laptop',
          code: 'laptop',
          specs: [
            { icon: '💻', text: 'จอ 16" FHD+ 165Hz' },
            { icon: '⚡', text: 'Intel Core i7-13650HX' },
            { icon: '💾', text: 'RAM 16GB DDR5' },
            { icon: '💽', text: 'SSD 1TB PCIe Gen4' },
            { icon: '🎮', text: 'RTX 4060 8GB GDDR6' },
            { icon: '🔋', text: 'แบตเตอรี่ 90Wh' },
          ],
          price: '34,990',
        },
        {
          image: '/src/image/55.png',
          cpu: 'MSI Cyborg 15',
          model: 'laptop',
          code: 'laptop',
          specs: [
            { icon: '💻', text: 'จอ 15.6" FHD IPS 144Hz' },
            { icon: '⚡', text: 'Intel Core i5-12450H' },
            { icon: '💾', text: 'RAM 8GB DDR5' },
            { icon: '💽', text: 'SSD 512GB PCIe Gen4' },
            { icon: '🎮', text: 'RTX 2050 4GB GDDR6' },
            { icon: '🔋', text: 'แบตเตอรี่ 53.5Wh' },
          ],
          price: '30,490',
        },
        {
          image: '/src/image/56.png',
          cpu: 'ACER Neo 16S',
          model: 'laptop',
          code: 'laptop',
          specs: [
            { icon: '💻', text: 'จอ 16" WUXGA IPS 165Hz' },
            { icon: '⚡', text: 'Intel Core i7-13620H' },
            { icon: '💾', text: 'RAM 16GB DDR5' },
            { icon: '💽', text: 'SSD 1TB PCIe Gen4' },
            { icon: '🎮', text: 'RTX 4060 8GB GDDR6' },
            { icon: '🔋', text: 'แบตเตอรี่ 76Wh' },
          ],
          price: '74,990',
        },
        {
          image: '/src/image/57.png',
          cpu: 'GIGABYTE A16',
          model: 'laptop',
          code: 'laptop',
          specs: [
            { icon: '💻', text: 'จอ 16" WUXGA IPS 165Hz' },
            { icon: '⚡', text: 'Intel Core i7-13620H' },
            { icon: '💾', text: 'RAM 16GB DDR5' },
            { icon: '💽', text: 'SSD 1TB PCIe Gen4' },
            { icon: '🎮', text: 'RTX 4060 8GB GDDR6' },
            { icon: '🔋', text: 'แบตเตอรี่ 76Wh' },
          ],
          price: '45,490',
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