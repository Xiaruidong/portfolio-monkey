import { createClient } from '@supabase/supabase-js'

// ⚠️ 请替换为你自己的Supabase配置
// 获取方式：
// 1. 访问 https://supabase.com
// 2. 创建新项目
// 3. 在 Settings > API 中找到以下信息

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'YOUR_SUPABASE_URL'
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY'

export const supabase = createClient(supabaseUrl, supabaseKey)

// 管理密码（简单验证，生产环境建议使用更安全的方式）
export const ADMIN_PASSWORD = 'monkey123' // 你可以修改这个密码
