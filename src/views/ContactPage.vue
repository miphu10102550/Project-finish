<template>
  <div class="center-page">
    <div class="contact-card animate-pop">
      <h2>ติดต่อโครงการ</h2>
      <p>
        <span class="icon">📧</span> อีเมล: <a href="mailto:Phuwanairuengoon@email.com">Phuwanairuengoon@email.com</a><br>
        <span class="icon">📞</span> โทร: <a href="tel:0925568137">092-5568137</a>
      </p>
    </div>
  </div>
</template>

<style scoped>
.center-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #232526 0%, #414345 100%);
  animation: fadeInBg 1.2s;
}
@keyframes fadeInBg {
  from { opacity: 0; }
  to { opacity: 1; }
}
.contact-card {
  background: rgba(34,34,34,0.97);
  color: #fff;
  padding: 2.5rem 2rem;
  border-radius: 30px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.5);
  min-width: 400px;
  max-width: 90vw;
  text-align: center;
  transition: transform 0.2s, box-shadow 0.2s;
  border: 2px solid #4ec948;
  position: relative;
}
.contact-card:hover {
  transform: translateY(-8px) scale(1.03);
  box-shadow: 0 16px 48px #4ec94855;
  border-color: #3399ff;
}
.animate-pop {
  animation: popIn 0.8s cubic-bezier(.68,-0.55,.27,1.55);
}
@keyframes popIn {
  0% { transform: scale(0.7); opacity: 0; }
  80% { transform: scale(1.05); opacity: 1; }
  100% { transform: scale(1); }
}
.contact-card h2 {
  font-size: 2.3rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
  letter-spacing: 1px;
  color: #4ec948;
  text-shadow: 0 2px 8px #0008;
}
.contact-card p {
  font-size: 1.2rem;
  font-weight: 500;
  margin-top: 1.2rem;
  line-height: 2;
}
.contact-card a {
  color: #4ec9ff;
  text-decoration: none;
  transition: color 0.2s;
  font-weight: bold;
}
.contact-card a:hover {
  color: #4ec948;
  text-decoration: underline;
}
.icon {
  font-size: 1.3em;
  vertical-align: middle;
  margin-right: 0.3em;
}
</style>