import React from 'react'
import { CONDITION_PLACEHOLDERS } from '../data/strategies'
import styles from './ConditionEditor.module.css'

function ConditionRow({ condition, index, placeholder, onChange, onRemove, checkboxDisabled }) {
  const { key, text, enabled } = condition

  return (
    <div className={styles.row}>
      <label className={styles.label}>
        <input
          type="checkbox"
          checked={checkboxDisabled ? false : enabled}
          disabled={checkboxDisabled}
          onChange={() => onChange(key, { ...condition, enabled: !enabled })}
        />
      </label>
      <input
        type="text"
        className={styles.textInput}
        value={text}
        onChange={(e) => {
          const nextText = e.target.value
          const next = { ...condition, text: nextText }
          if (nextText.trim() !== '') next.enabled = true
          onChange(key, next)
        }}
        placeholder={placeholder}
      />
      <button
        type="button"
        className={styles.btnRemove}
        onClick={() => onRemove(key)}
        title="删除条件"
      >
        删除
      </button>
    </div>
  )
}

function hasAnyConditionText(conditions) {
  return conditions.some((c) => typeof c.text === 'string' && c.text.trim() !== '')
}

export function ConditionEditor({ conditions, onChange, onOpenSaveModal, onSaveDirect, isNewStrategy, canSaveStrategy, onScrollToResults }) {
  const hasAnyText = hasAnyConditionText(conditions)

  const handleChange = (rowKey, next) => {
    onChange(conditions.map((c) => (c.key === rowKey ? next : c)))
  }

  const handleRemove = (rowKey) => {
    onChange(conditions.filter((c) => c.key !== rowKey))
  }

  const handleAddRow = () => {
    onChange([
      ...conditions,
      { key: `cond_${Date.now()}`, text: '', enabled: false },
    ])
  }

  return (
    <section className={styles.section}>
      <div className={styles.sectionHead}>
        <h2 className={styles.title}>筛选条件（可勾选/编辑）</h2>
        <div className={styles.headActions}>
          <button type="button" className={styles.btnFilterPrimary} onClick={onScrollToResults} disabled={!hasAnyText}>
            筛选股票
          </button>
          <button type="button" className={styles.btnAddRow} onClick={handleAddRow}>
            添加条件
          </button>
          {(onOpenSaveModal || onSaveDirect) && (
            <button
              type="button"
              className={styles.btnSaveStrategy}
              onClick={isNewStrategy ? onOpenSaveModal : onSaveDirect}
              disabled={!canSaveStrategy}
            >
              保存策略
            </button>
          )}
        </div>
      </div>
      <div className={styles.list}>
        {conditions.map((c, i) => (
          <ConditionRow
            key={c.key}
            condition={c}
            index={i}
            placeholder={CONDITION_PLACEHOLDERS[(c.placeholderIndex ?? i) % CONDITION_PLACEHOLDERS.length]}
            onChange={handleChange}
            onRemove={handleRemove}
            checkboxDisabled={!(typeof c.text === 'string' && c.text.trim() !== '')}
          />
        ))}
      </div>
    </section>
  )
}
