<template>
  <section class="hero" @mousemove="handleMouseMove">
    <div class="hero-content" :style="contentStyle">
      <h1 class="title">
        <span class="title-main">{{ typedText }}<span class="cursor">|</span></span>
        <span class="title-sub">monkey</span>
      </h1>
      <p class="description">创造梦幻数字体验</p>
      <div class="social-links">
        <a
          href="https://www.xiaohongshu.com/user/profile/295385994"
          target="_blank"
          class="social-link"
        >
          <svg class="social-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
          <span>小红书</span>
        </a>
      </div>
    </div>
    <div class="floating-elements">
      <div
        v-for="(circle, index) in floatingCircles"
        :key="index"
        class="float-circle"
        :class="'float-circle-' + (index + 1)"
        :style="getCircleStyle(index)"
      ></div>
    </div>
    <div class="scroll-indicator">
      <div class="mouse">
        <div class="wheel"></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'

const typedText = ref('')
const fullText = '欢迎来到我的作品空间'
const mousePos = ref({ x: 0, y: 0 })
const floatingCircles = ref([])

let typeIndex = 0
let typeInterval = null

const contentStyle = computed(() => ({
  transform: `translate(${mousePos.value.x * 0.02}px, ${mousePos.value.y * 0.02}px)`
}))

onMounted(() => {
  startTyping()
  initFloatingCircles()
})

onUnmounted(() => {
  if (typeInterval) clearInterval(typeInterval)
})

function startTyping() {
  typeInterval = setInterval(() => {
    if (typeIndex < fullText.length) {
      typedText.value += fullText.charAt(typeIndex)
      typeIndex++
    } else {
      clearInterval(typeInterval)
      setTimeout(() => {
        typedText.value = ''
        typeIndex = 0
        startTyping()
      }, 3000)
    }
  }, 150)
}

function handleMouseMove(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  const x = e.clientX - rect.left - rect.width / 2
  const y = e.clientY - rect.top - rect.height / 2
  mousePos.value = { x, y }
}

function initFloatingCircles() {
  for (let i = 0; i < 5; i++) {
    floatingCircles.value.push({
      baseX: Math.sin(i) * 100,
      baseY: Math.cos(i) * 100,
      duration: 15 + i * 3
    })
  }
}

function getCircleStyle(index) {
  const circle = floatingCircles.value[index]
  const offsetX = Math.sin(Date.now() / 1000 + index) * 20 + mousePos.value.x * (0.03 + index * 0.01)
  const offsetY = Math.cos(Date.now() / 1000 + index) * 20 + mousePos.value.y * (0.03 + index * 0.01)
  return {
    transform: `translate(${circle.baseX + offsetX}px, ${circle.baseY + offsetY}px)`,
    animationDuration: circle.duration + 's'
  }
}
</script>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1;
  padding: 40px 20px;
  overflow: hidden;
}

.hero-content {
  text-align: center;
  animation: fadeInUp 1s ease-out;
  transition: transform 0.1s ease-out;
  will-change: transform;
}

.title {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 30px;
}

.title-main {
  font-size: clamp(36px, 8vw, 96px);
  font-weight: 700;
  background: linear-gradient(135deg, var(--glow-blue) 0%, var(--glow-purple) 50%, var(--nebula-purple) 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradientShift 3s ease infinite;
  letter-spacing: 4px;
  text-shadow: 0 0 40px rgba(0, 217, 255, 0.3);
}

.cursor {
  display: inline-block;
  animation: blink 0.7s infinite;
  color: var(--glow-blue);
  -webkit-text-fill-color: var(--glow-blue);
}

.title-sub {
  font-size: clamp(24px, 4vw, 48px);
  font-weight: 300;
  color: var(--glow-blue);
  letter-spacing: 8px;
  text-transform: uppercase;
  text-shadow: 0 0 20px rgba(0, 217, 255, 0.5);
  animation: glowPulse 2s ease-in-out infinite;
}

.description {
  font-size: clamp(16px, 2vw, 24px);
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 40px;
  letter-spacing: 2px;
  animation: fadeInUp 1s ease-out 0.5s backwards;
}

.social-links {
  display: flex;
  justify-content: center;
  gap: 20px;
  animation: fadeInUp 1s ease-out 0.7s backwards;
}

.social-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px 30px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 50px;
  color: var(--star-white);
  text-decoration: none;
  font-size: 18px;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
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
  border-color: var(--glow-blue);
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0, 217, 255, 0.3);
}

.social-icon {
  width: 24px;
  height: 24px;
  position: relative;
  z-index: 1;
}

.social-link span {
  position: relative;
  z-index: 1;
}

.floating-elements {
  position: absolute;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.float-circle {
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--glow-blue), var(--glow-purple));
  opacity: 0.08;
  filter: blur(40px);
  transition: transform 0.1s ease-out;
}

.float-circle-1 {
  width: 300px;
  height: 300px;
  top: 10%;
  left: 10%;
}

.float-circle-2 {
  width: 200px;
  height: 200px;
  top: 60%;
  right: 10%;
}

.float-circle-3 {
  width: 150px;
  height: 150px;
  bottom: 20%;
  left: 20%;
}

.float-circle-4 {
  width: 250px;
  height: 250px;
  top: 30%;
  right: 30%;
}

.float-circle-5 {
  width: 180px;
  height: 180px;
  bottom: 10%;
  right: 20%;
}

.scroll-indicator {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  animation: fadeInUp 1s ease-out 1.2s backwards;
}

.mouse {
  width: 30px;
  height: 50px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 15px;
  position: relative;
}

.wheel {
  width: 4px;
  height: 10px;
  background: var(--glow-blue);
  border-radius: 2px;
  position: absolute;
  left: 50%;
  top: 10px;
  transform: translateX(-50%);
  animation: scrollWheel 1.5s ease-in-out infinite;
}

@keyframes gradientShift {
  0%, 100% { background-position: 0% center; }
  50% { background-position: 100% center; }
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

@keyframes glowPulse {
  0%, 100% {
    text-shadow: 0 0 20px rgba(0, 217, 255, 0.5);
  }
  50% {
    text-shadow: 0 0 40px rgba(0, 217, 255, 0.8), 0 0 60px rgba(157, 78, 221, 0.6);
  }
}

@keyframes scrollWheel {
  0% { opacity: 1; transform: translateX(-50%) translateY(0); }
  100% { opacity: 0; transform: translateX(-50%) translateY(20px); }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .title-main {
    letter-spacing: 2px;
  }

  .title-sub {
    letter-spacing: 4px;
  }
}
</style>
