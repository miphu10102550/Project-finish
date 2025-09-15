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
  <router-link :to="getProductLink(idx)" class="order-btn">สั่งซื้อตอนนี้เลย</router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ShopComponent',
  data() {
    return {
      products: [
        {
          image: '/src/image/pm-10.png',
          cpu: 'I5 13500',
          code: 'PC',
          specs: [
            { icon: '🖥️', text: 'Intel i5-13500' },
            { icon: '🧩', text: 'B660M' },
            { icon: '💾', text: 'RAM 16GB DDR4' },
            { icon: '💽', text: 'SSD M.2 512GB' },
            { icon: '🔌', text: 'POWER 600W 80+ White' },
          ],
          price: '18,900',
        },
        {
          image: '/src/image/12.png',
          cpu: 'I3 13100F',
          code: 'PC',
          specs: [
            { icon: '🖥️', text: 'Intel i3-13100F' },
            { icon: '🧩', text: 'H610M' },
            { icon: '💾', text: 'RAM 16GB DDR4' },
            { icon: '💽', text: 'SSD M.2 512GB' },
            { icon: '🎮', text: 'RTX 3070 8GB' },
            { icon: '🔌', text: 'POWER 650W 80+ Bronze' },
          ],
          price: '23,000',
        },
        {
          image: '/src/image/13.png',
          cpu: 'I3 13100F',
          code: 'PC',
          specs: [
            { icon: '🖥️', text: 'Intel i3-13100F' },
            { icon: '🧩', text: 'H610M' },
            { icon: '💾', text: 'RAM 16GB DDR4' },
            { icon: '💽', text: 'SSD M.2 512GB' },
            { icon: '🎮', text: 'RTX 3060 12GB' },
            { icon: '🔌', text: 'POWER 650W 80+ Bronze' },
          ],
          price: '17,400',
        },
        {
          image: '/src/image/26.png',
          cpu: 'I3-13100F',
          code: 'PC',
          specs: [
            { icon: '🖥️', text: 'Intel i3-13100F' },
            { icon: '🧩', text: 'H610M' },
            { icon: '💾', text: 'RAM 16GB DDR4' },
            { icon: '💽', text: 'SSD M.2 512GB' },
            { icon: '🎮', text: 'RTX 3070 8GB' },
            { icon: '🔌', text: 'POWER 650W 80+ White' },
          ],
          price: '19,990',
        },
        {
          image: '/src/image/39.png',
          cpu: 'I7-14700F',
          code: 'PC',
          specs: [
            { icon: '🖥️', text: 'Intel i7-14700F' },
            { icon: '🧩', text: 'MSI B760M' },
            { icon: '💾', text: 'RAM 32GB DDR5' },
            { icon: '💽', text: 'SSD M.2 1TB' },
            { icon: '🎮', text: 'RTX 5070 12GB' },
            { icon: '🔌', text: 'POWER 750W 80+ Bronze' },
          ],
          price: '48,990',
        },
        {
          image: '/src/image/40.png',
          cpu: 'RYZEN 5 7500F',
          code: 'PC',
          specs: [
            { icon: '🖥️', text: 'RYZEN 5 7500F' },
            { icon: '🧩', text: 'B650M' },
            { icon: '💾', text: 'RAM 32GB DDR5' },
            { icon: '💽', text: 'SSD M.2 1TB' },
            { icon: '🎮', text: 'RX 9070 XT 16GB' },
            { icon: '🔌', text: 'POWER 850W 80+ Gold' },
          ],
          price: '48,990',
        },
        {
          image: '/src/image/41.png',
          cpu: 'RYZEN 5 7600',
          code: 'PC',
          specs: [
            { icon: '🖥️', text: 'AMD Ryzen 5 7600' },
            { icon: '🧩', text: 'B650M' },
            { icon: '💾', text: 'RAM 32GB DDR5' },
            { icon: '💽', text: 'SSD M.2 1TB' },
            { icon: '🎮', text: 'RTX 5070 12GB' },
            { icon: '🔌', text: 'POWER 750W 80+ Bronze' },
          ],
          price: '39,990',
        },
        {
          image: '/src/image/42.png',
          cpu: 'RYZEN 7 8700F',
          code: 'PC',
          specs: [
            { icon: '🖥️', text: 'AMD Ryzen 7 8700F' },
            { icon: '🧩', text: 'B650M' },
            { icon: '💾', text: 'RAM 32GB DDR5' },
            { icon: '💽', text: 'SSD M.2 1TB' },
            { icon: '🎮', text: 'RTX 5060 8GB' },
            { icon: '🔌', text: 'POWER 650W 80+ Bronze' },
          ],
          price: '29,990',
        },
        {
          image: '/src/image/43.png',
          cpu: 'I5-14400F',
          code: 'PC',
          specs: [
            { icon: '🖥️', text: 'Intel i5-14400F' },
            { icon: '🧩', text: 'B760M' },
            { icon: '💾', text: 'RAM 32GB DDR5' },
            { icon: '💽', text: 'SSD M.2 1TB' },
            { icon: '🎮', text: 'RTX 5060 8GB' },
            { icon: '🔌', text: 'POWER 650W 80+ Bronze' },
          ],
          price: '28,990',
        },
        {
          image: '/src/image/44.png',
          cpu: 'I5-14400F',
          code: 'PC',
          specs: [
            { icon: '🖥️', text: 'Intel i5-14400F' },
            { icon: '🧩', text: 'B760M' },
            { icon: '💾', text: 'RAM 32GB DDR5' },
            { icon: '💽', text: 'SSD M.2 1TB' },
            { icon: '🎮', text: 'RX 9060 XT 16GB' },
            { icon: '🔌', text: 'POWER 650W 80+ Bronze' },
          ],
          price: '28,990',
        },
        {
          image: '/src/image/45.png',
          cpu: 'RYZEN 5 7500F',
          code: 'PC',
          specs: [
            { icon: '🖥️', text: 'RYZEN 5 7500F' },
            { icon: '🧩', text: 'B650M' },
            { icon: '💾', text: 'RAM 32GB DDR5' },
            { icon: '💽', text: 'SSD M.2 1TB' },
            { icon: '🎮', text: 'RTX 5060 8GB' },
            { icon: '🔌', text: 'POWER 600W 80+ White' },
          ],
          price: '27,990',
        },
        {
          image: '/src/image/46.png',
          cpu: 'I5-14400F',
          code: 'PC',
          specs: [
            { icon: '🖥️', text: 'Intel i5-14400F' },
            { icon: '🧩', text: 'H610M' },
            { icon: '💾', text: 'RAM 32GB DDR4' },
            { icon: '💽', text: 'SSD M.2 1TB' },
            { icon: '🎮', text: 'RTX 4060 8GB' },
            { icon: '🔌', text: 'POWER 550W 80+ Bronze' },
          ],
          price: '22,990',
        },
      ],
    };
  },
  methods: {
    getProductLink(idx) {
      // If this is one of the last 9 products, link to /product15 - /product23
      const total = this.products.length;
      if (idx >= total - 9) {
        return `/product${15 + (idx - (total - 9))}`;
      }
      // Otherwise, keep the default behavior
      return `/product${idx + 1}`;
    },
  },
}
</script>

<style scoped>
.shop-bg {
  min-height: 100vh;
  background: transparent;
  padding: 32px 0 0 0;
}
.shop-row {
  display: flex;
  gap: 32px;
  justify-content: flex-start;
  align-items: flex-start;
  margin-top: 24px;
  flex-wrap: wrap;
}
.shop-card {
  background: #181818;
  border-radius: 16px;
  border: 2px solid #fff2;
  width: 320px;
  min-height: 520px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 2px 16px #0006;
  position: relative;
  margin-bottom: 24px;
  overflow: hidden;
}
.shop-img-wrap {
  position: relative;
  width: 100%;
  height: 220px;
  overflow: hidden;
  border-radius: 16px 16px 0 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #111319;
}
.shop-img {
  width: 90%;
  height: 90%;
  object-fit: contain;
  border-radius: 12px;
  margin: 10px 0;
}
.hot-badge {
  position: absolute;
  top: 12px;
  right: 18px;
  background: linear-gradient(90deg, #ff2e4d 0%, #ff5a36 100%);
  color: #fff;
  font-size: 1rem;
  font-weight: bold;
  border-radius: 16px;
  padding: 2px 14px;
  box-shadow: 0 2px 8px #ff2e4d44;
  z-index: 2;
  letter-spacing: 1px;
  transform: rotate(8deg);
}
.edition-badge {
  position: absolute;
  top: 12px;
  left: 18px;
  background: #1e90ff;
  color: #fff;
  font-size: 0.9rem;
  font-weight: bold;
  border-radius: 8px;
  padding: 2px 10px;
  z-index: 2;
  letter-spacing: 1px;
}
.shop-info {
  padding: 18px 18px 0 18px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
.shop-name {
  font-size: 1.2rem;
  font-weight: bold;
  color: #fff;
  margin-bottom: 6px;
  font-family: 'Kanit', 'Prompt', Arial, sans-serif;
}
.shop-price {
  font-size: 1.1rem;
  color: #6ec1ff;
  font-weight: bold;
  margin-bottom: 12px;
}
.shop-btn {
  background: #223344;
  color: #6ec1ff;
  border: none;
  border-radius: 10px;
  font-size: 1.08rem;
  font-weight: bold;
  padding: 10px 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  width: 100%;
  justify-content: center;
  font-family: 'Kanit', 'Prompt', Arial, sans-serif;
  box-shadow: 0 2px 8px #0003;
  transition: background 0.18s;
}
.shop-btn:hover {
  background: #1e90ff;
  color: #fff;
}
.icon-cart {
  display: inline-block;
  width: 22px;
  height: 22px;
  background: url('https://cdn-icons-png.flaticon.com/512/1170/1170678.png') no-repeat center/contain;
  vertical-align: middle;
}
.shop-stock {
  font-size: 1rem;
  color: #fff;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 6px;
}
.icon-stock {
  display: inline-block;
  width: 18px;
  height: 18px;
  background: url('https://cdn-icons-png.flaticon.com/512/484/484167.png') no-repeat center/contain;
  vertical-align: middle;
}
@media (max-width: 1100px) {
  .shop-row {
    flex-direction: column;
    gap: 24px;
    align-items: center;
  }
  .shop-card {
    width: 95vw;
    min-width: 0;
  }
}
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
}
.order-btn:hover {
  background: linear-gradient(90deg, #ff4d4f 0%, #2196f3 100%);
}
.product-recommend-row {
  display: flex;
  gap: 32px;
  justify-content: center;
  align-items: flex-start;
  flex-wrap: wrap;
  margin-top: 32px;
}

.product-card {
  background: #181818;
  border-radius: 16px;
  border: 2px solid #fff2;
  width: 340px;
  min-height: 480px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 2px 16px #0006;
  position: relative;
  margin-bottom: 24px;
  overflow: hidden;
  transition: box-shadow 0.2s, transform 0.2s;
}
.product-card:hover {
  box-shadow: 0 4px 24px #0009;
  transform: translateY(-4px) scale(1.02);
}

.product-img-wrap {
  position: relative;
  width: 100%;
  height: 210px;
  overflow: hidden;
  border-radius: 16px 16px 0 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #111319;
}
.product-img {
  width: 90%;
  height: 90%;
  object-fit: contain;
  border-radius: 12px;
  margin: 10px 0;
}

.product-badge {
  position: absolute;
  top: 12px;
  right: 18px;
  background: linear-gradient(90deg, #ff2e4d 0%, #ff5a36 100%);
  color: #fff;
  font-size: 1rem;
  font-weight: bold;
  border-radius: 16px;
  padding: 2px 14px;
  box-shadow: 0 2px 8px #ff2e4d44;
  z-index: 2;
  letter-spacing: 1px;
  transform: rotate(8deg);
}

.product-info {
  padding: 18px 18px 0 18px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.product-stock {
  font-size: 1rem;
  color: #fff;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.product-title {
  font-size: 1.1rem;
  font-weight: bold;
  color: #fff;
  margin-bottom: 6px;
  font-family: 'Kanit', 'Prompt', Arial, sans-serif;
}

.product-type {
  color: #6ec1ff;
  font-size: 1rem;
  font-weight: 500;
}

.product-price {
  font-size: 1.15rem;
  color: #6ec1ff;
  font-weight: bold;
  margin-bottom: 12px;
}

.product-btn {
  background: #223344;
  color: #6ec1ff;
  border: none;
  border-radius: 10px;
  font-size: 1.08rem;
  font-weight: bold;
  padding: 10px 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  width: 100%;
  justify-content: center;
  font-family: 'Kanit', 'Prompt', Arial, sans-serif;
  box-shadow: 0 2px 8px #0003;
  transition: background 0.18s;
  text-decoration: none;
}
.product-btn:hover {
  background: #1e90ff;
  color: #fff;
}

@media (max-width: 1200px) {
  .product-recommend-row {
    gap: 18px;
  }
  .product-card {
    width: 300px;
    min-height: 440px;
  }
  .product-img-wrap {
    height: 170px;
  }
}
@media (max-width: 900px) {
  .product-recommend-row {
    flex-direction: column;
    gap: 18px;
    align-items: center;
  }
  .product-card {
    width: 95vw;
    min-width: 0;
  }
  .product-img-wrap {
    height: 140px;
  }
}
</style>