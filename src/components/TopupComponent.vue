<template>
  <div>
    <div class="truemoney-bg">
      <div class="truemoney-header">
        <div class="truemoney-title">ซองอั่งเปา<br /><span>True Money Wallet</span></div>
      </div>
      <img src="@/image/สอนสร้างซอง.png" class="truemoney-howto" alt="วิธีสร้างซองอั่งเปา" />
      <div class="truemoney-note">
        <span style="color:#ff2e4d;font-weight:bold;">หมายเหตุ</span><br>
        โปรดตรวจสอบซองอั่งเปาของท่านตามรูปวิธีการเติมเงิน
      </div>
      <div class="truemoney-fee">
        <span class="fee-green">ไม่มีค่าธรรมเนียม <span>0%</span></span>
      </div>
      <div class="truemoney-link-label">ลิงค์ซองอั่งเปา</div>
      <input
        class="truemoney-link-input"
        type="text"
        v-model="truemoneyLink"
        placeholder="https://gift.truemoney.com/campaign/?v=xxxxxxxxxx"
      />
      <button class="truemoney-btn" @click="submitTopup" :disabled="loading || !truemoneyLink">
        <span v-if="loading">กำลังส่งข้อมูล...</span>
        <span v-else>เติมเงิน</span>
      </button>
      <button class="truemoney-back" @click="goBack">ย้อนกลับ</button>
      <div v-if="success" class="truemoney-success">ส่งข้อมูลสำเร็จ!</div>
      <div v-if="error" class="truemoney-error">{{ error }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TrueMoneyTopup',
  data() {
    return {
      truemoneyLink: '',
      loading: false,
      success: false,
      error: ''
    }
  },
  methods: {
    async submitTopup() {
      if (!this.truemoneyLink) return;
      this.loading = true;
      this.success = false;
      this.error = '';
      try {
        // ตัวอย่างการส่งข้อมูลไป backend (เปลี่ยน URL และ payload ตามจริง)
        const response = await fetch('https://your-backend-api.com/api/topup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'truemoney',
            link: this.truemoneyLink,
            // เพิ่มข้อมูลอื่นๆ เช่น userId, amount ฯลฯ ได้ที่นี่
          })
        });
        if (!response.ok) throw new Error('เกิดข้อผิดพลาดในการส่งข้อมูล');
        this.success = true;
        this.truemoneyLink = '';
      } catch (e) {
        this.error = e.message || 'เกิดข้อผิดพลาด';
      } finally {
        this.loading = false;
      }
    },
    goBack() {
      // กลับไปหน้าเลือกช่องทาง
      this.$emit('back');
      // หรือถ้าใช้ selected: this.selected = null;
    }
  }
}
</script>

<style scoped>
.truemoney-bg {
  background: #111319;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding-top: 32px;
}
.truemoney-header {
  text-align: center;
  margin-bottom: 18px;
}
.truemoney-title {
  color: #b8d0ff;
  font-size: 2rem;
  font-weight: bold;
}
.truemoney-title span {
  color: #fff;
  font-size: 1.1rem;
  font-weight: 400;
}
.truemoney-howto {
  width: 420px;
  max-width: 90vw;
  border-radius: 18px;
  margin-bottom: 18px;
  margin-top: 8px;
  box-shadow: 0 2px 16px #0006;
}
.truemoney-note {
  color: #ff2e4d;
  text-align: center;
  font-size: 1.1rem;
  margin-bottom: 8px;
  margin-top: 8px;
}
.truemoney-fee {
  color: #00e676;
  text-align: center;
  font-size: 1.1rem;
  margin-bottom: 8px;
}
.fee-green {
  color: #00e676;
  background: #1b2b1b;
  border-radius: 8px;
  padding: 2px 8px;
  font-size: 1rem;
}
.truemoney-link-label {
  color: #fff;
  margin-top: 12px;
  margin-bottom: 4px;
  font-weight: bold;
}
.truemoney-link-input {
  width: 350px;
  max-width: 90vw;
  padding: 10px;
  border-radius: 10px;
  border: 1.5px solid #fff2;
  background: #232323;
  color: #fff;
  font-size: 1rem;
  margin-bottom: 18px;
  text-align: center;
}
.truemoney-btn {
  width: 350px;
  max-width: 90vw;
  padding: 12px 0;
  background: linear-gradient(90deg, #ff2e4d 0%, #ff5a36 100%);
  color: #fff;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  margin-bottom: 12px;
  margin-top: 8px;
  transition: background 0.2s;
}
.truemoney-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.truemoney-btn:hover:enabled {
  background: linear-gradient(90deg, #ff5a36 0%, #ff2e4d 100%);
}
.truemoney-back {
  width: 350px;
  max-width: 90vw;
  padding: 10px 0;
  background: #232323;
  color: #fff;
  border: none;
  border-radius: 12px;
  font-size: 1.05rem;
  font-weight: bold;
  cursor: pointer;
  margin-bottom: 12px;
  transition: background 0.2s;
}
.truemoney-back:hover {
  background: #444;
}
.truemoney-success {
  color: #00e676;
  margin-top: 10px;
  font-weight: bold;
}
.truemoney-error {
  color: #ff2e4d;
  margin-top: 10px;
  font-weight: bold;
}
</style>