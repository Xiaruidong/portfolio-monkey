<template>
  <div class="admin-dashboard">
    <div class="dashboard-header">
      <h1 class="dashboard-title">作品管理后台</h1>
      <button @click="handleLogout" class="logout-button">退出登录</button>
    </div>

    <div class="dashboard-content">
      <!-- 上传表单 -->
      <div class="upload-section">
        <h2 class="section-title">添加新作品</h2>
        <form @submit.prevent="handleUpload" class="upload-form">
          <div class="form-row">
            <div class="form-group">
              <label>作品标题 *</label>
              <input
                v-model="newItem.title"
                type="text"
                placeholder="输入作品标题"
                required
                class="form-input"
              />
            </div>
            <div class="form-group">
              <label>作品描述 *</label>
              <input
                v-model="newItem.description"
                type="text"
                placeholder="简短描述"
                required
                class="form-input"
              />
            </div>
          </div>

          <div class="form-group">
            <label>标签（用逗号分隔）</label>
            <input
              v-model="tagsInput"
              type="text"
              placeholder="例如: UI/UX, Mobile"
              class="form-input"
            />
          </div>

          <div class="form-group">
            <label>作品图片 *</label>
            <div class="file-upload">
              <input
                ref="fileInput"
                type="file"
                accept="image/*"
                @change="handleFileSelect"
                class="file-input"
                id="imageUpload"
              />
              <label for="imageUpload" class="file-label">
                <svg class="upload-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
                </svg>
                <span>{{ selectedFile ? selectedFile.name : '选择图片...' }}</span>
              </label>
              <div v-if="imagePreview" class="image-preview">
                <img :src="imagePreview" alt="预览" />
                <button @click.prevent="clearImage" class="clear-button">×</button>
              </div>
            </div>
          </div>

          <div v-if="uploadProgress > 0 && uploadProgress < 100" class="progress-bar">
            <div class="progress-fill" :style="{ width: uploadProgress + '%' }"></div>
            <span class="progress-text">{{ uploadProgress }}%</span>
          </div>

          <button type="submit" class="upload-button" :disabled="!isFormValid || uploading">
            {{ uploading ? '上传中...' : '添加作品' }}
          </button>

          <p v-if="uploadError" class="error-message">{{ uploadError }}</p>
          <p v-if="uploadSuccess" class="success-message">{{ uploadSuccess }}</p>
        </form>
      </div>

      <!-- 作品列表 -->
      <div class="works-section">
        <h2 class="section-title">已发布作品 ({{ works.length }})</h2>

        <div v-if="loading" class="loading">加载中...</div>

        <div v-else-if="works.length === 0" class="empty-state">
          <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
          </svg>
          <p>还没有发布任何作品</p>
        </div>

        <div v-else class="works-grid">
          <div
            v-for="work in works"
            :key="work.id"
            class="work-card"
          >
            <div class="work-image">
              <img :src="work.image_url || work.imageUrl" :alt="work.title" />
              <div class="work-overlay">
                <button @click="deleteWork(work.id)" class="delete-button">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                  </svg>
                  删除
                </button>
              </div>
            </div>
            <div class="work-info">
              <h3>{{ work.title }}</h3>
              <p>{{ work.description }}</p>
              <div class="work-tags">
                <span v-for="(tag, i) in work.tags" :key="i" class="tag">{{ tag }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '../config/supabase'

const router = useRouter()

// 表单数据
const newItem = ref({
  title: '',
  description: '',
  tags: []
})

const tagsInput = ref('')
const selectedFile = ref(null)
const imagePreview = ref(null)
const uploading = ref(false)
const uploadProgress = ref(0)
const uploadError = ref('')
const uploadSuccess = ref('')

// 作品列表
const works = ref([])
const loading = ref(true)

const fileInput = ref(null)

const isFormValid = computed(() => {
  return newItem.value.title &&
         newItem.value.description &&
         selectedFile.value
})

onMounted(() => {
  // 检查登录状态
  const auth = localStorage.getItem('portfolio_admin_auth')
  if (!auth) {
    router.push('/admin/login')
    return
  }

  loadWorks()
})

async function loadWorks() {
  loading.value = true
  try {
    const { data, error } = await supabase
      .from('portfolio_items')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    works.value = data || []
  } catch (err) {
    console.error('加载作品失败:', err)
    uploadError.value = '加载作品失败，请刷新页面重试'
  } finally {
    loading.value = false
  }
}

function handleFileSelect(event) {
  const file = event.target.files[0]
  if (!file) return

  if (file.size > 5 * 1024 * 1024) {
    uploadError.value = '图片大小不能超过5MB'
    return
  }

  selectedFile.value = file

  // 创建预览
  const reader = new FileReader()
  reader.onload = (e) => {
    imagePreview.value = e.target.result
  }
  reader.readAsDataURL(file)
}

function clearImage() {
  selectedFile.value = null
  imagePreview.value = null
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

async function handleUpload() {
  if (!isFormValid.value || uploading.value) return

  uploading.value = true
  uploadError.value = ''
  uploadSuccess.value = ''
  uploadProgress.value = 0

  try {
    // 解析标签
    const tags = tagsInput.value
      ? tagsInput.value.split(',').map(t => t.trim()).filter(t => t)
      : []

    // 上传图片
    const fileExt = selectedFile.value.name.split('.').pop()
    const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`

    uploadProgress.value = 20

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('portfolio-images')
      .upload(fileName, selectedFile.value)

    if (uploadError) throw uploadError

    uploadProgress.value = 60

    // 获取公开URL
    const { data: urlData } = supabase.storage
      .from('portfolio-images')
      .getPublicUrl(fileName)

    uploadProgress.value = 80

    // 保存到数据库
    const { error: dbError } = await supabase
      .from('portfolio_items')
      .insert([{
        title: newItem.value.title,
        description: newItem.value.description,
        image_url: urlData.publicUrl,
        tags: tags,
        created_at: new Date().toISOString()
      }])

    if (dbError) throw dbError

    uploadProgress.value = 100
    uploadSuccess.value = '作品添加成功！'

    // 重置表单
    newItem.value = { title: '', description: '', tags: [] }
    tagsInput.value = ''
    clearImage()

    // 重新加载列表
    setTimeout(() => {
      loadWorks()
      uploadSuccess.value = ''
      uploadProgress.value = 0
    }, 1500)

  } catch (err) {
    console.error('上传失败:', err)
    uploadError.value = '上传失败：' + (err.message || '未知错误')
    uploadProgress.value = 0
  } finally {
    uploading.value = false
  }
}

async function deleteWork(id) {
  if (!confirm('确定要删除这个作品吗？')) return

  try {
    // 获取作品信息
    const work = works.value.find(w => w.id === id)
    if (!work) return

    // 删除存储的图片
    const imageUrl = work.image_url || work.imageUrl
    if (imageUrl) {
      const fileName = imageUrl.split('/').pop()
      await supabase.storage
        .from('portfolio-images')
        .remove([fileName])
    }

    // 删除数据库记录
    const { error } = await supabase
      .from('portfolio_items')
      .delete()
      .eq('id', id)

    if (error) throw error

    // 重新加载列表
    await loadWorks()

  } catch (err) {
    console.error('删除失败:', err)
    alert('删除失败：' + err.message)
  }
}

function handleLogout() {
  localStorage.removeItem('portfolio_admin_auth')
  router.push('/admin/login')
}
</script>

<style scoped>
.admin-dashboard {
  min-height: 100vh;
  position: relative;
  z-index: 10;
  background: rgba(10, 10, 15, 0.95);
  backdrop-filter: blur(20px);
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30px 40px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.dashboard-title {
  font-size: 32px;
  font-weight: 600;
  background: linear-gradient(135deg, var(--glow-blue), var(--glow-purple));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.logout-button {
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
}

.logout-button:hover {
  background: rgba(255, 107, 107, 0.2);
  border-color: #ff6b6b;
}

.dashboard-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 40px;
  display: grid;
  grid-template-columns: 400px 1fr;
  gap: 40px;
}

.upload-section,
.works-section {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 30px;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 24px;
  color: var(--glow-blue);
}

.upload-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}

.form-input {
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  color: white;
  font-size: 14px;
  transition: all 0.3s ease;
}

.form-input:focus {
  outline: none;
  border-color: var(--glow-blue);
  box-shadow: 0 0 15px rgba(0, 217, 255, 0.2);
}

.file-upload {
  position: relative;
}

.file-input {
  display: none;
}

.file-label {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 2px dashed rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.file-label:hover {
  border-color: var(--glow-blue);
  background: rgba(0, 217, 255, 0.05);
}

.upload-icon {
  width: 24px;
  height: 24px;
  color: var(--glow-blue);
}

.image-preview {
  position: relative;
  margin-top: 12px;
  border-radius: 10px;
  overflow: hidden;
}

.image-preview img {
  width: 100%;
  max-height: 200px;
  object-fit: cover;
  display: block;
}

.clear-button {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 28px;
  height: 28px;
  background: rgba(255, 107, 107, 0.9);
  border: none;
  border-radius: 50%;
  color: white;
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.progress-bar {
  position: relative;
  height: 30px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--glow-blue), var(--glow-purple));
  transition: width 0.3s ease;
}

.progress-text {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  color: white;
}

.upload-button {
  padding: 14px 24px;
  background: linear-gradient(135deg, var(--glow-blue), var(--glow-purple));
  border: none;
  border-radius: 10px;
  color: white;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.upload-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0, 217, 255, 0.4);
}

.upload-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.error-message {
  color: #ff6b6b;
  font-size: 14px;
  margin: 0;
}

.success-message {
  color: #4ade80;
  font-size: 14px;
  margin: 0;
}

.loading {
  text-align: center;
  padding: 40px;
  color: rgba(255, 255, 255, 0.5);
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: rgba(255, 255, 255, 0.3);
}

.empty-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto 16px;
}

.works-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}

.work-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.work-card:hover {
  border-color: var(--glow-blue);
  transform: translateY(-4px);
}

.work-image {
  position: relative;
  aspect-ratio: 4/3;
  overflow: hidden;
}

.work-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.work-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.work-card:hover .work-overlay {
  opacity: 1;
}

.delete-button {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px;
  background: #ff6b6b;
  border: none;
  border-radius: 8px;
  color: white;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.delete-button:hover {
  background: #ff5252;
  transform: scale(1.05);
}

.delete-button svg {
  width: 18px;
  height: 18px;
}

.work-info {
  padding: 16px;
}

.work-info h3 {
  font-size: 16px;
  margin-bottom: 6px;
  color: white;
}

.work-info p {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 12px;
}

.work-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tag {
  padding: 4px 10px;
  background: rgba(0, 217, 255, 0.1);
  border: 1px solid rgba(0, 217, 255, 0.3);
  border-radius: 20px;
  font-size: 11px;
  color: var(--glow-blue);
}

@media (max-width: 1200px) {
  .dashboard-content {
    grid-template-columns: 1fr;
  }
}
</style>
