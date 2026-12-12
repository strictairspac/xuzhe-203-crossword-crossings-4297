import type { Field, Item } from '../core/types'

export const fields: Field[] = [
  {
    "key": "answer",
    "label": "答案",
    "type": "text"
  },
  {
    "key": "axis",
    "label": "铺排方向",
    "type": "select", "options": ["横", "竖"]
  },
  {
    "key": "row",
    "label": "首字行",
    "type": "number",
    "unit": "行",
    "min": 1,
    "max": 12,
    "step": 1
  },
  {
    "key": "col",
    "label": "首字列",
    "type": "number",
    "unit": "列",
    "min": 1,
    "max": 12,
    "step": 1
  }
]

export const seedRecords: Item[] = [
  {
    "id": "203-1",
    "name": "横一",
    "group": "横向",
    "note": "山河景色",
    "values": {
      "answer": "山高水长",
      "axis": "横",
      "row": 2,
      "col": 1
    }
  },
  {
    "id": "203-2",
    "name": "竖一",
    "group": "纵向",
    "note": "条件成熟",
    "values": {
      "answer": "水到渠成",
      "axis": "竖",
      "row": 2,
      "col": 3
    }
  },
  {
    "id": "203-3",
    "name": "横二",
    "group": "横向",
    "note": "心有把握",
    "values": {
      "answer": "成竹在胸",
      "axis": "横",
      "row": 5,
      "col": 3
    }
  },
  {
    "id": "203-4",
    "name": "竖二",
    "group": "纵向",
    "note": "难以避免",
    "values": {
      "answer": "在所难免",
      "axis": "竖",
      "row": 5,
      "col": 5
    }
  },
  {
    "id": "203-5",
    "name": "横三",
    "group": "横向",
    "note": "遭逢不幸",
    "values": {
      "answer": "难兄难弟",
      "axis": "横",
      "row": 7,
      "col": 5
    }
  },
  {
    "id": "203-6",
    "name": "竖三",
    "group": "纵向",
    "note": "待查首字位置",
    "values": {
      "answer": "手足情深",
      "axis": "竖",
      "row": 7,
      "col": 8
    }
  },
  {
    "id": "203-7",
    "name": "横四",
    "group": "横向",
    "note": "增补候选",
    "values": {
      "answer": "东山再起",
      "axis": "横",
      "row": 1,
      "col": 6
    }
  }
]
