import React, { useState, useEffect } from 'react'
import styles from './SaveStrategyModal.module.css'

export function SaveStrategyModal({ isOpen, onClose, onSave, isNewStrategy }) {
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')

  useEffect(() => {
    if (isOpen) {
      setName('')
      setDesc('')
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onSave(trimmed, desc.trim())
    onClose()
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalTopBar}>
          <button type="button" className={styles.modalBack} onClick={onClose} aria-label="返回">← 返回</button>
        </div>
        <h3 className={styles.title}>保存策略</h3>
        <p className={styles.hint}>
          {isNewStrategy
            ? '为当前筛选条件命名，保存后可在「选择策略」中一键切换使用。'
            : '将当前筛选条件（含勾选与自定义条件）保存为一个策略，之后可在「选择策略」中一键切换。'}
        </p>
        <form onSubmit={handleSubmit}>
          <label className={styles.label}>
            策略名称 <span className={styles.required}>*</span>
            <input type="text" className={styles.input} value={name} onChange={(e) => setName(e.target.value)} placeholder="例如：我的价值+成长" maxLength={30} autoFocus />
          </label>
          <label className={styles.label}>
            简要说明（选填）
            <input type="text" className={styles.input} value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="例如：低PE + 高增长" maxLength={60} />
          </label>
          <div className={styles.actions}>
            <button type="button" className={styles.btnCancel} onClick={onClose}>取消</button>
            <button type="submit" className={styles.btnSave} disabled={!name.trim()}>保存</button>
          </div>
        </form>
      </div>
    </div>
  )
}
