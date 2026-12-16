'use strict'
/* Run from the repository root. Only normalized metadata is written to docs/. */
const fs=require('node:fs')
const {execFile}=require('node:child_process')
const {promisify}=require('node:util')
const run=promisify(execFile)
const endpoints=[
 'https://digi.ithome.com/acc',
 'https://www.razer.com/newsroom/feed',
 'https://www.pulsar.gg/pages/release'
]
const labels=['IT之家','雷蛇新闻中心','Pulsar 发布日历']
const safe=u=>typeof u==='string'&&/^https:\/\/(www\.ithome\.com\/1\/\d{3}\/\d{3}\.htm|www\.razer\.com\/newsroom\/product-news\/[\w-]+\/?|www\.pulsar\.gg\/pages\/calendar-detail-[\w-]+\/?)$/.test(u)
const clean=s=>s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/\s+/g,' ').trim()
const pick=(s,pat)=>clean(s.match(pat)?.[1]||'')
const localTime=d=>new Date(+d+8*3600000).toISOString().slice(0,16)
const category=t=>{
 for(const [p,cat] of [[/鼠标垫|mouse ?pad|desk ?mat|gigantus/i,'鼠标垫'],[/键盘|键鼠|keyboard|keypad|huntsman|blackwidow|reclusa/i,'键盘'],[/鼠标|mouse|mice|viper|deathadder|basilisk|crazylight/i,'鼠标'],[/耳机|耳麦|headset|earbud|headphone|earphone|iem|kraken|blackshark|hammerhead|barracuda/i,'耳机'],[/手柄|controller|wolverine|raiju/i,'手柄'],[/麦克风|seiren|microphone/i,'麦克风'],[/音箱|speaker|nommo/i,'音箱'],[/显示器|数位屏|monitor/i,'显示器']])if(p.test(t))return cat
 return ''
}
function parse(input,i){
 const list=[]
 let valid=0
 if(i===0){
  for(const chunk of input.split(/<div\s+class="c"\s+data-ot="/).slice(1)){
   const date=chunk.slice(0,10),time=chunk.slice(11,16)
   const h=chunk.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/)?.[1]||''
   const url=pick(h,/href="([^"]+)"/),title=pick(h,/<a\b[^>]*>([\s\S]*?)<\/a>/)
   if(!safe(url)||!title||!/^\d{4}-\d{2}-\d{2}$/.test(date))continue
   valid++
   const cat=category(title)
   if(!cat||!/发布|推出|开售|发售|预售|公布|上架|上市|首发|开卖|亮相|预告|官宣|登场/.test(title)||/据传|曝光|爆料|曝 |传闻|可能|有望|泄露|折扣|清仓|降价|福利|广告|史低|直降|网传|消息称|疑似|渲染图|面板出货|内部消息|跳票/.test(title))continue
   const tag=/预告|将亮相|将于|即将/.test(title)?'新品预告':/预售/.test(title)?'预售动态':/上市|上架|开售|发售|首发|开卖/.test(title)?'发售动态':'新品发布'
   const parts=title.split(/[：:]/)
   const headline=parts[0].length<10||!category(parts[0])?title:parts.shift()
   const details=headline===title?'':parts.join('，')
   list.push({url,date,time,cat,tag,title:headline,body:details?details.replace(/[。.]?$/,'。'):'IT之家报道了这款'+cat+'的最新进展。请查看原文了解具体版本、配置和发售地区。'})
  }
 }else if(i===1){
  for(const item of input.match(/<item>[\s\S]*?<\/item>/g)||[]){
   const url=pick(item,/<link>([\s\S]*?)<\/link>/)
   const title=pick(item,/<title>([\s\S]*?)<\/title>/)
   const stamp=Date.parse(pick(item,/<pubDate>([\s\S]*?)<\/pubDate>/))
   if(!Number.isFinite(stamp)||!title||!url.startsWith('https://www.razer.com/newsroom/'))continue
   valid++
   const cat=category(title+' '+pick(item,/<description>([\s\S]*?)<\/description>/))
   if(!cat||!safe(url)||stamp>Date.now())continue
   const [date,time]=localTime(stamp).split('T')
   list.push({url,title,cat,date,time,tag:'品牌动态',body:'雷蛇新闻中心更新了'+cat+'相关消息，点击原文查看官方介绍和发售安排。'})
  }
 }else{
  for(const link of input.match(/<a\s+class="calendar-items-item[^"]*"[^>]*>[\s\S]*?<\/a>/gi)||[]){
   const url='https://www.pulsar.gg'+pick(link,/href="([^"]+)"/)
   const year=pick(link,/class="status_item first_line">([\s\S]*?)<\/div>/)
   const day=pick(link,/class="status_item second_line">([\s\S]*?)<\/div>/)
   const stamp=Date.parse(day+' '+year+' 00:00 UTC')
   const model=pick(link,/class="calendar-items-item-title">([^<]+)</)
   const kind=pick(link,/class="calendar-items-item-category">([^<]+)</)
   if(!model||!safe(url)||!Number.isFinite(stamp))continue
   valid++
   const date=localTime(stamp).slice(0,10),cat=category(kind+' '+model)
   if(!cat)continue
   list.push({date,url,cat,title:'Pulsar '+model+' '+cat+'发布',tag:'新品发布',body:'Pulsar 在发布日历中列出 '+model+'（'+kind+'），标注日期为 '+date+'。实际到货时间以各地区公告为准。'})
  }
 }
 if(!valid)throw Error('没有识别到有效记录，请检查来源页面格式')
 return list.map(n=>({...n,source:labels[i]}))
}
function combine(items,now,meta){
 const seen=new Set(meta.covered)
 return items.filter(n=>{
  if(!n||!safe(n.url)||!labels.includes(n.source)||!/^20\d\d-\d\d-\d\d$/.test(n.date)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(n.time||'00:00'))return false
  if(n.date<meta.since||n.date+'T'+(n.time||'00:00')>now||typeof n.title!=='string'||!n.title.trim()||n.title.length>220)return false
  const key=n.url.replace(/\/$/,'')
  if(seen.has(key))return false
  seen.add(key)
  return true
 }).sort((a,b)=>(b.date+(b.time||'00:00')).localeCompare(a.date+(a.time||'00:00'))).slice(0,60)
}
async function download(url){
 const {stdout}=await run('curl',['-fsSL','--proto','=https','--proto-redir','=https','--connect-timeout','10','--max-time','28','--max-filesize','6291456','--retry','1',url],{maxBuffer:6400000,timeout:65000})
 return stdout
}
async function update(){
 const meta=JSON.parse(fs.readFileSync('tools/coverage.json','utf8'))
 const destination='docs/news.json'
 const previous=JSON.parse(fs.readFileSync(destination,'utf8'))
 const now=localTime(Date.now())
 let older=[]
 const origin=process.env.PAGES_ORIGIN
 if(origin&&/^https:\/\/[\w-]+\.github\.io(\/[\w.-]+)?\/?$/.test(origin)){
  try{const r=JSON.parse(await download(origin.replace(/\/$/,'')+'/news.json'));if(r.version===1&&Array.isArray(r.items))older=r.items}catch{console.log('No previous online feed available.')}
 }
 const results=await Promise.allSettled(endpoints.map(async(url,i)=>parse(await download(url),i)))
 const sources=[]
 const items=[]
 results.forEach((r,i)=>{
  if(r.status==='fulfilled'){sources.push(labels[i]);items.push(...r.value)}
  else console.warn('::warning::'+labels[i]+' 更新失败，保留已有消息')
 })
 if(!sources.length)throw Error('所有来源均不可用，保留上一次快照')
 const out={version:1,checked:now,sources,items:combine([...items,...previous.items,...older],now,meta)}
 fs.writeFileSync(destination+'.tmp',JSON.stringify(out,null,2)+'\n')
 fs.renameSync(destination+'.tmp',destination)
 console.log('成功检查 '+sources.join('、')+'，增量资讯共 '+out.items.length+' 条')
}
module.exports={parse,combine}
if(require.main===module)update().catch(e=>{console.error(e.message);process.exitCode=1})

