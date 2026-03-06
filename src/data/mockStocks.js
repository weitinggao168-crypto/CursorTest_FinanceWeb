const RAW_STOCKS = [
  { code: '600519', name: '贵州茅台', market: '沪市', changePercent: 2.1, pe: 28, pb: 10.2, dividendYield: 2.1, roe: 32, debtRatio: 25, revenueGrowth: 18, profitGrowth: 19, profitMargin: 52, dividendPayout: 52, marketCap: 22000 },
  { code: '000858', name: '五粮液', market: '深市', changePercent: 5.5, pe: 18, pb: 5.1, dividendYield: 3.2, roe: 24, debtRatio: 28, revenueGrowth: 12, profitGrowth: 14, profitMargin: 38, dividendPayout: 55, marketCap: 5200 },
  { code: '601318', name: '中国平安', market: '沪市', changePercent: -1.2, pe: 8, pb: 0.9, dividendYield: 5.2, roe: 12, debtRatio: 90, revenueGrowth: 2, profitGrowth: -5, profitMargin: 8, dividendPayout: 45, marketCap: 8800 },
  { code: '000333', name: '美的集团', market: '深市', changePercent: -3.2, pe: 12, pb: 3.2, dividendYield: 3.8, roe: 26, debtRatio: 58, revenueGrowth: 8, profitGrowth: 12, profitMargin: 9, dividendPayout: 48, marketCap: 4200 },
  { code: '300750', name: '宁德时代', market: '创业板', changePercent: 4.0, pe: 35, pb: 6.8, dividendYield: 0.8, roe: 18, debtRatio: 45, revenueGrowth: 35, profitGrowth: 42, profitMargin: 10, dividendPayout: 15, marketCap: 8500 },
  { code: '600036', name: '招商银行', market: '沪市', changePercent: 0.8, pe: 5, pb: 0.85, dividendYield: 6.5, roe: 16, debtRatio: 92, revenueGrowth: 5, profitGrowth: 6, profitMargin: 38, dividendPayout: 33, marketCap: 9500 },
  { code: '000651', name: '格力电器', market: '深市', changePercent: -2.5, pe: 9, pb: 2.1, dividendYield: 6.8, roe: 22, debtRatio: 62, revenueGrowth: 4, profitGrowth: 8, profitMargin: 11, dividendPayout: 70, marketCap: 3200 },
  { code: '601012', name: '隆基绿能', market: '沪市', changePercent: 3.1, pe: 15, pb: 2.5, dividendYield: 2.5, roe: 16, debtRatio: 48, revenueGrowth: 22, profitGrowth: 18, profitMargin: 8, dividendPayout: 25, marketCap: 1800 },
  { code: '601888', name: '中国中免', market: '沪市', changePercent: -0.9, pe: 30, pb: 4.8, dividendYield: 1.5, roe: 15, debtRatio: 32, revenueGrowth: 25, profitGrowth: 28, profitMargin: 12, dividendPayout: 30, marketCap: 3800 },
  { code: '002594', name: '比亚迪', market: '深市', changePercent: 6.2, pe: 38, pb: 6.5, dividendYield: 0.4, roe: 16, debtRatio: 65, revenueGrowth: 42, profitGrowth: 80, profitMargin: 4, dividendPayout: 8, marketCap: 7500 },
]

const FIELD_MAP = { pe: 'pe', pb: 'pb', dividendYield: 'dividendYield', roe: 'roe', debtRatio: 'debtRatio', revenueGrowth: 'revenueGrowth', profitGrowth: 'profitGrowth', profitMargin: 'profitMargin', dividendPayout: 'dividendPayout', marketCap: 'marketCap' }

export function getMockStocks() {
  return RAW_STOCKS.map((s) => ({ ...s }))
}

/** 当前条件为自由文本格式，不做数值筛选，返回全部股票 */
export function applyConditions(stocks, conditions) {
  if (!conditions || conditions.length === 0) return stocks
  const isFreeText = conditions[0].text !== undefined
  if (isFreeText) return stocks
  const enabled = conditions.filter((c) => c.enabled)
  if (enabled.length === 0) return stocks
  return stocks.filter((stock) => {
    return enabled.every((cond) => {
      const raw = stock[FIELD_MAP[cond.id]]
      if (raw == null) return false
      const type = cond.type
      const val = cond.value
      if (type === 'range') return raw >= val[0] && raw <= val[1]
      if (type === 'min') return raw >= val
      if (type === 'max') return raw <= val
      return true
    })
  })
}
