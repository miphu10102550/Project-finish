<template>
  <div class="cart-container">
    <h1>ตะกร้าสินค้า</h1>
    <div v-if="cart.items.length === 0" class="cart-empty">ยังไม่มีสินค้าที่เลือกไว้</div>
    <ul v-else class="cart-list">
      <li v-for="(item, idx) in cart.items" :key="idx" class="cart-item">
        <img :src="item.image" class="cart-img" alt="product" />
        <div class="cart-info">
          <div class="cart-name">{{ item.name }}</div>
          <div class="cart-price">ราคา: {{ item.price }} บาท</div>
          <div class="cart-id">รหัสสินค้า: {{ item.id }}</div>
        </div>
        <button class="cart-remove" @click="remove(idx)">ลบ</button>
      </li>
    </ul>
    <div v-if="cart.items.length > 0" class="cart-actions">
      <button @click="cart.clearCart()" class="cart-clear">ล้างตะกร้า</button>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/cartStore'
const cart = useCartStore()
function remove(idx) {
  cart.removeFromCart(idx)
}
</script>

<style scoped>
.cart-container {
  max-width: 700px;
  margin: 40px auto;
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 4px 24px #0001;
  padding: 32px 28px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
.cart-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.cart-item {
  display: flex;
  align-items: center;
  gap: 18px;
  border-bottom: 1px solid #eee;
  padding: 16px 0;
}
.cart-img {
  width: 80px;
  height: 80px;
  object-fit: contain;
  border-radius: 8px;
  background: #f8f8f8;
}
.cart-info {
  flex: 1;
}
.cart-name {
  font-size: 1.1rem;
  font-weight: bold;
  color: #222;
}
.cart-price {
  color: #1976d2;
  font-size: 1rem;
  margin-top: 4px;
}
.cart-id {
  color: #888;
  font-size: 0.95rem;
  margin-top: 2px;
}
.cart-remove {
  background: #ff4d4f;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 8px 18px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s;
}
.cart-remove:hover {
  background: #d32f2f;
}
.cart-actions {
  margin-top: 24px;
  text-align: right;
}
.cart-clear {
  background: #1976d2;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 10px 28px;
  font-size: 1.08rem;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s;
}
.cart-clear:hover {
  background: #1769aa;
}
.cart-empty {
  color: #888;
  font-size: 1.1rem;
  margin: 32px 0;
  text-align: center;
}
</style>
