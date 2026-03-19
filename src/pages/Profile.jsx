import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from './Profile.module.css'

export function Profile() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  if (!user) {
    navigate('/', { replace: true })
    return null
  }

  const subscribedUntil = user.subscribedUntil ? new Date(user.subscribedUntil) : null

  const handleLogout = () => {
    logout()
    navigate('/', { replace: true })
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>个人中心</h1>
        <dl className={styles.info}>
          <dt>昵称</dt>
          <dd>{user.name || '—'}</dd>
          <dt>登录方式</dt>
          <dd>
            {user.phone ? `手机号 ${user.phone}` : user.social === 'wechat' ? '微信' : user.social === 'alipay' ? '支付宝' : user.email ? `邮箱 ${user.email}` : '—'}
          </dd>
          <dt>订阅状态</dt>
          <dd>
            {user.isSubscribed ? (
              subscribedUntil && subscribedUntil > new Date() ? (
                <>已订阅，有效期至 {subscribedUntil.toLocaleDateString('zh-CN')}</>
              ) : (
                '已过期'
              )
            ) : user.hasFreeTrialUsed ? (
              '试用已用，请订阅'
            ) : (
              '未开通，可免费试用 1 个月'
            )}
          </dd>
        </dl>
        <div className={styles.actions}>
          {(!user.isSubscribed || (subscribedUntil && subscribedUntil <= new Date())) && (
            <Link to="/subscribe" className={styles.btnPrimary}>
              {user.hasFreeTrialUsed ? '订阅月付' : '免费试用 1 个月'}
            </Link>
          )}
          {user.isSubscribed && subscribedUntil && subscribedUntil > new Date() && (
            <Link to="/subscribe?extend=1" className={styles.btnExtend}>
              延长月付
            </Link>
          )}
          <Link to="/app" className={styles.btnSecondary}>
            返回选股
          </Link>
          <button type="button" className={styles.btnLogout} onClick={handleLogout}>
            退出登录
          </button>
        </div>
      </div>
    </div>
  )
}
