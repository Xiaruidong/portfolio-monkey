# 🌌 梦幻星空风格作品集网站

一个基于 Vue 3 + Vite 构建的 UI 设计师作品集网站，具有梦幻的星空背景和动态交互效果。

## ✨ 主要特性

### 🎨 视觉效果
- **动态星空背景** - 200颗闪烁的星星 + 流星雨效果
- **粒子系统** - 鼠标移动时产生彩色粒子和光晕
- **星云连线路径** - 鼠标靠近星星时产生连接线
- **视差移动** - 内容随鼠标轻微移动产生3D深度感

### 🚀 管理功能
- **密码保护的后台** - 安全的管理登录系统
- **作品上传** - 支持直接上传图片到云端
- **作品管理** - 增删改查作品信息
- **实时预览** - 上传前预览作品效果

### 📱 响应式设计
- 完美支持桌面、平板和手机
- 毛玻璃效果和渐变动画
- 流畅的交互体验

## 🛠️ 技术栈

- **前端框架**: Vue 3 (Composition API)
- **构建工具**: Vite
- **路由**: Vue Router 4
- **后端服务**: Supabase (数据库 + 存储)
- **部署**: Vercel

## 📦 安装和运行

### 本地开发

1. 克隆项目
```bash
git clone https://github.com/Xiaruidong/portfolio-monkey.git
cd portfolio-monkey
```

2. 安装依赖
```bash
npm install
```

3. 配置环境变量
```bash
cp .env.example .env
# 编辑 .env 文件，填入 Supabase 配置
```

4. 启动开发服务器
```bash
npm run dev
```

5. 访问网站
- 主页: http://localhost:5175/
- 管理登录: http://localhost:5175/admin/login

### 配置 Supabase

详细的 Supabase 设置步骤请查看 [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)

简单步骤：
1. 访问 https://supabase.com 创建项目
2. 创建 `portfolio_items` 表
3. 创建 `portfolio-images` 存储桶
4. 复制 API 密钥到 `.env` 文件

## 🎯 使用说明

### 访问管理后台

1. 访问 `/admin/login`
2. 输入默认密码：`monkey123`
3. 登录后可以：
   - 上传新作品
   - 管理已有作品
   - 删除不需要的作品

### 上传作品

1. 在管理后台填写作品信息
2. 选择作品图片（支持 JPG、PNG、GIF，最大 5MB）
3. 可选添加标签（用逗号分隔）
4. 点击"添加作品"

## 🚀 部署

### Vercel 部署（推荐）

1. 将代码推送到 GitHub
2. 访问 https://vercel.com
3. 导入 GitHub 仓库
4. 配置环境变量
5. 点击部署

### 环境变量

在 Vercel 中设置以下环境变量：
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## 📝 项目结构

```
portfolio-monkey/
├── src/
│   ├── components/          # 组件
│   │   ├── Hero.vue         # 首页英雄区
│   │   ├── Portfolio.vue    # 作品展示
│   │   ├── Footer.vue       # 页脚
│   │   ├── StarBackground.vue # 星空背景
│   │   ├── AdminLogin.vue   # 管理登录
│   │   └── AdminDashboard.vue # 管理后台
│   ├── router/              # 路由配置
│   ├── config/              # 配置文件
│   └── stores/              # 状态管理
├── public/                  # 静态资源
└── SUPABASE_SETUP.md        # Supabase 设置指南
```

## 🎨 自定义

### 修改配色

在 `src/style.css` 中修改 CSS 变量：
```css
:root {
  --space-black: #0a0a0f;
  --glow-blue: #00d9ff;
  --glow-purple: #9d4edd;
  /* ... */
}
```

### 修改密码

在 `src/config/supabase.js` 中修改：
```javascript
export const ADMIN_PASSWORD = 'your_new_password'
```

## 📄 许可证

MIT License

## 👤 作者

monkey - UI Designer

---

**在线预览**: https://portfolio-monkey.vercel.app/
