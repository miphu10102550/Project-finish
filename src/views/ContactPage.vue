<template>
  <div class="contact-bg">
    <div class="center-page">
      <div class="contact-card animate-pop">
        <h2>ติดต่อเรา</h2>
        <div class="contact-list">
          <div class="contact-item">
            <span class="icon-svg">
              <svg width="28" height="28" fill="none" stroke="#4ec9ff" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="4"/><path d="M2 6.5 12 14l10-7.5"/></svg>
            </span>
            <span>อีเมล: <a href="mailto:Phuwanairuengoon@email.com">Phuwanairuengoon@email.com</a></span>
          </div>
          <div class="contact-item">
            <span class="icon-svg">
              <svg width="28" height="28" fill="none" stroke="#4ec948" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.72 19.72 0 0 1 3.08 5.18 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.72c.13.81.36 1.6.68 2.34a2 2 0 0 1-.45 2.11l-1.27 1.27a16 16 0 0 0 6.29 6.29l1.27-1.27a2 2 0 0 1 2.11-.45c.74.32 1.53.55 2.34.68A2 2 0 0 1 22 16.92z"/></svg>
            </span>
            <span>โทร: <a href="tel:0925568137">092-5568137</a></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

. 
<style scoped>
.contact-bg {
  min-height: 100vh;
  width: 100vw;
  background: linear-gradient(135deg, #232526 0%, #414345 60%, #4ec9ff 180%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow-x: hidden;
}
.center-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100vw;
  animation: fadeInBg 1.2s;
  position: relative;
  z-index: 2;
}
@keyframes fadeInBg {
  from { opacity: 0; }
  to { opacity: 1; }
}
.contact-card {
  background: rgba(34,34,34,0.85);
  color: #fff;
  padding: 2.8rem 2.2rem;
  border-radius: 36px;
  box-shadow: 0 12px 48px #4ec94833, 0 2px 8px #3399ff44;
  min-width: 340px;
  max-width: 92vw;
  text-align: center;
  transition: transform 0.2s, box-shadow 0.2s, border 0.2s;
  border: 2.5px solid #4ec948;
  position: relative;
  backdrop-filter: blur(2px);
  animation: popIn 0.8s cubic-bezier(.68,-0.55,.27,1.55);
}
.contact-card:hover {
  transform: translateY(-8px) scale(1.04);
  box-shadow: 0 24px 64px #4ec94855, 0 4px 16px #3399ff55;
  border-color: #3399ff;
}
@keyframes popIn {
  0% { transform: scale(0.7); opacity: 0; }
  80% { transform: scale(1.05); opacity: 1; }
  100% { transform: scale(1); }
}
.contact-card h2 {
  font-size: 2.4rem;
  font-weight: bold;
  margin-bottom: 2.2rem;
  letter-spacing: 1.5px;
  color: #4ec948;
  text-shadow: 0 2px 12px #0008, 0 1px 8px #4ec94844;
}
.contact-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  align-items: flex-start;
  margin: 0 auto;
  max-width: 420px;
}
.contact-item {
  display: flex;
  align-items: center;
  gap: 1.1rem;
  font-size: 1.18rem;
  background: rgba(255,255,255,0.04);
  border-radius: 16px;
  padding: 1.1rem 1.3rem;
  box-shadow: 0 2px 8px #4ec94822;
  width: 100%;
  transition: box-shadow 0.18s, background 0.18s;
}
.contact-item:hover {
  background: rgba(78,201,72,0.08);
  box-shadow: 0 4px 16px #4ec94844;
}
.icon-svg {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #181c2b;
  border-radius: 50%;
  width: 44px;
  height: 44px;
  box-shadow: 0 2px 8px #4ec9ff33;
  margin-right: 0.2em;
}
.contact-item a {
  color: #4ec9ff;
  text-decoration: none;
  transition: color 0.2s, text-shadow 0.2s;
  font-weight: bold;
  text-shadow: 0 1px 6px #4ec9ff33;
}
.contact-item a:hover {
  color: #4ec948;
  text-decoration: underline;
  text-shadow: 0 2px 8px #4ec94855;
}
@media (max-width: 600px) {
  .contact-card {
    min-width: 0;
    padding: 1.2rem 0.5rem;
    border-radius: 18px;
  }
  .contact-list {
    max-width: 98vw;
    gap: 1rem;
  }
  .contact-item {
    font-size: 1rem;
    padding: 0.7rem 0.7rem;
    border-radius: 10px;
  }
  .icon-svg {
    width: 32px;
    height: 32px;
  }
  .contact-card h2 {
    font-size: 1.3rem;
    margin-bottom: 1.1rem;
  }
}
</style>