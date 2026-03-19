import React, { useState, useMemo } from 'react'
import { Link, useNavigate, useSearchParams, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from './Subscribe.module.css'

const MONTHLY_PRICE = 29

export function Subscribe() {
  const { user, startFreeTrial, subscribeMonthly, extendSubscription } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const isExtend = useMemo(() => searchParams.get('extend') === '1', [searchParams])
  const [showPaymentMethod, setShowPaymentMethod] = useState(isExtend)
  const [paymentMethod, setPaymentMethod] = useState(null)
  const [showQR, setShowQR] = useState(false)

  if (!user) return <Navigate to="/" replace />

  const canFreeTrial = !user.hasFreeTrialUsed
  const handleFreeTrial = () => {
    startFreeTrial()
    navigate('/app', { replace: true })
  }

  const handlePayClick = () => {
    setShowPaymentMethod(true)
    setPaymentMethod(null)
  }

  const handleChoosePayment = (method) => {
    setPaymentMethod(method)
    setShowQR(true)
  }

  const handlePaySuccess = () => {
    if (isExtend) extendSubscription()
    else subscribeMonthly()
    navigate(isExtend ? '/profile' : '/app', { replace: true })
  }

  const handleCloseQR = () => {
    setShowQR(false)
    setPaymentMethod(null)
    if (!isExtend) setShowPaymentMethod(false)
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {!showPaymentMethod ? (
          <>
            <div className={styles.cardTopBar}>
              <Link to="/" className={styles.backHome}>← 返回首页</Link>
            </div>
            <h1 className={styles.title}>订阅</h1>
            <p className={styles.subtitle}>开通后可使用 A股选股 全部功能</p>

            {canFreeTrial && (
              <div className={styles.plan}>
                <div className={styles.planBadge}>推荐</div>
                <h2 className={styles.planTitle}>免费试用</h2>
                <p className={styles.planDesc}>首月免费，无需支付</p>
                <button type="button" className={styles.ctaPrimary} onClick={handleFreeTrial}>
                  免费试用 1 个月
                </button>
              </div>
            )}

            <div className={styles.plan}>
              <h2 className={styles.planTitle}>月付</h2>
              <p className={styles.planPrice}>
                <span className={styles.price}>¥{MONTHLY_PRICE}</span>
                <span className={styles.unit}>/月</span>
              </p>
              <p className={styles.planDesc}>随时取消，无长期绑定</p>
              <button
                type="button"
                className={canFreeTrial ? styles.ctaSecondary : styles.ctaPrimary}
                onClick={handlePayClick}
              >
                立即订阅
              </button>
            </div>

            <p className={styles.hint}>当前为演示版本，支付为模拟流程，不会产生实际扣款。</p>
          </>
        ) : (
          <>
            <div className={styles.cardTopBar}>
              <Link to="/" className={styles.backHome}>← 返回首页</Link>
              {!isExtend && (
                <button
                  type="button"
                  className={styles.backToPlans}
                  onClick={() => setShowPaymentMethod(false)}
                >
                  ← 更换方案
                </button>
              )}
            </div>
            <h1 className={styles.title}>{isExtend ? '延长月付' : '选择支付方式'}</h1>
            <p className={styles.subtitle}>月付 ¥{MONTHLY_PRICE}/月</p>
            <div className={styles.paymentOptionsFull}>
              <button
                type="button"
                className={styles.payOptionLarge}
                onClick={() => handleChoosePayment('wechat')}
              >
                <span className={styles.payIcon}>微</span>
                微信支付
              </button>
              <button
                type="button"
                className={styles.payOptionLarge}
                onClick={() => handleChoosePayment('alipay')}
              >
                <span className={styles.payIconAlipay}>支</span>
                支付宝
              </button>
            </div>
            <p className={styles.hint}>当前为演示版本，支付为模拟流程，不会产生实际扣款。</p>
          </>
        )}
      </div>

      {showQR && (
        <div className={styles.qrOverlay} onClick={handleCloseQR}>
          <div className={styles.qrModal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.qrModalTopBar}>
              <button type="button" className={styles.qrModalBack} onClick={handleCloseQR}>← 返回</button>
            </div>
            <h3 className={styles.qrTitle}>
              {paymentMethod === 'wechat' ? '微信支付' : '支付宝'}扫码支付
            </h3>
            <div className={styles.qrCode}>
              <div className={styles.qrPlaceholder} aria-hidden />
              <p className={styles.qrHint}>请使用{paymentMethod === 'wechat' ? '微信' : '支付宝'}扫一扫</p>
            </div>
            <p className={styles.qrAmount}>¥{MONTHLY_PRICE}.00</p>
            <button type="button" className={styles.ctaPrimary} onClick={handlePaySuccess}>
              模拟支付成功
            </button>
            <button type="button" className={styles.qrCancel} onClick={handleCloseQR}>
              取消
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
