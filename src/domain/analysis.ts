import type { Item, Parameters, Result, PlotBlock } from '../core/types'

type Entry = { id: string; axis: string; letter: string }
export function evaluate(items: Item[], p: Parameters): Result {
  const rows = Math.floor(Number(p.rows)), cols = Math.floor(Number(p.cols)), min = Math.ceil(Number(p.min))
  const grid = new Map<string,Entry[]>()
  const checks = new Map(items.map(item=>[item.id,{hits:0, faults:[] as string[], included:false}]))
  let intersections = 0, collisions = 0
  for (const {id,values:v} of items) {
    const letters = [...String(v.answer).replace(/\s/g,'')]
    const row=Number(v.row), col=Number(v.col), axis=String(v.axis)
    const dr = axis==='竖' ? 1 : 0, dc=1-dr
    const check = checks.get(id)!
    if (!Number.isInteger(row) || !Number.isInteger(col) || letters.length<2) {
      check.faults.push('首格坐标须为整数，答案至少两字')
    } else if (row+(letters.length-1)*dr>rows || col+(letters.length-1)*dc>cols) {
      check.faults.push('末字超出版心，整词未排入')
    } else {
      check.included=true
      letters.forEach((letter,i)=>{
        const key=`${row+i*dr},${col+i*dc}`
        const entries=grid.get(key) ?? []
        entries.push({id,axis,letter})
        grid.set(key,entries)
      })
    }
  }
  const blocks: PlotBlock[]=[]
  for (const [key,entries] of grid) {
    const [r,c]=key.split(',').map(Number)
    const sameAxis=new Set(entries.map(e=>e.axis)).size!==entries.length
    const mismatch=new Set(entries.map(e=>e.letter)).size>1
    const bad=sameAxis||mismatch
    if (bad) {
      collisions++
      const reason=[sameAxis?'同向重叠':'',mismatch?'异字 '+entries.map(e=>e.letter).join('/'):''].filter(Boolean).join('、')
      for(const entry of entries) checks.get(entry.id)!.faults.push(`第 ${r} 行 ${c} 列${reason}`)
    } else if (entries.length===2) {
      intersections++
      for (const entry of entries) checks.get(entry.id)!.hits++
    }
    blocks.push({x:c-0.96,y:r-0.96,width:0.92,height:0.92,label:bad?'×':entries[0].letter,
      tone:bad?'warn':entries.length===2?'good':'neutral'})
  }
  const findings = items.map(({id,name,values:v})=>{
    const {hits,included,faults}=checks.get(id)!
    if (included && hits<min) faults.push(hits ? `未满 ${min} 个交点` : '没有有效交点')
    return {id,title:`${name} · ${v.answer}`,value:included?`${hits} 交点`:'未排入',
      detail:faults.join('。') || '交点字形与方向通过。',tone:faults.length?'warn' as const:'good' as const}
  })
  const isolated=[...checks.values()].filter(c=>c.included&&!c.hits).length
  return {headline:`${rows} × ${cols} 版面 · ${findings.filter(f=>f.tone==='warn').length} 词待改`,
    summary:'图中 × 表示冲突。未放入版面的词需要先修改坐标或缩短答案。',
    metrics:[{label:'有效交点',value:String(intersections),detail:'横竖同字'},
      {label:'冲突格',value:String(collisions),detail:'异字或同向占位'},
      {label:'孤立词',value:String(isolated),detail:'已排入但无有效交点'}],findings,
    plot:{title:'字版交叉校样',variant:'matrix',unit:'格',marks:[],layout:{width:cols,height:rows,blocks}}}
}
