import React, { useState, useEffect, useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { StrategySelector } from '../components/StrategySelector'
import { ConditionEditor } from '../components/ConditionEditor'
import { StockTable } from '../components/StockTable'
import { Watchlist } from '../components/Watchlist'
import { SaveStrategyModal } from '../components/SaveStrategyModal'
import { ConfirmModal } from '../components/ConfirmModal'
import { STRATEGIES, getDefaultConditions, getNewStrategyDefaultConditions } from '../data/strategies'
import { getMockStocks, applyConditions } from '../data/mockStocks'
import styles from '../App.module.css'

const WATCHLIST_KEY = 'a-share-watchlist'
const THEME_KEY = 'a-share-theme'
const CUSTOM_STRATEGIES_KEY = 'a-share-custom-strategies'
const HIDDEN_PRESET_STRATEGIES_KEY = 'a-share-hidden-preset-strategies'
const PRESET_CONDITIONS_KEY = 'a-share-preset-conditions'

function loadPresetConditions() {
  try {
    const raw = localStorage.getItem(PRESET_CONDITIONS_KEY)
    if (raw) return JSON.parse(raw)
  } catch (_) {}
  return {}
}

function savePresetConditions(obj) {
  try {
    localStorage.setItem(PRESET_CONDITIONS_KEY, JSON.stringify(obj))
  } catch (_) {}
}

function loadCustomStrategies() {
  try {
    const raw = localStorage.getItem(CUSTOM_STRATEGIES_KEY)
    if (raw) return JSON.parse(raw)
  } catch (_) {}
  return []
}

function saveCustomStrategies(list) {
  try {
    localStorage.setItem(CUSTOM_STRATEGIES_KEY, JSON.stringify(list))
  } catch (_) {}
}

function copyConditions(conditions) {
  if (!conditions || !conditions.length) return []
  return conditions.map((c, i) => ({
    key: c.key || `cond_${Date.now()}_${i}`,
    text: typeof c.text === 'string' ? c.text : '',
    enabled: !!c.enabled,
    placeholderIndex: c.placeholderIndex ?? i,
  }))
}

function hasValidConditions(conditions) {
  return conditions.some((c) => !!c.enabled && typeof c.text === 'string' && c.text.trim() !== '')
}

function hasConditionsChanged(conditions, saved) {
  if (!saved) return true
  if (conditions.length !== saved.length) return true
  return conditions.some((c, i) => {
    const s = saved[i]
    if (!s) return true
    return (c.text || '').trim() !== (s.text || '').trim() || !!c.enabled !== !!s.enabled
  })
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch (_) {}
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) return 'dark'
  return 'light'
}

function loadHiddenPresetStrategies() {
  try {
    const raw = localStorage.getItem(HIDDEN_PRESET_STRATEGIES_KEY)
    if (raw) return JSON.parse(raw)
  } catch (_) {}
  return []
}

function saveHiddenPresetStrategies(ids) {
  try {
    localStorage.setItem(HIDDEN_PRESET_STRATEGIES_KEY, JSON.stringify(ids))
  } catch (_) {}
}

function loadWatchlist() {
  try {
    const raw = localStorage.getItem(WATCHLIST_KEY)
    if (raw) return JSON.parse(raw)
  } catch (_) {}
  return []
}

function saveWatchlist(list) {
  try {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(list))
  } catch (_) {}
}

const PRESET_IDS = new Set(STRATEGIES.map((s) => s.id))

function getInitialSelectedStrategy() {
  const custom = loadCustomStrategies()
  if (custom.length > 0) return custom[custom.length - 1].id
  const hidden = loadHiddenPresetStrategies()
  const first = STRATEGIES.find((s) => !hidden.includes(s.id))
  return first ? first.id : 'value'
}

function getInitialConditions() {
  const custom = loadCustomStrategies()
  const hidden = loadHiddenPresetStrategies()
  const presetConditions = loadPresetConditions()
  let selected = 'value'
  if (custom.length > 0) selected = custom[custom.length - 1].id
  else {
    const first = STRATEGIES.find((s) => !hidden.includes(s.id))
    if (first) selected = first.id
  }
  if (PRESET_IDS.has(selected)) {
    const saved = presetConditions[selected]
    return saved?.length ? copyConditions(saved) : getDefaultConditions()
  }
  const c = custom.find((s) => s.id === selected)
  return c ? copyConditions(c.conditions) : getDefaultConditions()
}

export function StockScreener() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [selectedStrategy, setSelectedStrategy] = useState(getInitialSelectedStrategy)
  const [conditions, setConditions] = useState(getInitialConditions)
  const [customStrategies, setCustomStrategies] = useState(loadCustomStrategies)
  const [hiddenPresetIds, setHiddenPresetIds] = useState(loadHiddenPresetStrategies)
  const [presetConditions, setPresetConditions] = useState(loadPresetConditions)
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [deleteConfirmStrategy, setDeleteConfirmStrategy] = useState(null)
  const [hasClickedFilter, setHasClickedFilter] = useState(false)
  const resultsSectionRef = useRef(null)

  const visiblePresetStrategies = useMemo(
    () => STRATEGIES.filter((s) => !hiddenPresetIds.includes(s.id)),
    [hiddenPresetIds]
  )
  const [watchlist, setWatchlist] = useState(loadWatchlist)
  const stocks = useMemo(() => getMockStocks(), [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch (_) {}
  }, [theme])

  useEffect(() => {
    if (selectedStrategy === '_new') {
      setConditions(getNewStrategyDefaultConditions())
    } else if (PRESET_IDS.has(selectedStrategy)) {
      const saved = presetConditions[selectedStrategy]
      setConditions(saved?.length ? copyConditions(saved) : getDefaultConditions())
    } else {
      const custom = customStrategies.find((s) => s.id === selectedStrategy)
      if (custom) setConditions(copyConditions(custom.conditions))
    }
    setHasClickedFilter(false)
  }, [selectedStrategy])

  useEffect(() => {
    if (selectedStrategy !== '_new' && !customStrategies.some((s) => s.id === selectedStrategy) && !visiblePresetStrategies.some((s) => s.id === selectedStrategy)) {
      setSelectedStrategy(visiblePresetStrategies[0]?.id ?? '_new')
    }
  }, [visiblePresetStrategies, selectedStrategy, customStrategies])

  useEffect(() => {
    saveCustomStrategies(customStrategies)
  }, [customStrategies])

  useEffect(() => {
    saveWatchlist(watchlist)
  }, [watchlist])

  useEffect(() => {
    saveHiddenPresetStrategies(hiddenPresetIds)
  }, [hiddenPresetIds])

  useEffect(() => {
    savePresetConditions(presetConditions)
  }, [presetConditions])

  const results = useMemo(() => applyConditions(stocks, conditions), [stocks, conditions])
  const watchlistSet = useMemo(() => new Set(watchlist.map((s) => s.code)), [watchlist])

  const savedConditionsForCompare = useMemo(() => {
    if (selectedStrategy === '_new') return null
    if (PRESET_IDS.has(selectedStrategy)) return presetConditions[selectedStrategy] ?? null
    const custom = customStrategies.find((s) => s.id === selectedStrategy)
    return custom ? custom.conditions : null
  }, [selectedStrategy, customStrategies, presetConditions])

  const canSaveStrategy = useMemo(
    () =>
      hasValidConditions(conditions) &&
      (selectedStrategy === '_new' || hasConditionsChanged(conditions, savedConditionsForCompare)),
    [conditions, selectedStrategy, savedConditionsForCompare]
  )

  const addToWatchlist = (stock) => {
    if (watchlistSet.has(stock.code)) return
    const changePercent = stock.changePercent != null ? stock.changePercent : 0
    setWatchlist((prev) => [...prev, { code: stock.code, name: stock.name, market: stock.market, changePercent }])
  }

  const addAllToWatchlist = (stocksToAdd) => {
    if (!stocksToAdd.length) return
    setWatchlist((prev) => {
      const codeSet = new Set(prev.map((s) => s.code))
      const newOnes = stocksToAdd.filter((s) => !codeSet.has(s.code))
      if (!newOnes.length) return prev
      return [...prev, ...newOnes.map((s) => ({ code: s.code, name: s.name, market: s.market, changePercent: s.changePercent != null ? s.changePercent : 0 }))]
    })
  }

  const removeFromWatchlist = (code) => {
    setWatchlist((prev) => prev.filter((s) => s.code !== code))
  }

  const saveCustomStrategy = (name, desc) => {
    const withText = conditions.filter((c) => typeof c.text === 'string' && c.text.trim() !== '')
    const id = `custom_${Date.now()}`
    const newStrategy = {
      id,
      name,
      desc: desc || '',
      conditions: copyConditions(withText),
    }
    setCustomStrategies((prev) => [...prev, newStrategy])
    setSelectedStrategy(id)
    setConditions(copyConditions(newStrategy.conditions))
  }

  const saveStrategyDirect = () => {
    const withText = conditions.filter((c) => typeof c.text === 'string' && c.text.trim() !== '')
    if (!withText.length) return
    if (PRESET_IDS.has(selectedStrategy)) {
      setPresetConditions((prev) => ({
        ...prev,
        [selectedStrategy]: copyConditions(conditions),
      }))
      setConditions(copyConditions(conditions))
    } else {
      setCustomStrategies((prev) =>
        prev.map((s) => (s.id === selectedStrategy ? { ...s, conditions: copyConditions(withText) } : s))
      )
      setConditions(copyConditions(withText))
    }
  }

  const deleteCustomStrategy = (id) => {
    setCustomStrategies((prev) => prev.filter((s) => s.id !== id))
    if (selectedStrategy === id) {
      setSelectedStrategy(visiblePresetStrategies[0]?.id ?? '_new')
      setConditions(visiblePresetStrategies.length ? getDefaultConditions() : [])
    }
  }

  const hidePresetStrategy = (id) => {
    setHiddenPresetIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
    if (selectedStrategy === id) {
      setSelectedStrategy(visiblePresetStrategies.filter((s) => s.id !== id)[0]?.id ?? '_new')
      setConditions(getDefaultConditions())
    }
  }

  const handleConfirmDeleteStrategy = () => {
    if (!deleteConfirmStrategy) return
    if (PRESET_IDS.has(deleteConfirmStrategy.id)) {
      hidePresetStrategy(deleteConfirmStrategy.id)
    } else {
      deleteCustomStrategy(deleteConfirmStrategy.id)
    }
  }

  const selectNewStrategy = () => {
    setSelectedStrategy('_new')
    setConditions(getDefaultConditions())
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.headerLeft}>
            <h1 className={styles.logo}>A股选股 <span className={styles.logoAccent}>— 按你的条件筛选</span></h1>
            <p className={styles.sub}>选择策略，自定义筛选条件，一键加入自选股</p>
          </div>
          <div className={styles.headerRight}>
            <Link to="/profile" className={styles.profileLink}>个人中心</Link>
            <button
              type="button"
              className={styles.themeToggle}
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'}
            >
              {theme === 'dark' ? (
                <><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>浅色</>
              ) : (
                <><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>深色</>
              )}
            </button>
          </div>
        </div>
      </header>
      <div className={styles.main}>
        <div className={styles.content}>
          <StrategySelector selectedId={selectedStrategy} onSelect={setSelectedStrategy} onNewStrategy={selectNewStrategy} presetStrategies={visiblePresetStrategies} customStrategies={customStrategies} onRequestDelete={setDeleteConfirmStrategy} />
          <ConditionEditor conditions={conditions} onChange={setConditions} onOpenSaveModal={() => setShowSaveModal(true)} onSaveDirect={saveStrategyDirect} isNewStrategy={selectedStrategy === '_new'} canSaveStrategy={canSaveStrategy} onScrollToResults={() => {
            setHasClickedFilter(true)
            resultsSectionRef.current?.scrollIntoView({ behavior: 'smooth' })
          }} />
          <SaveStrategyModal isOpen={showSaveModal} onClose={() => setShowSaveModal(false)} onSave={saveCustomStrategy} isNewStrategy={selectedStrategy === '_new'} />
          <ConfirmModal
            isOpen={!!deleteConfirmStrategy}
            onClose={() => setDeleteConfirmStrategy(null)}
            onConfirm={handleConfirmDeleteStrategy}
            title="删除策略"
            message={deleteConfirmStrategy ? `确定要删除策略「${deleteConfirmStrategy.name}」吗？删除后无法恢复。` : ''}
            confirmLabel="确定删除"
            cancelLabel="取消"
            confirmDanger
          />
          <div ref={resultsSectionRef}><StockTable stocks={hasClickedFilter ? results : []} watchlistSet={watchlistSet} onAddWatchlist={addToWatchlist} onAddAllToWatchlist={addAllToWatchlist} /></div>
        </div>
        <Watchlist list={watchlist} onRemove={removeFromWatchlist} />
      </div>
    </div>
  )
}
