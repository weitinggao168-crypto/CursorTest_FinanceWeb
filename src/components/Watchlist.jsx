import React from 'react'
import styles from './Watchlist.module.css'

function formatChange(changePercent) {
  if (changePercent == null || Number.isNaN(changePercent)) return '--'
  const n = Number(changePercent)
  const sign = n >= 0 ? '+' : ''
  return `${sign}${n.toFixed(1)}%`
}

export function Watchlist({ list, onRemove }) {
  if (!list.length) {
    return (
      <aside className={styles.aside}>
        <h2 className={styles.title}>自选股</h2>
        <p className={styles.empty}>暂无自选股，在筛选结果中点击「加入自选」添加。</p>
      </aside>
    )
  }
  return (
    <aside className={styles.aside}>
      <h2 className={styles.title}>自选股（{list.length}）</h2>
      <div className={styles.listHeader}>
        <span>股票</span>
        <span>日涨跌幅</span>
      </div>
      <ul className={styles.list}>
        {list.map((s) => {
          const change = s.changePercent != null ? s.changePercent : 0
          const isUp = change > 0
          return (
            <li key={s.code} className={styles.item}>
              <div className={styles.info}>
                <span className={styles.name}>{s.name}</span>
                <span className={styles.code}>{s.code}</span>
              </div>
              <span className={isUp ? styles.up : styles.down}>{formatChange(s.changePercent)}</span>
              <button type="button" className={styles.remove} onClick={() => onRemove(s.code)} title="移除">×</button>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}
