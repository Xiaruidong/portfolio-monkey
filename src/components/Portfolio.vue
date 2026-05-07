<template>
  <section class="portfolio" ref="portfolioRef">
    <div class="container">
      <h2 class="section-title">作品展示</h2>
      <p class="section-subtitle">精选设计作品</p>

      <div v-if="loading" class="loading">加载中...</div>

      <div v-else-if="works.length === 0" class="empty-state">
        <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
        </svg>
        <p>暂无作品展示</p>
      </div>

      <div v-else class="gallery">
        <div
          v-for="(work, index) in works"
          :key="work.id"
          class="gallery-item"
          :class="{ 'visible': visibleItems.has(index) }"
          @mouseenter="handleItemHover(index, $event)"
          @mouseleave="handleItemLeave"
          @mousemove="handleItemMove($event)"
        >
          <div class="item-image">
            <img :src="work.image_url || work.imageUrl" :alt="work.title" />
            <div class="item-number">0{{ index + 1 }}</div>
          </div>
          <div class="item-info">
            <h3>{{ work.title }}</h3>
            <p>{{ work.description }}</p>
            <div class="item-tags">
              <span
                v-for="(tag, tagIndex) in work.tags"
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
import { supabase } from '../config/supabase'

const portfolioRef = ref(null)
const visibleItems = ref(new Set())
const glowStyle = ref({ x: '0px', y: '0px', opacity: 0 })
const works = ref([])
const loading = ref(true)

onMounted(() => {
  loadWorks()
  observeItems()
})

async function loadWorks() {
  try {
    const { data, error } = await supabase
      .from('portfolio_items')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    works.value = data || []
  } catch (err) {
    console.error('加载作品失败:', err)
    // 使用示例数据作为后备
    works.value = []
  } finally {
    loading.value = false
  }
}

function observeItems() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const items = document.querySelectorAll('.gallery-item')
        items.forEach((item, index) => {
          if (item === entry.target) {
            setTimeout(() => {
              visibleItems.value.add(index)
            }, index * 100)
          }
        })
      }
    })
  }, { threshold: 0.2 })

  setTimeout(() => {
    document.querySelectorAll('.gallery-item').forEach(item => {
      observer.observe(item)
    })
  }, 100)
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

.loading {
  text-align: center;
  padding: 60px;
  font-size: 18px;
  color: rgba(255, 255, 255, 0.5);
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
  color: rgba(255, 255, 255, 0.3);
}

.empty-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 20px;
  opacity: 0.5;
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
  position: relative;
  background: linear-gradient(135deg, var(--deep-purple), var(--cosmic-blue));
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.gallery-item:hover .item-image img {
  transform: scale(1.05);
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
