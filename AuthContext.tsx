import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { message } from 'antd'
import { useNavigate } from 'react-router-dom'

interface AuthContextType {
  isAuthenticated: boolean
  currentUser: string | null
  loginTime: string | null
  login: (username: string, password: string) => Promise<boolean>
  logout: () => void
  checkAuth: () => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentUser, setCurrentUser] = useState<string | null>(null)
  const [loginTime, setLoginTime] = useState<string | null>(null)
  const navigate = useNavigate()

  // 检查认证状态
  const checkAuth = (): boolean => {
    const authStatus = localStorage.getItem('isAuthenticated')
    const user = localStorage.getItem('currentUser')
    const time = localStorage.getItem('loginTime')
    
    if (authStatus === 'true' && user && time) {
      // 检查登录是否过期（24小时）
      const loginDate = new Date(time)
      const now = new Date()
      const hoursDiff = (now.getTime() - loginDate.getTime()) / (1000 * 60 * 60)
      
      if (hoursDiff < 24) {
        setIsAuthenticated(true)
        setCurrentUser(user)
        setLoginTime(time)
        return true
      } else {
        // 登录过期，清除认证信息
        logout()
        return false
      }
    }
    
    return false
  }

  // 登录
  const login = async (username: string, password: string): Promise<boolean> => {
    // 默认登录凭据（您可以根据需要修改）
    const DEFAULT_CREDENTIALS = {
      username: 'admin',
      password: 'C0o1nh33p1.'
    }

    if (username === DEFAULT_CREDENTIALS.username && password === DEFAULT_CREDENTIALS.password) {
      const now = new Date().toISOString()
      
      localStorage.setItem('isAuthenticated', 'true')
      localStorage.setItem('currentUser', username)
      localStorage.setItem('loginTime', now)
      
      setIsAuthenticated(true)
      setCurrentUser(username)
      setLoginTime(now)
      
      message.success('登录成功！欢迎使用业乐教育中心催费系统')
      return true
    } else {
      message.error('用户名或密码错误，请重试')
      return false
    }
  }

  // 登出
  const logout = () => {
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('currentUser')
    localStorage.removeItem('loginTime')
    
    setIsAuthenticated(false)
    setCurrentUser(null)
    setLoginTime(null)
    
    message.success('已安全登出系统')
    navigate('/login')
  }

  // 初始化时检查认证状态
  useEffect(() => {
    checkAuth()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const value: AuthContextType = {
    isAuthenticated,
    currentUser,
    loginTime,
    login,
    logout,
    checkAuth
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// 使用认证上下文的Hook
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
