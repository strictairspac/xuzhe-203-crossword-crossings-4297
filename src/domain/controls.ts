import type { Field, Scenario } from '../core/types'

export const controls: Field[] = [
  {
    "key": "rows",
    "label": "版高",
    "type": "number",
    "unit": "行",
    "min": 4,
    "max": 12,
    "step": 1
  },
  {
    "key": "cols",
    "label": "版宽",
    "type": "number",
    "unit": "列",
    "min": 4,
    "max": 12,
    "step": 1
  },
  {
    "key": "min",
    "label": "最少交点",
    "type": "number",
    "unit": "个",
    "min": 1,
    "max": 4,
    "step": 1
  }
]

export const scenarios: Scenario[] = [
  {
    "name": "周末号",
    "description": "十行十列，每词至少一处交点",
    "values": {
      "rows": 10,
      "cols": 10,
      "min": 1
    }
  },
  {
    "name": "窄版副刊",
    "description": "改为七行七列，复查越界",
    "values": {
      "rows": 7,
      "cols": 7,
      "min": 1
    }
  },
  {
    "name": "双交点",
    "description": "保持原版，检查双向提示强度",
    "values": {
      "rows": 10,
      "cols": 10,
      "min": 2
    }
  }
]
