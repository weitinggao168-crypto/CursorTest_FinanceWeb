import React from 'react'
import styles from './ConfirmModal.module.css'

export function ConfirmModal({ isOpen, onClose, onConfirm, title, message, confirmLabel = '确定', cancelLabel = '取消', confirmDanger = false }) {
  if (!isOpen) return null

  const handleConfirm = () => {
    onConfirm()
    onClose()
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalTopBar}>
          <button type="button" className={styles.modalBack} onClick={onClose} aria-label="返回">← 返回</button>
        </div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.message}>{message}</p>
        <div className={styles.actions}>
          <button type="button" className={styles.btnCancel} onClick={onClose}>{cancelLabel}</button>
          <button type="button" className={confirmDanger ? styles.btnConfirmDanger : styles.btnConfirm} onClick={handleConfirm}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  )
}
