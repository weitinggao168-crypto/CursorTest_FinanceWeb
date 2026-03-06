import React from 'react'
import styles from './StockTable.module.css'

function formatChange(changePercent) {
  if (changePercent == null || Number.isNaN(changePercent)) return '--'
  const n = Number(changePercent)
  const sign = n >= 0 ? '+' : ''
  return `${sign}${n.toFixed(1)}%`
}

const COLS = [
  { key: 'nameCode', label: '名称', width: '120px' },
  { key: 'market', label: '市场', width: '70px' },
  { key: 'changePercent', label: '日涨跌幅', width: '84px' },
  { key: 'pe', label: 'PE', width: '64px' },
  { key: 'pb', label: 'PB', width: '64px' },
  { key: 'roe', label: 'ROE%', width: '64px' },
  { key: 'dividendYield', label: '股息%', width: '64px' },
  { key: 'marketCap', label: '市值(亿)', width: '80px' },
]

export function StockTable({ stocks, watchlistSet, onAddWatchlist, onAddAllToWatchlist }) {
  const notInList = stocks.filter((s) => !watchlistSet.has(s.code))
  const canAddAll = notInList.length > 0

  if (!stocks.length) {
    return (
      <section className={styles.section}>
        <p className={styles.empty}>暂无符合条件的股票，可放宽筛选条件后重新筛选。</p>
      </section>
    )
  }

  return (
    <section className={styles.section}>
      <div className={styles.headerRow}>
        <h2 className={styles.title}>筛选结果</h2>
        <span className={styles.badge}>{stocks.length} 只</span>
        {canAddAll && (
          <button type="button" className={styles.btnAddAll} onClick={() => onAddAllToWatchlist(stocks)}>
            一键加入自选（{notInList.length} 只）
          </button>
        )}
      </div>
      <div className={styles.wrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              {COLS.map((c) => <th key={c.key} style={{ width: c.width }}>{c.label}</th>)}
              <th style={{ width: '90px' }}>操作</th>
            </tr>
          </thead>
          <tbody>
            {stocks.map((s) => {
              const inList = watchlistSet.has(s.code)
              return (
                <tr key={s.code}>
                  {COLS.map((c) => (
                    <td key={c.key}>
                      {c.key === 'nameCode' ? (
                        <div className={styles.cellNameCode}>
                          <span className={styles.cellName}>{s.name}</span>
                          <span className={styles.cellCode}>{s.code}</span>
                        </div>
                      ) : c.key === 'changePercent' ? (
                        <span className={(s.changePercent != null ? s.changePercent : 0) >= 0 ? styles.up : styles.down}>
                          {formatChange(s.changePercent)}
                        </span>
                      ) : (
                        s[c.key]
                      )}
                    </td>
                  ))}
                  <td>
                    <button type="button" className={styles.btnAdd} disabled={inList} onClick={() => onAddWatchlist(s)}>
                      {inList ? '已添加' : '加入自选'}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}
