import React, { useState } from 'react'
import { Link, useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from './Auth.module.css'

export function Register() {
  const { registerByPhone, loginBySocial, isLoggedIn, canUseApp } = useAuth()
  const navigate = useNavigate()
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [name, setName] = useState('')
  const [codeSent, setCodeSent] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [error, setError] = useState('')

  if (isLoggedIn && canUseApp) return <Navigate to="/app" replace />
  if (isLoggedIn && !canUseApp) return <Navigate to="/subscribe" replace />

  const handleSendCode = () => {
    const p = phone.trim()
    if (!p || p.length < 11) {
      setError('请输入正确的手机号')
      return
    }
    setError('')
    setCodeSent(true)
    setCountdown(60)
    const t = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(t)
          return 0
        }
        return c - 1
      })
    }, 1000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const p = phone.trim()
    const c = code.trim()
    if (!p || p.length < 11) {
      setError('请输入正确的手机号')
      return
    }
    if (!c) {
      setError('请输入验证码')
      return
    }
    registerByPhone(p, name.trim() || undefined)
    setTimeout(() => navigate('/subscribe', { replace: true }), 0)
  }

  const handleSocialLogin = (provider) => {
    loginBySocial(provider)
    setTimeout(() => navigate('/subscribe', { replace: true }), 0)
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.cardLeft}>
          <Link to="/" className={styles.backHome}>← 返回首页</Link>
          <div className={styles.cardLeftContent}>
            <h1 className={styles.title}>注册</h1>
            <p className={styles.subtitle}>注册即享 1 个月免费试用，手机号或第三方登录即可。</p>
          </div>
        </div>
        <div className={styles.cardRight}>
          <form onSubmit={handleSubmit} className={styles.form}>
            {error && <p className={styles.error}>{error}</p>}
            <label className={styles.label}>
              手机号 <span className={styles.required}>*</span>
              <input
                type="tel"
                className={styles.input}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="11 位手机号"
                maxLength={11}
                autoComplete="tel"
              />
            </label>
            <label className={styles.label}>
              验证码 <span className={styles.required}>*</span>
              <div className={styles.codeRow}>
                <input
                  type="text"
                  className={styles.input}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="请输入验证码"
                  maxLength={6}
                  autoComplete="one-time-code"
                />
                <button
                  type="button"
                  className={styles.codeBtn}
                  onClick={handleSendCode}
                  disabled={countdown > 0}
                >
                  {countdown > 0 ? `${countdown}s 后重发` : '获取验证码'}
                </button>
              </div>
            </label>
            <label className={styles.label}>
              昵称（选填）
              <input
                type="text"
                className={styles.input}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="如何称呼你"
                autoComplete="name"
              />
            </label>
            <button type="submit" className={styles.submit}>
              注册并免费试用
            </button>
          </form>
          <div className={styles.divider}><span>或</span></div>
          <div className={styles.social}>
            <button type="button" className={styles.socialBtnWechat} onClick={() => handleSocialLogin('wechat')}>微信登录</button>
            <button type="button" className={styles.socialBtnAlipay} onClick={() => handleSocialLogin('alipay')}>支付宝登录</button>
          </div>
          <p className={styles.footer}>已有账号？<Link to="/login">登录</Link></p>
        </div>
      </div>
    </div>
  )
}
