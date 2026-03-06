export const STRATEGIES = [
  { id: 'value', name: '价值投资', desc: '低估值、高股息、稳健财务' },
  { id: 'growth', name: '成长股', desc: '营收与利润高增长' },
  { id: 'quality', name: '优质龙头', desc: '高ROE、低负债、稳定现金流' },
  { id: 'dividend', name: '高股息', desc: '持续分红、股息率突出' },
  { id: 'smallCap', name: '小盘成长', desc: '小市值、高弹性' },
]

// 空状态占位示例（每行一个，与图中一致）
export const CONDITION_PLACEHOLDERS = [
  '股价>5日均线>10日均线>20日均线>30日均线>60日均线',
  '最近15天涨幅>30%, 最近5天的涨幅<10%',
  '最近5天内股价创历史新高',
  '股价<5日均线的1.05倍',
  '总市值<200亿,非ST',
  '周K线中,股价>30周均线>60周均线>120周均线>200周均线',
]

/** 预设策略下返回 6 行空条件（自由输入），仅占位在空状态展示；默认均不勾选 */
export function getDefaultConditions() {
  const t = Date.now()
  return CONDITION_PLACEHOLDERS.map((_, i) => ({
    key: `cond_${t}_${i}`,
    text: '',
    enabled: false,
  }))
}

/** 新建策略下默认一条空条件，带随机示例 placeholder */
export function getNewStrategyDefaultConditions() {
  const t = Date.now()
  const placeholderIndex = Math.floor(Math.random() * CONDITION_PLACEHOLDERS.length)
  return [{ key: `cond_${t}_0`, text: '', enabled: false, placeholderIndex }]
}
