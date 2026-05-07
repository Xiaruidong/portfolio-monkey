<template>
  <section class="portfolio" ref="portfolioRef">
    <div class="container">
      <h2 class="section-title">作品展示</h2>
      <p class="section-subtitle">精选设计作品</p>

      <div class="gallery">
        <div
          v-for="(item, index) in portfolioItems"
          :key="index"
          class="gallery-item"
          :class="{ 'visible': visibleItems.has(index) }"
          :style="{ animationDelay: index * 0.1 + 's' }"
          @mouseenter="handleItemHover(index, $event)"
          @mouseleave="handleItemLeave"
          @mousemove="handleItemMove($event)"
        >
          <div class="item-image">
            <div class="placeholder-image">
              <span>{{ item.title.charAt(item.title.length - 1) }}</span>
              <div class="image-overlay"></div>
            </div>
            <div class="item-number">0{{ index + 1 }}</div>
          </div>
          <div class="item-info">
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
            <div class="item-tags">
              <span
                v-for="(tag, tagIndex) in item.tags"
                :key="tagIndex"
                class="tag"
              >{{ tag }}</span>
            </div>
          </div>
          <div class="item-glow" :style="glowStyle"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const portfolioRef = ref(null)
const visibleItems = ref(new Set())
const glowStyle = ref({ x: '0px', y: '0px', opacity: 0 })

const portfolioItems = ref([
  {
    title: 'UI设计项目 1',
    description: '移动端应用界面设计',
    tags: ['UI/UX', 'Mobile']
  },
  {
    title: 'UI设计项目 2',
    description: 'Web端产品界面设计',
    tags: ['Web Design', 'Dashboard']
  },
  {
    title: 'UI设计项目 3',
    description: '品牌视觉设计',
    tags: ['Branding', 'Identity']
  },
  {
    title: 'UI设计项目 4',
    description: '交互原型设计',
    tags: ['Prototype', 'Interaction']
  },
  {
    title: 'UI设计项目 5',
    description: '图标系统设计',
    tags: ['Icon', 'System']
  },
  {
    title: 'UI设计项目 6',
    description: '设计规范制定',
    tags: ['Design System', 'Guide']
  }
])

onMounted(() => {
  observeItems()
})

function observeItems() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const index = Array.from(portfolioRef.value?.querySelectorAll('.gallery-item') || [])
          .indexOf(entry.target)
        if (index !== -1) {
          setTimeout(() => {
            visibleItems.value.add(index)
          }, index * 100)
        }
      }
    })
  }, { threshold: 0.2 })

  document.querySelectorAll('.gallery-item').forEach(item => {
    observer.observe(item)
  })
}

function handleItemHover(index, event) {
  const item = event.currentTarget
  item.style.transform = 'translateY(-10px) scale(1.02)'
  glowStyle.value.opacity = 1
}

function handleItemLeave(event) {
  const item = event.currentTarget
  item.style.transform = ''
  glowStyle.value.opacity = 0
}

function handleItemMove(event) {
  const item = event.currentTarget
  const rect = item.getBoundingClientRect()
  const x = event.clientX - rect.left
  const y = event.clientY - rect.top

  glowStyle.value.x = x - 150 + 'px'
  glowStyle.value.y = y - 150 + 'px'
}
</script>

<style scoped>
.portfolio {
  padding: 100px 20px;
  position: relative;
  z-index: 1;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.section-title {
  font-size: clamp(36px, 5vw, 56px);
  font-weight: 700;
  text-align: center;
  margin-bottom: 10px;
  background: linear-gradient(135deg, var(--glow-blue), var(--glow-purple));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: fadeInUp 0.8s ease-out;
}

.section-subtitle {
  text-align: center;
  color: rgba(255, 255, 255, 0.6);
  font-size: 18px;
  margin-bottom: 60px;
  letter-spacing: 2px;
  animation: fadeInUp 0.8s ease-out 0.2s backwards;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
}

.gallery-item {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  cursor: pointer;
  backdrop-filter: blur(10px);
  opacity: 0;
  transform: translateY(30px);
  position: relative;
}

.gallery-item.visible {
  opacity: 1;
  transform: translateY(0);
}

.gallery-item:hover {
  border-color: var(--glow-blue);
  box-shadow: 0 20px 60px rgba(0, 217, 255, 0.3),
              0 0 40px rgba(157, 78, 221, 0.2);
}

.item-image {
  width: 100%;
  aspect-ratio: 4/3;
  overflow: hidden;
  background: linear-gradient(135deg, var(--deep-purple), var(--cosmic-blue));
  position: relative;
}

.placeholder-image {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.3);
  position: relative;
}

.image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg,
    rgba(0, 217, 255, 0.1) 0%,
    rgba(157, 78, 221, 0.1) 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.gallery-item:hover .image-overlay {
  opacity: 1;
}

.item-number {
  position: absolute;
  top: 20px;
  right: 20px;
  font-size: 24px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.2);
  font-family: monospace;
}

.item-info {
  padding: 25px;
  position: relative;
  z-index: 2;
}

.item-info h3 {
  font-size: 20px;
  margin-bottom: 10px;
  color: var(--star-white);
  transition: color 0.3s ease;
}

.gallery-item:hover .item-info h3 {
  color: var(--glow-blue);
}

.item-info p {
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  margin-bottom: 15px;
}

.item-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  padding: 4px 12px;
  background: rgba(0, 217, 255, 0.1);
  border: 1px solid rgba(0, 217, 255, 0.3);
  border-radius: 20px;
  font-size: 12px;
  color: var(--glow-blue);
  transition: all 0.3s ease;
}

.gallery-item:hover .tag {
  background: rgba(0, 217, 255, 0.2);
  border-color: var(--glow-blue);
}

.item-glow {
  position: absolute;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle,
    rgba(0, 217, 255, 0.15) 0%,
    transparent 70%);
  border-radius: 50%;
  pointer-events: none;
  transition: opacity 0.3s ease;
  z-index: 1;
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
  .gallery {
    grid-template-columns: 1fr;
  }
}
</style>
