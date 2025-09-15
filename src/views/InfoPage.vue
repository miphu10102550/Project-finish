<template>
  <div class="category-bg">
    <div class="category-title">
      รายการหมวดหมู่<br />
      <span>Category List</span>
    </div>
    <div class="category-row-center">
      <div class="category-card">
        <div class="category-img-wrap">
          <img src="@/image/20.png" class="category-img" alt="Maru Hub" />
          <span class="hot-badge">HOT</span>
        </div>
        <div class="category-name">คอมประกอบ Next IT</div>
        <button class="category-btn" @click="$router.push({ name: 'ShopComponent1' })">
        <span class="icon-cart"></span> เลือกดูสินค้า
        </button>
        </div>
        <div class="category-card">
        <div class="category-img-wrap">
          <img src="@/image/25.png" class="category-img" alt="PC Executor" />
        </div>
        <div class="category-name">โปรโมชั่น 8.8 Next IT</div>
        <button class="category-btn" @click="$router.push({ name: 'ShopComponent2' })">
        <span class="icon-cart"></span> เลือกดูสินค้า
        </button>
      </div>

        <!-- New category card, same style as above -->
        <div class="category-card">
          <div class="category-img-wrap">
            <img src="@/image/29.png" class="category-img" alt="PC Executor" />
          </div>
          <div class="category-name">มือถือ Next IT</div>
          <button class="category-btn" @click="$router.push({ name: 'ShopComponent3' })">
            <span class="icon-cart"></span> เลือกดูสินค้า
          </button>
        </div>
      </div>
      <div class="category-row-center">
      <div class="category-card">
        <div class="category-img-wrap">
          <img src="@/image/47.png" class="category-img" alt="โน๊ตบุ๊ค Next IT" />
        </div>
        <div class="category-name">โน๊ตบุ๊ค Next IT</div>
        <button class="category-btn" @click="$router.push({ name: 'ShopComponent4' })">
          <span class="icon-cart"></span> เลือกดูสินค้า
        </button>
      </div>
      <div class="category-card">
        <div class="category-img-wrap">
          <img src="@/image/48.png" class="category-img" alt="อุปกรณ์เกมมิ่ง Next IT" />
        </div>
        <div class="category-name">อุปกรณ์เกมมิ่ง Next IT</div>
        <button class="category-btn" @click="$router.push({ name: 'ShopComponent5' })">
          <span class="icon-cart"></span> เลือกดูสินค้า
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'InfoPage'
}
</script>

<style scoped>
.category-bg {
  min-height: 100vh;
  background: #111319;
  padding: 32px 0 0 0;
}
.category-title {
  color: #ff2e4d;
  font-size: 2rem;
  font-weight: bold;
  text-align: center;
  margin-bottom: 18px;
  font-family: 'Kanit', 'Prompt', Arial, sans-serif;
  letter-spacing: 1px;
}
.category-title span {
  color: #ff5a36;
  font-size: 1.1rem;
  font-weight: 500;
  font-family: 'Kanit', 'Prompt', Arial, sans-serif;
}
.category-row-center {
  display: flex;
  gap: 32px;
  justify-content: center;
  align-items: center;
  margin-top: 24px;
}
.category-card {
  background: #181818;
  border-radius: 16px;
  border: 1.5px solid #fff2;
  width: 520px;
  min-height: 240px;
  display: flex;
  flex-direction: column;
  padding: 18px;
  box-shadow: 0 2px 16px #0006;
  position: relative;
  margin-bottom: 24px;
  align-items: center;
}
.category-img-wrap {
  position: relative;
  width: 100%;
  height: 110px;
  margin-bottom: 12px;
  overflow: hidden;
  border-radius: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.category-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12px;
}
.hot-badge {
  position: absolute;
  top: 8px;
  right: 12px;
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
.category-name {
  font-size: 1.4rem;
  font-weight: bold;
  margin-bottom: 16px;
  margin-top: 8px;
  font-family: 'Kanit', 'Prompt', Arial, sans-serif;
  letter-spacing: 0.5px;
  text-align: center;
}
.category-btn {
  margin-top: auto;
  background: linear-gradient(90deg, #ff2e4d 0%, #ff5a36 100%);
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 1.08rem;
  font-weight: bold;
  padding: 10px 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 2px 8px #0003;
  transition: background 0.18s;
  font-family: 'Kanit', 'Prompt', Arial, sans-serif;
}
.category-btn:hover {
  background: linear-gradient(90deg, #ff5a36 0%, #ff2e4d 100%);
}
.icon-cart {
  display: inline-block;
  width: 20px;
  height: 20px;
  background: url('https://cdn-icons-png.flaticon.com/512/1170/1170678.png') no-repeat center/contain;
  vertical-align: middle;
}
@media (max-width: 1100px) {
  .category-row-center {
    flex-direction: column;
    gap: 24px;
    align-items: center;
  }
  .category-card {
    width: 95vw;
    min-width: 0;
  }
}
</style>
<style scoped>
.banner-row {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  justify-content: center;
  align-items: center;
  margin-bottom: 32px;
  margin-top: 0;
}
.banner-img {
  max-width: 100%;
  width: 700px;
  min-width: 320px;
  border-radius: 18px;
  box-shadow: 0 4px 24px #0005;
  background: #222;
  object-fit: cover;
  margin: 0 auto;
  display: block;
  transition: transform 0.18s, box-shadow 0.18s;
}
.banner-img:hover {
  transform: scale(1.03) translateY(-4px);
  box-shadow: 0 8px 32px #ff2e4d55, 0 2px 8px #0008;
}
</style>