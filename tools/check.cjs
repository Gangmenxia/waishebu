'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const read=p=>fs.readFileSync(p,'utf8')
const {parse,combine}=require('./refresh.cjs')
const context=vm.createContext({})
for(const p of read('docs/index.html').matchAll(/<script src="([^"]+)"/g)){
 const text=read('docs/'+p[1])
 new vm.Script(text)
 if(!p[1].endsWith('app.js'))vm.runInContext(text,context)
}
const {catalog,photos}=vm.runInContext('({catalog,photos})',context)
const news=JSON.parse(read('docs/news.json'))
assert.equal(news.version,1)
assert(Array.isArray(news.items))
const unique=new Set()
for(const g of [...catalog.gears,...catalog.covers]){
 assert(g.pic&&!unique.has(g.pic));unique.add(g.pic)
 assert(/^https:\/\//.test(g.src))
 assert(/^data:image\/webp;base64,/.test(photos[g.pic]))
 if(g.cat){assert(g.about&&g.spec&&g.model);assert(/^https:\/\//.test(g.raw))}
}
const links=new Set()
let last='9999-99-99T99:99'
for(const r of catalog.stories){
 const stamp=r.date+'T'+(r.time||'00:00')
 assert(stamp<=last);last=stamp
 assert(/^https:\/\//.test(r.url)&&!links.has(r.url));links.add(r.url)
 if(r.photo)assert(photos[r.photo])
 if(r.file)assert(catalog.gears.some(g=>g.file===r.file))
 assert(r.title&&r.body)
}
const fixture='<div class="c" data-ot="2027-01-03T09:15:00+08:00"><h2><a href="https://www.ithome.com/1/123/456.htm">示例分体机械键盘发布：支持热插拔</a></h2></div>'
const item=parse(fixture,0)[0]
assert.equal(item.cat,'键盘')
const meta={covered:[],since:'2026-12-16'}
assert.equal(combine([item,item,{...item,url:'https://example.org/'},{...item,date:'2028-01-01',url:'https://www.ithome.com/1/123/457.htm'}],'2027-01-04T09:15',meta).length,1)
assert.equal(combine([item],'2027-01-03T09:14',meta).length,0)
assert.equal(combine([item],'2027-01-04T09:15',{...meta,covered:[item.url]}).length,0)
assert.throws(()=>parse('<html>unavailable</html>',0))
console.log('Validated',new Set(catalog.gears.map(g=>g.model)).size,'models,',catalog.gears.length,'photos,',links.size,'news stories.')


const card='<a class="calendar-items-item " href="/pages/calendar-detail-abc"><div class="status_item first_line"><span>2027</span></div><div class="status_item second_line"><span>JAN 03</span></div><p class="calendar-items-item-category">Wireless Gaming Mouse</p><p class="calendar-items-item-title">ABC</p></a>'
assert.equal(parse(card,2)[0].date,'2027-01-03')
