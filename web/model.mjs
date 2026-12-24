// Every row belongs to exactly one library, primary platform, publisher bucket and year.
export const sum = xs => xs.reduce((a,b) => a+b, 0)

export function decode(data){
  return data.editions.map(e => {
    const entries=e.rows.map(([l,p,c,y,n])=>({
      library:data.libraries[l],platform:e.platforms[p],publisher:e.publishers[c],year:y,count:n
    }))
    const dated=entries.map(r=>r.year).filter(Boolean)
    const start=Math.min(...dated), end=Math.max(...dated)
    return {...e,entries,years:Array.from({length:end-start+1},(_,i)=>start+i),total:sum(entries.map(r=>r.count))}
  })
}

export function dimensions(edition,by){
  return by==='publisher'
    ? {options:edition.publishers,limits:edition.platforms,secondary:'platform',fallback:['Newgrounds','Kongregate']}
    : {options:edition.platforms,limits:edition.publishers,secondary:'publisher',fallback:['Flash','HTML5']}
}

export function normalize(editions,params,initial){
  const e=editions.find(o=>o.date===params.edition)||editions.at(-1)
  const by=params.by==='publisher'?'publisher':'platform'
  const {options,limits,fallback}=dimensions(e,by)
  const a=[params.a,fallback[0],...options].find(s=>options.includes(s))
  const b=[params.b,fallback[1],...options].find(s=>options.includes(s)&&s!==a)
  const year=[Number(params.year),initial,...e.years].find(y=>e.years.includes(y))
  const library=['theatre','both'].includes(params.library)?params.library:'arcade'
  const scope=limits.includes(params.scope)?params.scope:''
  return {a,b,year,library,by,scope,edition:e.date}
}

export function counts(edition,state){
  const {by,scope,library,a,b,year}=state
  const {options,secondary,limits}=dimensions(edition,by)
  if(!options.includes(a)||!options.includes(b)||scope&&!limits.includes(scope))return null
  const records=new Map(options.map(name=>[name,{name,total:0,undated:0,annual:{}}]))
  for(const r of edition.entries){
    if(library!=='both'&&r.library!==library)continue
    if(scope&&r[secondary]!==scope)continue
    const record=records.get(r[by])
    record.total+=r.count
    if(!r.year)record.undated+=r.count
    else record.annual[r.year]=(record.annual[r.year]||0)+r.count
  }
  const list=[...records.values()]
  for(const row of list){
    row.values=edition.years.map(y=>row.annual[y]||0)
    row.current=row.annual[year]||0
    row.peak=Math.max(...row.values)
    row.peakYear=row.peak ? edition.years[row.values.indexOf(row.peak)] : null
  }
  const left=records.get(a),right=records.get(b)
  const ranked=list.filter(r=>r.current>0).sort((x,y)=>y.current-x.current||x.name.localeCompare(y.name))
  return {left,right,ranked,yearTotal:sum(list.map(x=>x.current)),
    unknown:sum(list.map(x=>x.undated)),total:sum(list.map(x=>x.total))}
}

// Skip ties and years with no observations for either series.
export function switches(left,right,years){
  let last=0
  const results=[]
  for(const [i,year] of years.entries()){
    const sign=Math.sign(left[i]-right[i])
    if(!sign)continue
    if(last&&last!==sign)results.push(year)
    last=sign
  }
  return results
}

export function urlState(state){
  const p=new URLSearchParams()
  for(const [key,value] of Object.entries(state))if(value!=='')p.set(key,value)
  return '#'+p
}

export function tableRows(series,years){
  const {left,right}=series
  return [...years.map((y,i)=>[y,left.values[i],right.values[i]]),['Unknown',left.undated,right.undated],['Total',left.total,right.total]]
}

export function exportCSV(state,series,years){
  const rows=[['edition','library','group_by','filter','release_year',state.a,state.b],
    ...tableRows(series,years).map(row=>[state.edition,state.library,state.by,state.scope||'All',...row])]
  return rows.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n')+'\r\n'
}
