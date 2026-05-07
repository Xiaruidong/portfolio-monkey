import { ref } from 'vue'

const isAuthenticated = ref(false)
const authKey = 'portfolio_admin_auth'

export function useAuth() {
  function checkAuth() {
    const saved = localStorage.getItem(authKey)
    if (saved === 'true') {
      isAuthenticated.value = true
    }
    return isAuthenticated.value
  }

  function login(password) {
    // 导入配置的密码
    import('../config/supabase.js').then(({ ADMIN_PASSWORD }) => {
      if (password === ADMIN_PASSWORD) {
        isAuthenticated.value = true
        localStorage.setItem(authKey, 'true')
        return true
      }
      return false
    })
  }

  function logout() {
    isAuthenticated.value = false
    localStorage.removeItem(authKey)
  }

  return {
    isAuthenticated,
    checkAuth,
    login,
    logout
  }
}
