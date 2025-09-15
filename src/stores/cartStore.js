import { defineStore } from 'pinia';

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: JSON.parse(localStorage.getItem('cart_items') || '[]'),
  }),
  actions: {
    addToCart(product) {
      const found = this.items.find(item => item.id === product.id);
      if (found) {
        found.qty += product.qty || 1;
      } else {
        this.items.push({ ...product, qty: product.qty || 1 });
      }
      localStorage.setItem('cart_items', JSON.stringify(this.items));
    },
    removeFromCart(index) {
      this.items.splice(index, 1);
      localStorage.setItem('cart_items', JSON.stringify(this.items));
    },
    clearCart() {
      this.items = [];
      localStorage.removeItem('cart_items');
    },
  },
});