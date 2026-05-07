<template>
  <div class="star-background" ref="backgroundRef">
    <canvas ref="canvasRef" class="star-canvas"></canvas>

    <div
      v-for="star in staticStars"
      :key="star.id"
      class="star"
      :style="{
        left: star.x + '%',
        top: star.y + '%',
        width: star.size + 'px',
        height: star.size + 'px',
        animationDelay: star.delay + 's',
        animationDuration: star.duration + 's'
      }"
    ></div>

    <div
      v-for="meteor in meteors"
      :key="'meteor-' + meteor.id"
      class="meteor"
      :style="{
        left: meteor.x + '%',
        top: meteor.y + '%',
        animationDelay: meteor.delay + 's'
      }"
    ></div>

    <div class="nebula"></div>
    <div class="nebula nebula-2"></div>
    <div class="nebula nebula-3"></div>

    <div
      v-if="mouseGlow.show"
      class="mouse-glow"
      :style="{
        left: mouseGlow.x + 'px',
        top: mouseGlow.y + 'px'
      }"
    ></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const backgroundRef = ref(null)
const canvasRef = ref(null)
const staticStars = ref([])
const meteors = ref([])
const mouseGlow = ref({ x: 0, y: 0, show: false })

let ctx = null
let animationFrameId = null
let particles = []
const mouse = { x: 0, y: 0 }

onMounted(() => {
  initStaticStars()
  initMeteors()
  initCanvas()
  initMouseTracking()
})

onUnmounted(() => {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId)
  }
  window.removeEventListener('resize', resizeCanvas)
  window.removeEventListener('mousemove', handleMouseMove)
})

function initStaticStars() {
  for (let i = 0; i < 100; i++) {
    staticStars.value.push({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 3,
      duration: Math.random() * 2 + 2
    })
  }
}

function initMeteors() {
  for (let i = 0; i < 5; i++) {
    meteors.value.push({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 50,
      delay: i * 3 + Math.random() * 2
    })
  }
}

function initCanvas() {
  const canvas = canvasRef.value
  ctx = canvas.getContext('2d')
  resizeCanvas()
  window.addEventListener('resize', resizeCanvas)
  animate()
}

function resizeCanvas() {
  const canvas = canvasRef.value
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
}

function initMouseTracking() {
  window.addEventListener('mousemove', handleMouseMove)
}

function handleMouseMove(e) {
  mouse.x = e.clientX
  mouse.y = e.clientY
  mouseGlow.value.x = e.clientX - 100
  mouseGlow.value.y = e.clientY - 100
  mouseGlow.value.show = true

  // 添加粒子
  if (Math.random() > 0.7) {
    particles.push({
      x: mouse.x,
      y: mouse.y,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      life: 1,
      size: Math.random() * 3 + 1,
      hue: Math.random() * 60 + 180
    })
  }
}

function animate() {
  ctx.clearRect(0, 0, canvasRef.value.width, canvasRef.value.height)

  // 更新和绘制粒子
  particles = particles.filter(p => p.life > 0)

  particles.forEach(p => {
    p.x += p.vx
    p.y += p.vy
    p.life -= 0.02
    p.vx *= 0.99
    p.vy *= 0.99

    ctx.beginPath()
    ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2)
    ctx.fillStyle = `hsla(${p.hue}, 100%, 70%, ${p.life * 0.8})`
    ctx.fill()

    // 粒子发光效果
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.size * p.life * 2, 0, Math.PI * 2)
    ctx.fillStyle = `hsla(${p.hue}, 100%, 70%, ${p.life * 0.3})`
    ctx.fill()
  })

  // 连接附近的星星
  staticStars.value.forEach((star, i) => {
    const sx = (star.x / 100) * window.innerWidth
    const sy = (star.y / 100) * window.innerHeight

    const dist = Math.hypot(mouse.x - sx, mouse.y - sy)

    if (dist < 150) {
      ctx.beginPath()
      ctx.moveTo(mouse.x, mouse.y)
      ctx.lineTo(sx, sy)
      ctx.strokeStyle = `rgba(0, 217, 255, ${1 - dist / 150})`
      ctx.lineWidth = 0.5
      ctx.stroke()
    }
  })

  animationFrameId = requestAnimationFrame(animate)
}
</script>

<style scoped>
.star-background {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  overflow: hidden;
}

.star-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.star {
  position: absolute;
  background: white;
  border-radius: 50%;
  animation: twinkle infinite ease-in-out;
}

.meteor {
  position: absolute;
  width: 2px;
  height: 80px;
  background: linear-gradient(to bottom, rgba(255, 255, 255, 0.8), transparent);
  animation: meteor 8s linear infinite;
  transform: rotate(-45deg);
  transform-origin: top center;
}

.nebula {
  position: absolute;
  width: 600px;
  height: 600px;
  background: radial-gradient(ellipse at center,
    rgba(123, 44, 191, 0.15) 0%,
    rgba(15, 52, 96, 0.08) 50%,
    transparent 70%);
  border-radius: 50%;
  top: -200px;
  right: -200px;
  animation: float 20s infinite ease-in-out;
}

.nebula-2 {
  top: auto;
  bottom: -200px;
  right: auto;
  left: -200px;
  background: radial-gradient(ellipse at center,
    rgba(0, 217, 255, 0.12) 0%,
    rgba(123, 44, 191, 0.08) 50%,
    transparent 70%);
  animation: float 25s infinite ease-in-out reverse;
}

.nebula-3 {
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 800px;
  height: 800px;
  background: radial-gradient(ellipse at center,
    rgba(157, 78, 221, 0.1) 0%,
    transparent 60%);
  animation: pulse 15s infinite ease-in-out;
}

.mouse-glow {
  position: fixed;
  width: 200px;
  height: 200px;
  background: radial-gradient(circle,
    rgba(0, 217, 255, 0.15) 0%,
    rgba(157, 78, 221, 0.1) 30%,
    transparent 70%);
  border-radius: 50%;
  pointer-events: none;
  transform: translate(-50%, -50%);
  transition: opacity 0.3s ease;
  z-index: 1;
}

@keyframes meteor {
  0% {
    transform: translateY(-100vh) rotate(-45deg);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) rotate(-45deg);
    opacity: 0;
  }
}

@keyframes pulse {
  0%, 100% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 0.5;
  }
  50% {
    transform: translate(-50%, -50%) scale(1.2);
    opacity: 0.8;
  }
}
</style>
