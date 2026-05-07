# Supabase 数据库设置指南

## 第一步：创建 Supabase 项目

1. 访问 https://supabase.com
2. 点击 "Start your project"
3. 使用 GitHub 账号登录
4. 创建新项目：
   - Organization: 选择或创建组织
   - Name: portfolio-monkey（或其他名称）
   - Database Password: 设置一个强密码（请保存好）
   - Region: 选择 Southeast Asia (Singapore) 或其他离你最近的区域
5. 等待项目创建完成（大约需要 2-3 分钟）

## 第二步：获取 API 密钥

1. 在项目左侧菜单，点击 **Settings** → **API**
2. 复制以下信息：
   - **Project URL**（类似：https://xxxxx.supabase.co）
   - **anon public** key（匿名公开密钥）

## 第三步：创建数据库表

1. 在左侧菜单，点击 **Table Editor**
2. 点击 "Create a new table"
3. 创建表：
   - Name: `portfolio_items`
   - Add column:
     - `id` (默认，主键)
     - `title` (type: text)
     - `description` (type: text)
     - `image_url` (type: text)
     - `tags` (type: text[], 选择 array)
     - `created_at` (type: timestamp, 默认值: now())
4. 点击 "Save"

## 第四步：设置存储桶

1. 在左侧菜单，点击 **Storage**
2. 点击 "Create a new bucket"
3. 创建存储桶：
   - Name: `portfolio-images`
   - Public bucket: ✅ 勾选（设置为公开）
4. 点击 "Create bucket"

5. 设置存储权限（重要！）：
   - 点击刚创建的 `portfolio-images` 桶
   - 点击 "Policies" 标签
   - 点击 "New Policy"
   - 选择 "Get started quickly"
   - 选择 "Allow public access"
   - 点击 "Use this template"
   - 确认策略创建

## 第五步：配置环境变量

1. 在项目根目录创建 `.env` 文件：

```bash
# 复制 .env.example 为 .env
cp .env.example .env
```

2. 编辑 `.env` 文件，填入你的 Supabase 信息：

```env
VITE_SUPABASE_URL=https://你的项目ID.supabase.co
VITE_SUPABASE_ANON_KEY=你的匿名密钥
```

## 第六步：测试

1. 重启开发服务器：
```bash
npm run dev
```

2. 访问管理页面：
   - 打开 http://localhost:5175/admin/login
   - 输入密码：`monkey123`

3. 测试上传功能：
   - 点击 "选择图片"
   - 选择一张图片（建议小于 5MB）
   - 填写标题和描述
   - 点击 "添加作品"

## 常见问题

### Q: 上传图片失败？
A: 检查存储桶是否设置为 Public，并且 Policies 已正确配置

### Q: 无法加载作品列表？
A: 检查数据库表是否创建成功，字段是否正确

### Q: 登录后跳转失败？
A: 检查 localStorage 是否正常，清除浏览器缓存后重试

### Q: 图片上传后无法显示？
A: 检查 storage 的 Policies，确保 SELECT 权限已开启

## 安全提示

⚠️ **生产环境建议**：
1. 修改默认管理员密码
2. 使用 Row Level Security (RLS) 限制访问
3. 部署时使用环境变量，不要暴露密钥
4. 定期备份 Supabase 数据库
