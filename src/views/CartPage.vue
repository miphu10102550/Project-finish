<template>
  <div class="cart-main">
    <!-- ขั้นตอนการสั่งซื้อ -->
    <div class="cart-steps">
      <div :class="['step', step === 1 ? 'active' : '']">1. ตะกร้าสินค้า</div>
      <div :class="['step', step === 2 ? 'active' : '']">2. รายละเอียด</div>
      <div :class="['step', step === 3 ? 'active' : '']">3. ชำระเงิน</div>
    </div>
    <div class="cart-content">
      <!-- รายการสินค้า -->
      <div class="cart-left">
        <h2 v-if="step === 1">ตะกร้าสินค้า</h2>
        <h2 v-else-if="step === 2">กรอกรายละเอียดการจัดส่ง</h2>
        <h2 v-else-if="step === 3">ยืนยันคำสั่งซื้อ</h2>

        <!-- STEP 1: ตะกร้าสินค้า -->
        <template v-if="step === 1">
          <div v-if="cart.items.length === 0" class="cart-empty">ยังไม่มีสินค้าที่เลือกไว้</div>
          <ul v-else class="cart-list">
            <li v-for="(item, idx) in cart.items" :key="idx" class="cart-item">
              <img :src="item.image" class="cart-img" alt="product" @error="onImgError($event)" />
              <div class="cart-info">
                <div class="cart-name">{{ item.name }}</div>
                <div class="cart-price">฿{{ formatPrice(item.price) }}</div>
                <div v-if="item.oldPrice" class="cart-oldprice">฿{{ formatPrice(item.oldPrice) }}</div>
                <div class="cart-id">รหัสสินค้า: {{ item.id }}</div>
              </div>
              <div class="cart-qty">
                <button @click="decrease(idx)" class="qty-btn">-</button>
                <span>{{ item.qty }}</span>
                <button @click="increase(idx)" class="qty-btn">+</button>
              </div>
              <button class="cart-remove" @click="remove(idx)">
                <i class="fa fa-trash"></i>
              </button>
            </li>
          </ul>
          <div v-if="cart.items.length > 0" class="cart-actions">
            <button @click="cart.clearCart()" class="cart-clear">ล้างตะกร้า</button>
          </div>
        </template>

        <!-- STEP 2: กรอกรายละเอียด -->
        <template v-else-if="step === 2">
          <form class="address-section" @submit.prevent="nextStep">
            <h3>ที่อยู่จัดส่ง</h3>
            <input v-model="address" class="address-input" placeholder="กรอกที่อยู่จัดส่ง" :class="{ invalid: addressError }" />
            <div v-if="addressError" class="input-error">{{ addressError }}</div>
            <h3 style="margin-top:18px;">เบอร์โทรศัพท์</h3>
            <input v-model="phone" class="address-input" placeholder="กรอกเบอร์โทรศัพท์" :class="{ invalid: phoneError }" />
            <div v-if="phoneError" class="input-error">{{ phoneError }}</div>
            <div class="cart-actions" style="margin-top:32px; display:flex; gap:12px;">
              <button type="button" class="cart-clear" @click="prevStep" style="background:#888;">ย้อนกลับ</button>
              <button type="submit" class="checkout-btn">ถัดไป</button>
            </div>
          </form>
        </template>

        <!-- STEP 3: ยืนยันคำสั่งซื้อ -->
        <template v-else-if="step === 3">
          <div class="confirm-section">
            <h3>ตรวจสอบข้อมูลก่อนยืนยัน</h3>
            <div class="confirm-info">
              <div><b>ที่อยู่จัดส่ง:</b> {{ address }}</div>
              <div><b>เบอร์โทรศัพท์:</b> {{ phone }}</div>
            </div>
            <ul class="cart-list" style="margin-top:18px;">
              <li v-for="(item, idx) in cart.items" :key="idx" class="cart-item">
                <img :src="item.image" class="cart-img" alt="product" @error="onImgError($event)" />
                <div class="cart-info">
                  <div class="cart-name">{{ item.name }}</div>
                  <div class="cart-price">฿{{ formatPrice(item.price) }}</div>
                  <div v-if="item.oldPrice" class="cart-oldprice">฿{{ formatPrice(item.oldPrice) }}</div>
                  <div class="cart-id">รหัสสินค้า: {{ item.id }}</div>
                </div>
                <div class="cart-qty">
                  <span>จำนวน: {{ item.qty }}</span>
                </div>
              </li>
            </ul>
            <div class="cart-actions" style="margin-top:32px; display:flex; gap:12px;">
              <button type="button" class="cart-clear" @click="prevStep" style="background:#888;">ย้อนกลับ</button>
              <button type="button" class="checkout-btn" @click="submitOrder">ยืนยันคำสั่งซื้อ</button>
            </div>
          </div>
        </template>
      </div>
      <!-- สรุปยอดรวม -->
      <div v-if="cart.items.length > 0" class="cart-right">
        <div class="summary-card">
          <h3>ยอดรวมทั้งหมด</h3>
          <div class="summary-row">
            <span>ค่าจัดส่ง:</span>
            <span>฿{{ formatPrice(shipping) }}</span>
          </div>
          <div class="summary-row">
            <span>ราคาก่อนภาษี:</span>
            <span>฿{{ formatPrice(beforeVat) }}</span>
          </div>
          <div class="summary-row">
            <span>ภาษี VAT 0.10%:</span>
            <span>฿{{ formatPrice(vat) }}</span>
          </div>
          <div class="summary-row">
            <span>ส่วนลดทั้งหมด:</span>
            <span>-฿{{ formatPrice(discount) }}</span>
          </div>
          <div class="summary-row total">
            <span>ยอดรวม (รวมภาษีมูลค่าเพิ่ม)</span>
            <span>฿{{ formatPrice(total) }}</span>
          </div>
          <button v-if="step === 1" class="checkout-btn" @click="nextStep">ดำเนินการต่อ</button>
          <div class="summary-note">
            <div><i class="fa fa-truck"></i> ส่งฟรีทั่วไทย ซื้อครบ 5,000 บาทขึ้นไป</div>
            <div><i class="fa fa-credit-card"></i> ผ่อนสูงสุด 10 เดือน</div>
            <div><i class="fa fa-gift"></i> รับเองที่ร้านลด 1000.-</div>
            <div><i class="fa fa-undo"></i> เปลี่ยนคืนง่าย ภายใน 7 วัน <span class="note-red">*</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
function onImgError(e) {
  e.target.src = '/no-image.png' // ใส่ไฟล์ no-image.png ไว้ใน public ด้วย
}
import { ref, computed } from 'vue'
import { useCartStore } from '@/stores/cartStore'
const cart = useCartStore()
const step = ref(1)
const address = ref('')
const phone = ref('')
const addressError = ref('')
const phoneError = ref('')

// คำนวณยอดรวม
const shipping = computed(() => cart.items.length > 0 ? 0 : 0)
const beforeVat = computed(() =>
  cart.items.reduce((sum, item) => sum + item.price * item.qty, 0)
)
const vat = computed(() => +(beforeVat.value * 0.0010).toFixed(2))
const discount = computed(() =>
  cart.items.reduce((sum, item) => sum + ((item.oldPrice ? item.oldPrice - item.price : 0) * item.qty), 0)
)
const total = computed(() => beforeVat.value + vat.value - discount.value + shipping.value)

function formatPrice(val) {
  return Number(val).toLocaleString('en-US', { minimumFractionDigits: 1 })
}
function remove(idx) {
  cart.removeFromCart(idx)
}
function increase(idx) {
  cart.items[idx].qty++
}
function decrease(idx) {
  if (cart.items[idx].qty > 1) cart.items[idx].qty--
}
function nextStep() {
  if (step.value === 1) {
    step.value = 2
    return
  }
  // validate
  addressError.value = ''
  phoneError.value = ''
  if (!address.value || address.value.length < 8) {
    addressError.value = 'กรุณากรอกที่อยู่ให้ครบถ้วน'
  }
  if (!phone.value || !/^0[689]\d{8}$/.test(phone.value)) {
    phoneError.value = 'กรุณากรอกเบอร์โทรศัพท์ที่ถูกต้อง'
  }
  if (addressError.value || phoneError.value) return
  step.value = 3
}
function prevStep() {
  if (step.value > 1) step.value--
}
function submitOrder() {
  alert('สั่งซื้อสำเร็จ! ขอบคุณสำหรับการสั่งซื้อ')
  cart.clearCart()
  step.value = 1
  address.value = ''
  phone.value = ''
}
</script>

<style scoped>
.cart-main {
  max-width: 1200px;
  margin: 36px auto 0 auto;
  padding: 24px 16px 48px 16px;
  display: flex;
  flex-direction: column;
  min-height: 80vh;
  font-family: 'Prompt', 'Kanit', Arial, sans-serif;
}

.cart-steps {
  display: flex;
  gap: 18px;
  margin-bottom: 28px;
  font-size: 1.1rem;
}
.step {
  padding: 8px 18px;
  border-radius: 18px;
  background: #222;
  color: #fff;
  opacity: 0.5;
  transition: 0.2s;
}
.step.active {
  background: linear-gradient(90deg, #ff5e62 0%, #ff9966 100%);
  color: #fff;
  opacity: 1;
  font-weight: bold;
  box-shadow: 0 2px 12px #ff996633;
}

.cart-content {
  display: flex;
  gap: 32px;
  align-items: flex-start;
  flex-wrap: wrap;
}

.cart-left {
  flex: 1 1 420px;
  min-width: 340px;
}

.cart-right {
  width: 340px;
  min-width: 280px;
  margin-top: 12px;
}

.cart-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.cart-item {
  display: flex;
  align-items: center;
  background: #181818;
  border-radius: 14px;
  margin-bottom: 18px;
  padding: 18px 16px;
  box-shadow: 0 2px 12px #0002;
  gap: 18px;
}

.cart-img {
  width: 72px;
  height: 72px;
  object-fit: cover;
  border-radius: 10px;
  background: #fff;
  border: 1px solid #eee;
}

.cart-info {
  flex: 1;
  min-width: 0;
}

.cart-name {
  font-size: 1.08rem;
  font-weight: 600;
  color: #fff;
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cart-price {
  color: #ff9966;
  font-size: 1.05rem;
  font-weight: bold;
  margin-bottom: 2px;
}

.cart-oldprice {
  color: #bbb;
  text-decoration: line-through;
  font-size: 0.98rem;
}

.cart-id {
  color: #888;
  font-size: 0.95rem;
}

.cart-qty {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 12px;
}

.qty-btn {
  background: #222;
  color: #fff;
  border: none;
  border-radius: 50%;
  width: 28px;
  height: 28px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background 0.2s;
}
.qty-btn:hover {
  background: #ff9966;
  color: #fff;
}

.cart-remove {
  background: none;
  border: none;
  color: #ff5e62;
  font-size: 1.2rem;
  margin-left: 10px;
  cursor: pointer;
  transition: color 0.2s;
}
.cart-remove:hover {
  color: #ff9966;
}

.cart-empty {
  color: #bbb;
  font-size: 1.1rem;
  text-align: center;
  margin: 32px 0;
}

.cart-actions {
  margin-top: 18px;
  display: flex;
  gap: 12px;
}

.cart-clear {
  background: #444;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 8px 18px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s;
}
.cart-clear:hover {
  background: #ff5e62;
}

.checkout-btn {
  background: linear-gradient(90deg, #ff5e62 0%, #ff9966 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 8px 22px;
  font-size: 1.08rem;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 2px 12px #ff996633;
  transition: background 0.2s, box-shadow 0.2s;
}
.checkout-btn:hover {
  background: linear-gradient(90deg, #ff9966 0%, #ff5e62 100%);
  box-shadow: 0 4px 18px #ff996644;
}

.summary-card {
  background: #181818;
  border-radius: 18px;
  box-shadow: 0 4px 24px #0001;
  padding: 32px 28px;
  color: #fff;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 1.05rem;
}
.summary-row.total {
  font-size: 1.15rem;
  font-weight: bold;
  color: #ff9966;
  margin-top: 18px;
  margin-bottom: 18px;
}

.summary-note {
  margin-top: 18px;
  font-size: 0.98rem;
  color: #bbb;
}
.summary-note i {
  margin-right: 6px;
  color: #ff9966;
}
.note-red {
  color: #ff5e62;
}

.address-section {
  background: #181818;
  border-radius: 14px;
  padding: 28px 22px;
  box-shadow: 0 2px 12px #0002;
  color: #fff;
  margin-bottom: 18px;
}

.address-input {
  width: 100%;
  padding: 10px 12px;
  border-radius: 7px;
  border: 1.5px solid #444;
  background: #222;
  color: #fff;
  font-size: 1.05rem;
  margin-top: 8px;
  margin-bottom: 8px;
  transition: border 0.2s, background 0.2s;
}
.address-input:focus {
  border: 1.5px solid #ff9966;
  background: #181818;
  outline: none;
}

.input-error {
  color: #ff5e62;
  font-size: 0.98rem;
  margin-top: 4px;
  margin-bottom: 8px;
}

.confirm-section {
  background: #181818;
  border-radius: 18px;
  box-shadow: 0 4px 24px #0001;
  padding: 32px 28px;
  color: #fff;
}
.confirm-info {
  font-size: 1.05rem;
  color: #fff;
  margin-bottom: 18px;
  line-height: 1.7;
}

/* Responsive */
@media (max-width: 900px) {
  .cart-content {
    flex-direction: column;
    gap: 0;
  }
  .cart-right {
    width: 100%;
    margin-top: 28px;
  }
}
@media (max-width: 600px) {
  .cart-main {
    padding: 8px 2vw 32px 2vw;
  }
  .summary-card,
  .confirm-section,
  .address-section {
    padding: 18px 6vw;
  }
  .cart-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  .cart-img {
    width: 56px;
    height: 56px;
  }
}
</style>