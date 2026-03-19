import React, { createContext, useContext, useState, useEffect } from 'react'

const AUTH_KEY = 'a-share-auth'

function loadUser() {
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    if (raw) return JSON.parse(raw)
  } catch (_) {}
  return null
}

function saveUser(user) {
  try {
    if (user) localStorage.setItem(AUTH_KEY, JSON.stringify(user))
    else localStorage.removeItem(AUTH_KEY)
  } catch (_) {}
}

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadUser())

  useEffect(() => {
    saveUser(user)
  }, [user])

  const login = (email, password, name) => {
    setUser({
      id: `user_${Date.now()}`,
      email: email.trim(),
      name: (name || email.split('@')[0]).trim(),
      hasFreeTrialUsed: false,
      isSubscribed: false,
      subscribedUntil: null,
    })
  }

  const register = (email, password, name) => {
    setUser({
      id: `user_${Date.now()}`,
      email: email.trim(),
      name: (name || email.split('@')[0]).trim(),
      hasFreeTrialUsed: false,
      isSubscribed: false,
      subscribedUntil: null,
    })
  }

  const registerByPhone = (phone, name) => {
    setUser({
      id: `user_${Date.now()}`,
      phone: phone.trim(),
      name: (name || phone).trim(),
      hasFreeTrialUsed: false,
      isSubscribed: false,
      subscribedUntil: null,
    })
  }

  const loginByPhone = (phone) => {
    setUser({
      id: `user_${Date.now()}`,
      phone: phone.trim(),
      name: phone.trim(),
      hasFreeTrialUsed: false,
      isSubscribed: false,
      subscribedUntil: null,
    })
  }

  const loginBySocial = (provider) => {
    const name = provider === 'wechat' ? '微信用户' : '支付宝用户'
    setUser({
      id: `user_${Date.now()}`,
      social: provider,
      name,
      hasFreeTrialUsed: false,
      isSubscribed: false,
      subscribedUntil: null,
    })
  }

  const logout = () => setUser(null)

  const startFreeTrial = () => {
    if (!user) return
    const until = new Date()
    until.setMonth(until.getMonth() + 1)
    setUser((prev) => ({
      ...prev,
      hasFreeTrialUsed: true,
      isSubscribed: true,
      subscribedUntil: until.toISOString(),
    }))
  }

  const subscribeMonthly = () => {
    if (!user) return
    const until = new Date()
    until.setMonth(until.getMonth() + 1)
    setUser((prev) => ({
      ...prev,
      isSubscribed: true,
      subscribedUntil: until.toISOString(),
    }))
  }

  const extendSubscription = () => {
    if (!user) return
    const base = user.subscribedUntil && new Date(user.subscribedUntil) > new Date()
      ? new Date(user.subscribedUntil)
      : new Date()
    const until = new Date(base)
    until.setMonth(until.getMonth() + 1)
    setUser((prev) => ({
      ...prev,
      isSubscribed: true,
      subscribedUntil: until.toISOString(),
    }))
  }

  const value = {
    user,
    login,
    loginByPhone,
    register,
    registerByPhone,
    loginBySocial,
    logout,
    startFreeTrial,
    subscribeMonthly,
    extendSubscription,
    isLoggedIn: !!user,
    canUseApp: !!(user && user.isSubscribed),
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
