import React, { useState } from 'react'
import { Link, useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from './Auth.module.css'

export function Login() {
  const { loginByPhone, loginBySocial, isLoggedIn, canUseApp } = useAuth()
  const navigate = useNavigate()
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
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
    loginByPhone(p)
    setTimeout(() => navigate('/subscribe', { replace: true }), 0)
  }

  const handleSocial = (provider) => {
    loginBySocial(provider)
    setTimeout(() => navigate('/subscribe', { replace: true }), 0)
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.cardLeft}>
          <Link to="/" className={styles.backHome}>← 返回首页</Link>
          <div className={styles.cardLeftContent}>
            <h1 className={styles.title}>手机号登录</h1>
            <p className={styles.subtitle}>登录后使用 A股选股，支持验证码或微信/支付宝。</p>
          </div>
        </div>
        <div className={styles.cardRight}>
          <form onSubmit={handleSubmit} className={styles.form}>
            {error && <p className={styles.error}>{error}</p>}
            <label className={styles.label}>
              手机号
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
              验证码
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
            <button type="submit" className={styles.submit}>登录</button>
          </form>
          <div className={styles.divider}><span>或</span></div>
          <div className={styles.social}>
            <button type="button" className={styles.socialBtnWechat} onClick={() => handleSocial('wechat')}>微信登录</button>
            <button type="button" className={styles.socialBtnAlipay} onClick={() => handleSocial('alipay')}>支付宝登录</button>
          </div>
          <p className={styles.footer}>没有账号？<Link to="/register">注册</Link></p>
        </div>
      </div>
    </div>
  )
}
