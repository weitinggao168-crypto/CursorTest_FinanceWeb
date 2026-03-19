import React from 'react'
import { Link, useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from './Landing.module.css'

export function Landing() {
  const { isLoggedIn, canUseApp, loginBySocial } = useAuth()
  const navigate = useNavigate()

  if (isLoggedIn && canUseApp) return <Navigate to="/app" replace />
  /* 已登录未订阅时仍显示首页，便于从订阅页「返回首页」 */

  const handleWechat = () => {
    loginBySocial('wechat')
    setTimeout(() => navigate('/subscribe', { replace: true }), 0)
  }

  const handleAlipay = () => {
    loginBySocial('alipay')
    setTimeout(() => navigate('/subscribe', { replace: true }), 0)
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link to="/register" className={styles.headerBtnPrimary}>
          免费试用 1 个月
        </Link>
        <Link to="/login" className={styles.headerBtnSecondary}>
          手机号登录
        </Link>
      </header>

      <main className={styles.hero}>
        <div className={styles.heroLeft}>
          <h1 className={styles.title}>
            <span className={styles.titleMuted}>智能选股，</span>
            <span className={styles.titleBold}>从这里开始</span>
          </h1>
          <p className={styles.subtitle}>
            / 多策略筛选 · 条件自定义 · 一键加入自选 /
          </p>
          <div className={styles.actions}>
            <Link to="/register" className={styles.ctaPrimary}>
              免费试用 1 个月
            </Link>
            <Link to="/login" className={styles.ctaSecondary}>
              手机号登录
            </Link>
            <div className={styles.socialRow}>
              <button type="button" className={styles.ctaWechat} onClick={handleWechat}>
                微信登录
              </button>
              <button type="button" className={styles.ctaAlipay} onClick={handleAlipay}>
                支付宝登录
              </button>
            </div>
          </div>
          <p className={styles.hint}>
            没有账号？<Link to="/register">注册</Link>
          </p>
        </div>
        <div className={styles.heroRight}>
          <div className={styles.mockupWrap}>
            <div className={styles.floatTag} data-pos="tl">
              <span className={styles.tagLabel}>自选股</span>
              <span className={styles.tagValue}>12 只</span>
            </div>
            <div className={styles.floatTag} data-pos="tr" data-glow="red">
              <span className={styles.tagLabel}>日涨跌幅</span>
              <span className={styles.tagValueUp}>+5.2%</span>
            </div>
            <div className={styles.floatTag} data-pos="bl" data-glow="accent">
              <span className={styles.tagValue}>首月免费</span>
            </div>
            <div className={styles.floatTag} data-pos="br">
              <span className={styles.tagLabel}>价值策略</span>
              <span className={styles.tagValue}>5 只触发</span>
            </div>
            <div className={styles.desktopMockup}>
              <div className={styles.desktopScreen}>
                <div className={styles.mockupBar}>
                  <span className={styles.mockupDot} />
                  <span className={styles.mockupDot} />
                  <span className={styles.mockupDot} />
                  <span className={styles.mockupLabel}>选股 · 策略与筛选</span>
                </div>
                <div className={styles.mockupChips}>
                  <span>价值投资</span>
                  <span>成长股</span>
                  <span>新建策略</span>
                </div>
                <div className={styles.mockupContent}>
                  <p className={styles.mockupSectionTitle}>选股策略 · 筛选结果</p>
                  <div className={styles.mockupTable}>
                    <div className={styles.mockupTableHeader}>
                      <span>名称</span>
                      <span>日涨跌幅</span>
                    </div>
                    <div className={styles.mockupStockRow}>
                      <div className={styles.mockupNameCode}>
                        <span className={styles.mockupName}>贵州茅台</span>
                        <span className={styles.mockupCode}>600519</span>
                      </div>
                      <span className={styles.mockupChangeUp}>+2.3%</span>
                    </div>
                    <div className={styles.mockupStockRow}>
                      <div className={styles.mockupNameCode}>
                        <span className={styles.mockupName}>宁德时代</span>
                        <span className={styles.mockupCode}>300750</span>
                      </div>
                      <span className={styles.mockupChangeDown}>-1.1%</span>
                    </div>
                    <div className={styles.mockupStockRow}>
                      <div className={styles.mockupNameCode}>
                        <span className={styles.mockupName}>招商银行</span>
                        <span className={styles.mockupCode}>600036</span>
                      </div>
                      <span className={styles.mockupChangeUp}>+0.8%</span>
                    </div>
                    <div className={styles.mockupStockRow}>
                      <div className={styles.mockupNameCode}>
                        <span className={styles.mockupName}>中国平安</span>
                        <span className={styles.mockupCode}>601318</span>
                      </div>
                      <span className={styles.mockupChangeUp}>+1.5%</span>
                    </div>
                    <div className={styles.mockupStockRow}>
                      <div className={styles.mockupNameCode}>
                        <span className={styles.mockupName}>比亚迪</span>
                        <span className={styles.mockupCode}>002594</span>
                      </div>
                      <span className={styles.mockupChangeDown}>-0.5%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
