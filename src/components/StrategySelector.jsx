import React from 'react'
import styles from './StrategySelector.module.css'

export function StrategySelector({ selectedId, onSelect, onNewStrategy, presetStrategies = [], customStrategies = [], onRequestDelete }) {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        <button
          type="button"
          className={`${styles.card} ${styles.cardNew} ${selectedId === '_new' ? styles.active : ''}`}
          onClick={onNewStrategy}
        >
          <span className={styles.name}>新建策略</span>
          <span className={styles.desc}>从空白条件开始，自定义后保存</span>
        </button>
        {customStrategies.map((s) => (
          <div key={s.id} className={`${styles.card} ${styles.cardCustom} ${selectedId === s.id ? styles.active : ''}`}>
            <button type="button" className={styles.cardContent} onClick={() => onSelect(s.id)}>
              <span className={styles.name}>{s.name}<span className={styles.customTag}>自定义</span></span>
              <span className={styles.desc}>{s.desc || '已保存的筛选条件'}</span>
            </button>
            <button type="button" className={styles.cardDelete} onClick={(e) => { e.stopPropagation(); onRequestDelete(s) }} title="删除该策略">×</button>
          </div>
        ))}
        {presetStrategies.map((s) => (
          <div key={s.id} className={`${styles.card} ${styles.cardCustom} ${selectedId === s.id ? styles.active : ''}`}>
            <button type="button" className={styles.cardContent} onClick={() => onSelect(s.id)}>
              <span className={styles.name}>{s.name}</span>
              <span className={styles.desc}>{s.desc}</span>
            </button>
            <button type="button" className={styles.cardDelete} onClick={(e) => { e.stopPropagation(); onRequestDelete(s) }} title="删除该策略">×</button>
          </div>
        ))}
      </div>
    </section>
  )
}
