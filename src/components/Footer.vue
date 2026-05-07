<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="contact-info">
        <h3>联系方式</h3>
        <div class="social-links">
          <a
            href="https://www.xiaohongshu.com/user/profile/295385994"
            target="_blank"
            class="social-link"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <span>小红书: monkey</span>
          </a>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="copyright">© 2024 monkey. All rights reserved.</p>
        <div class="footer-stars">
          <span v-for="i in 5" :key="i" class="footer-star">✦</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 60px 20px 30px;
  position: relative;
  z-index: 1;
  background: rgba(10, 10, 15, 0.8);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}

.contact-info h3 {
  font-size: 24px;
  margin-bottom: 20px;
  background: linear-gradient(135deg, var(--glow-blue), var(--glow-purple));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: glowPulse 3s ease-in-out infinite;
}

.social-links {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 40px;
}

.social-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 24px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 50px;
  color: var(--star-white);
  text-decoration: none;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.social-link::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, var(--glow-blue), var(--glow-purple));
  opacity: 0;
  transition: opacity 0.3s ease;
}

.social-link:hover::before {
  opacity: 0.2;
}

.social-link:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: var(--glow-blue);
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0, 217, 255, 0.3);
}

.social-link svg {
  width: 20px;
  height: 20px;
  position: relative;
  z-index: 1;
}

.social-link span {
  position: relative;
  z-index: 1;
}

.footer-bottom {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
}

.copyright {
  color: rgba(255, 255, 255, 0.4);
  font-size: 14px;
}

.footer-stars {
  display: flex;
  gap: 10px;
}

.footer-star {
  color: var(--glow-blue);
  font-size: 12px;
  opacity: 0.5;
  animation: twinkle 2s ease-in-out infinite;
}

.footer-star:nth-child(1) { animation-delay: 0s; }
.footer-star:nth-child(2) { animation-delay: 0.2s; }
.footer-star:nth-child(3) { animation-delay: 0.4s; }
.footer-star:nth-child(4) { animation-delay: 0.6s; }
.footer-star:nth-child(5) { animation-delay: 0.8s; }

@keyframes glowPulse {
  0%, 100% {
    filter: drop-shadow(0 0 10px rgba(0, 217, 255, 0.5));
  }
  50% {
    filter: drop-shadow(0 0 20px rgba(157, 78, 221, 0.8));
  }
}

@media (max-width: 768px) {
  .social-links {
    flex-direction: column;
    align-items: center;
  }
}
</style>
