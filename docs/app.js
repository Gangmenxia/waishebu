'use strict'
const $=s=>document.querySelector(s)
const esc=s=>String(s??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]))
const symbols={
 badge:'M3 4h18v16H3zM7 9a1.5 1.5 0 1 1 3 0 1.5 1.5 0 1 1-3 0Zm-1.5 6a3 3 0 0 1 6 0M14 9h4M14 13h4',
 search:'M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2.4 5.6L22 22',down:'m6 9 6 6 6-6',
 logo:'M4.5 7 12 3l7.5 4L12 11 4.5 7ZM4.5 7 3 16.5l9 4.5 9-4.5L19.5 7M12 11v10',
 arrow:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6',forward:'M4 12h16m-6-6 6 6-6 6',close:'M6 6l12 12M18 6 6 18',plus:'M12 5v14M5 12h14',
 share:'M14 3l8 7-8 7v-4C8 13 5 15 2 20 3 12 6 7 14 7Z',
 edit:'M14.8 5.2l4 4M4 20l4.6-1.1L21 6.5 17.5 3 5 15.5 4 20ZM13 20h7',
 save:'M4 15v4q0 1 1 1h14q1 0 1-1v-4M12 3v12m-5-5 5 5 5-5',
 refresh:'M3 5v6h6M3.5 10a8.5 8.5 0 1 1 2 8',
 collect:'M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 list:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
 camera:'M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8q0-1 1-1Zm13 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 copy:'M9 8h10q1 0 1 1v11q0 1-1 1H9q-1 0-1-1V9q0-1 1-1ZM15 4H4v12',
 poster:'M5 2.5h14v19H5zM8.5 6h7v6h-7zM8.5 15h7m-7 3h4',
 user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0',
 check:'m4 12 5 5L20 6',
 trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
 mini:'M11 9V7a4 4 0 1 1 5 4M13 15v2a4 4 0 1 1-5-4M11 7v8m2-6v8',
 eye:'M2 12S5 5 12 5s10 7 10 7-3 7-10 7S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 键盘:'M3 5h18q1 0 1 1v12q0 1-1 1H3q-1 0-1-1V6q0-1 1-1ZM5 9h.1M8.5 9h.1M12 9h.1M15.5 9h.1M19 9h.1M5 12h.1M8.5 12h.1M12 12h.1M15.5 12h.1M19 12h.1M8 15.5h8',
 鼠标:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0ZM12 6v4',
 耳机:'M3 15v-3a9 9 0 0 1 18 0v3M3 13q0-1 1-1h3v8H5q-2 0-2-2ZM21 13q0-1-1-1h-3v8h2q2 0 2-2Z',
 显示器:'M2 4h20v13H2zM12 17v3m-5 1h10',
 音箱:'M5 2.5h14v19H5zM12 6v1M15.5 14a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 鼠标垫:'M5 5h14l4 14H1ZM8 8h4',手柄:'M5 6h14q3 0 4 12-2 4-7-2H8q-5 6-7 2Q2 6 5 6ZM5 11h4M7 9v4m9-1h.1M18 10h.1',
 麦克风:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 10v1a7 7 0 0 0 14 0v-1M12 18v4M8 22h8'
}
const icon=(name,size=18,w=1.8)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${symbols[name]||symbols.logo}"/></svg>`
const btn=(go,body,cl='',label='',n='')=>`<button type="button" data-go="${go}" class="${cl}" ${label?'aria-label="'+esc(label)+'"':''} data-i="${n}">${body}</button>`
const src=key=>photos[key]||key
const image=(key,alt='',cl='')=>`<img style="${coverInfo(key)?'object-position:'+(coverInfo(key).pos*100)+'% 56%':''}" src="${esc(src(key))}" draggable="false" alt="${esc(alt)}" class="${cl}">`
const avatar=(bg,fur,eyes,band)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${bg}"/><g transform="rotate(-8 50 52)"><path d="M16 65V50a34 34 0 0 1 68 0v12" fill="none" stroke="#262531" stroke-width="8"/><path d="M16 50a34 34 0 0 1 68 0" fill="none" stroke="${band}" stroke-width="4"/><path d="M18 56 21 22Q22 17 26 21L41 33Q52 30 61 33L77 21Q81 18 81 24L83 58Q90 83 71 83L80 109H15L27 81Q9 76 18 56" fill="${fur}"/><path d="M15 54V70M85 54V70" stroke="#16171a" stroke-width="15" stroke-linecap="round"/><path d="M13 54V68M87 54V68" stroke="${band}" stroke-width="9" stroke-linecap="round"/><g fill="${eyes}"><ellipse cx="36" cy="55" rx="8" ry="10"/><ellipse cx="64" cy="55" rx="8" ry="10"/></g><g fill="#16171a"><ellipse cx="38" cy="54" rx="3.4" ry="6"/><ellipse cx="66" cy="54" rx="3.4" ry="6"/></g><path d="M47 65h6l-3 3zM43 92l14 1-8 9z" fill="${band}"/><path d="M28 74 14 77m14-7L9 70m63 4 14 4M72 70l18 1" stroke="${eyes}" stroke-width="2" stroke-linecap="round"/></g></svg>`)
;[['#ffb153','#232125','#fff3c9','#f6ede1'],['#d7dcff','#665684','#fffae1','#b1b7ff'],['#c7e2c7','#a56133','#fef7cb','#163b39'],['#ffd3df','#fff4ed','#e1b96e','#e45570']].forEach((p,i)=>photos['cat'+i]=avatar(...p))
const cats=['键盘','鼠标','耳机','显示器','鼠标垫','音箱','手柄','麦克风','其他']
const byPic=key=>catalog.gears.find(v=>v.pic===key)
const coverInfo=key=>catalog.covers.find(v=>v.pic===key)
const sample=(file,point,note='')=>{
 const {cat,model,pic,spec}=byPic('products-'+file)
 return {cat,model,pic,spec,note,point}
}
const demo=()=>({name:'阿屿',bio:'白天写代码，晚上打瓦。',tags:['FPS','罗技 G','磁轴键盘'],avatar:'cat0',cover:'plain',items:[
 sample('keys36',null,'我会给移动键单独设一套触发参数，写代码时再切回来。'),
 sample('mouse35',null,'平时用低灵敏度，桌上留出大半张鼠标垫来拉枪。'),
 sample('audio36',null,'晚上和朋友开黑用，麦克风不用的时候就拆下来。'),
 sample('mat35',null,'我更喜欢厚一点的布垫，手腕靠上去很舒服。')
]})
const razerDemo=()=>({name:'阿青',bio:'偏爱电竞绿，键盘、耳机和鼠标都得是同一套。',tags:['电竞绿','雷蛇','FPS'],avatar:'cat2',cover:'scenes1',items:[
 sample('rhunt5',[34,60],'用小一点的键盘，右手能多腾出一些空间。'),
 sample('rda0',[65,68],'这只是我日常用的鼠标，平时习惯趴握。'),
 sample('rblack11',[40,32],'周末开黑时用，平时就挂在显示器旁边。'),
 sample('rviper4',null,'换着用的另一只鼠标，带去线下和朋友组队。')
]})
const fresh=()=>({name:'',bio:'',tags:[],avatar:'cat1',cover:'plain',items:[]})
let store={demo:demo(),mine:null,current:'demo',list:false},visitor=false,draft,editAt,editor,active=-1
const profile=()=>store[store.current]
const storageKey='waishebu.prototype.v02'
try{const data=JSON.parse(localStorage.getItem(storageKey));if(data&&data[data.current]?.items)store=data
 else {
 const prev=JSON.parse(localStorage.getItem('waishebu.prototype.v01'))
 if(prev?.mine?.items){
  const m=prev.mine
  if(m.cover.startsWith('scenes')){m.cover='scenes0';m.items.forEach(g=>g.point=null)}
  m.items.forEach(g=>{if(/^products[0-9]+$/.test(g.pic))g.pic=''})
  store.mine=m
 }
}}catch{}

store.current=store.mine?'mine':'demo'
function coverArt(){
 const paths=Array.from({length:40},(_,i)=>'<path d="M -140 '+(270+i*11)+' C 270 '+(580-i*4)+' 672 '+(-255+i*4)+' 1250 '+(85+i*12)+'"/>').join('')
 const art=`<svg width="1080" height="800" viewBox="0 0 1080 800" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#0c0d12"/><stop offset=".56" stop-color="#191a20"/><stop offset="1" stop-color="#080809"/></linearGradient><linearGradient id="line" x2="1" y2=".2"><stop stop-color="#2b2b2d"/><stop offset=".4" stop-color="#56565e"/><stop offset=".84" stop-color="#ff733c"/><stop offset="1" stop-color="#38211b"/></linearGradient></defs><path d="M0 0H1080V800H0Z" fill="url(#bg)"/><g fill="none" stroke="url(#line)" stroke-width="1.55" opacity=".66" transform="rotate(-14 540 400)">${paths}</g></svg>`
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(art)
}
photos.plain=coverArt()
const showcase=['audio36','mouse35','rhunt1']
const material=['#88a5bc','#c12451','#628c99']
const categories=['耳机','鼠标','键盘']
let focusItem=0
function typeMark(){
 return `<svg class="metalword" viewBox="0 0 372 102" aria-hidden="true">
 <defs><linearGradient id="silver" x1="0%" x2="0%" y1="0%" y2="100%"><stop stop-color="#fff"/><stop offset=".5" stop-color="#d6dce2"/><stop offset="1" stop-color="#697378"/></linearGradient></defs>
 <g fill="url(#silver)" transform="translate(13 2) skewX(-7)">
 <path d="M21 0H82V21H30Q23 21 23 29V70Q23 78 30 78H58V59H39V41H82V98H21Q0 98 0 76V22Q0 0 21 0Z"/>
 <path d="M91 0H166V21H115V39H163V58H115V77H166V98H91Z"/>
 <path fill-rule="evenodd" d="M168 98 199 0H239L269 98H243L238 79H198L193 98ZM216 20 204 59H233L222 20Z"/>
 <path fill-rule="evenodd" d="M273 0H334Q356 0 356 22V40Q356 57 340 61L360 98H332L314 63H297V98H273ZM297 20V44H324Q332 44 332 37V27Q332 20 324 20Z"/>
 </g></svg>`
}
function newArt(){
 return `<div class="exhibit" role="region" aria-label="精选装备，左右滑动切换">
 <div class="lightpool"></div>${typeMark()}
 <div class="objectSlot"></div>
 <div class="modelNav">
 <div class="byline" aria-live="polite"></div>
 <div class="steps">${btn('stepGear',icon('left',18,1.75),'prev','上一件外设',-1)}${btn('stepGear',icon('arrow',18,1.75),'next','下一件外设',1)}</div></div>
 <div class="progressRail">${categories.map((c,i)=>btn('selectGear','<i></i>','step','切换至'+c,i)).join('')}</div>
 </div>`
}
function feature(idx,direction=0){
 const root=$('#page .exhibit')
 if(!root)return
 focusItem=(idx+showcase.length)%showcase.length
 const n=focusItem,q=byPic('products-'+showcase[n])
 const box=root.querySelector('.objectSlot'),line=root.querySelector('.byline')
 root.style.setProperty('--glow',material[n])
 root.dataset.idx=n
 const old=box.lastElementChild
 if(old){
  old.inert=true;old.removeAttribute('data-go')
  const fade=motion(old,[{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+(-30*direction)+'px) scale(.975)'}],230)
  if(fade)fade.finished.catch(()=>{}).finally(()=>old.remove());else old.remove()
 }
 box.insertAdjacentHTML('beforeend',btn('artinfo',image(q.pic,q.model,'heroItem i'+n),'inspect',q.model+' · 查看详情',n))
 line.innerHTML=btn('artinfo',`<span>0${n+1} / 03</span><em></em>${esc(q.name)} ${icon('forward',14)}`,'modelLink',q.model+' · 查看详情',n)
 root.querySelectorAll('.step').forEach((el,i)=>el.setAttribute('aria-current',String(i===n)))
 motion(box.lastElementChild,[{opacity:0,transform:'translate('+direction*34+'px,8px) scale(.96)'},{opacity:1,transform:'none'}],direction?480:720)
 motion(line,[{opacity:.25},{opacity:1}],380)
}
function activateArt(){
 const root=$('#page .exhibit')
 feature(focusItem)
 let x0,y0,swiped=0
 root.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY;swiped=0})
 root.addEventListener('pointerup',e=>{
  const dx=e.clientX-x0,dy=e.clientY-y0
  if(Math.abs(dx)>36&&Math.abs(dx)>1.25*Math.abs(dy)){const d=Math.sign(-dx);swiped=Date.now();feature(focusItem+d,d)}
 })
 root.addEventListener('click',e=>{if(Date.now()-swiped<350){e.stopPropagation();e.preventDefault()}},true)
 root.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const d=e.key==='ArrowRight'?1:-1;feature(focusItem+d,d);e.preventDefault()}})
}

function infoArt(i){
 const q=byPic('products-'+showcase[i])
 sheet('装备档案',`<div class="detail"><div class="detail-photo">${gearImg(q)}</div>
 <div class="eyebrow">${icon(q.cat,17)}${q.cat}</div><h2>${q.model}</h2>
 <p class="extra">${q.spec}</p>${productIntro(q)}${sourceLink(q)}</div>`,footer('start',store.mine?'打开我的名片':'制作我的名片','forward'))
}
let atHub=false
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const ease='cubic-bezier(.22,.79,.23,1)'
function motion(el,frames,ms=325,delay=0){
 if(!el?.animate||still())return
 return el.animate(frames,{duration:ms,easing:ease,delay,fill:'backwards'})
}
let timer
function toast(t){clearTimeout(timer);$('#toast').textContent=t;$('#toast').classList.add('show');timer=setTimeout(()=>$('#toast').classList.remove('show'),2100)}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(store));return true}catch{toast('浏览器空间不足，修改仅在本次打开时有效');return false}}
const footer=(go,txt,ic='',cl='hot')=>btn(go,(ic?icon(ic):'')+txt,'big pill '+cl)
const choice=(go,ic,title,sub='')=>btn(go,icon(ic,20)+'<span>'+title+(sub?'<small>'+sub+'</small>':'')+'</span>'+icon('arrow',16),'choose')
const sheet=(title,body,foot='',back='close')=>{
 $('#toast').classList.remove('show');clearTimeout(timer)
 const layer=$('#layers'),swap=!layer.hidden

 layer.innerHTML=`<section role="dialog" aria-modal="true" aria-label="${esc(title)}" class="sheet"><div class="sheet-h"><h2>${esc(title)}</h2>${btn(back,icon('close',18),'close','关闭')}</div><div class="sheet-body">${body}</div>${foot?'<div class="sheet-foot">'+foot+'</div>':''}</section>`
 layer.hidden=false;$('#page').inert=true;$('#top').inert=true
 $('.sheet-h .close').focus({preventScroll:true})
 if(!swap)motion(layer,[{opacity:0},{opacity:1}],260)
 motion($('#layers .sheet'),swap?[{opacity:.36,transform:'translateY(14px)'},{opacity:1,transform:'none'}]:[{opacity:.4,transform:'translateY(24px)'},{opacity:1,transform:'none'}],swap?310:395)
}
function close(){ $('#layers').hidden=true;$('#layers').innerHTML='';$('#page').inert=false;$('#top').inert=false }
const dot=(g,i,extra='')=>g.point?`<button type="button" class="dot ${extra}" style="left:${g.point[0]}%;top:${g.point[1]}%" aria-label="${esc(g.cat+' '+g.model)}" data-go="detail" data-i="${i}"><span>${esc(g.cat)}</span></button>`:''
const gearImg=g=>g.pic?image(g.pic,g.model,'photo '+(g.pic.startsWith('products')?'asset '+(g.cat==='键盘'?'kb':'')+(byPic(g.pic)?.light?' bright':byPic(g.pic)?.scene?' scenePic':''):'')):`<span class="fallback">${icon(g.cat,40,1.25)}</span>`
function detail(i){
 active=i
 let p=profile(),g=p.items[i]
 if(!g)return
 sheet('装备详情',`<div class="detail"><div class="detail-photo">${gearImg(g)}</div>
 <div class="eyebrow">${icon(g.cat,17)}${esc(g.cat)}</div><h2>${esc(g.model)}</h2><p class="extra">${esc(g.spec)}</p>${productIntro(byPic(g.pic))}${sourceLink(byPic(g.pic))}
 ${g.note?'<div class="review"><strong>'+image(p.avatar)+esc(p.name)+' 的使用感受</strong>'+esc(g.note)+'</div>':''}</div>`,footer('copy','复制型号','copy',visitor?'dark':'')+(visitor?'':footer('edit','编辑装备','edit')))
}
function map(){
 const p=profile()
 sheet('桌面标记',`<div class="map">${image(p.cover)}${p.items.map((g,i)=>dot(g,i)).join('')}</div><p class="map-desc">${p.items.some(g=>g.point)?'点照片上的圆点，查看装备详情':visitor?'暂时没有标记':'编辑装备时，可以在图中标出它的位置'}</p>${sourceLink(coverInfo(p.cover))}`,visitor?'':footer('mark','管理标记','pin'))
}
function mark(){
 const p=profile()
 if(!p.items.length){gearEditor(-1);return toast('先添加一件装备，再标记位置')}
 sheet('管理标记',p.items.map((g,i)=>btn('move',icon(g.cat,18)+'<span class="ell">'+esc(g.model)+'</span><small class="muted">'+(g.point?'已标记':'未标记')+'</small>'+icon('arrow',16),'choose','',i)).join(''))
}
function position(fromList=false){
 const p=profile()
 const pt=draft.point
 sheet('标记装备位置',`<div class="map positioning" id="position">${image(p.cover)}<div id="marker">${dot(draft,0,'active')}</div></div><p class="map-desc">轻点照片，标出「${esc(draft.model||draft.cat)}」的位置</p>`,footer('unpin','移除标记','','')+footer('pinok','确定位置'))
 const show=()=>$('#marker').innerHTML=dot(draft,0,'active')
 const box=$('#position')
 box.onclick=e=>{
   const r=box.getBoundingClientRect()
   const x=100*(e.clientX-r.left)/r.width,y=100*(e.clientY-r.top)/r.height
   draft.point=[Math.min(95,Math.max(5,x)),Math.min(x<28?73:88,Math.max(x<28||x>70?31:15,y))]
   show()
 }
 $('#marker').inert=true
 const back=()=>{if(fromList)mark();else gearEditor(editAt,true)}
 $('[data-go="unpin"]').onclick=()=>{draft.point=null;show()}
 $('[data-go="pinok"]').onclick=()=>{if(fromList){p.items[editAt].point=draft.point;changed();mark()}else back()}
 $('[data-go="close"]').onclick=()=>{draft.point=pt;back()}
}
function upload(cb,limit=960,square=false){
 const file=$('#file');file.value=''
 file.onchange=async()=>{
  if(!file.files.length)return
  const u=URL.createObjectURL(file.files[0])
  try{
   const im=await loadImg(u),c=document.createElement('canvas')
   const size=Math.min(im.width,im.height),w=square?size:im.width,h=square?size:im.height,r=Math.min(1,limit/Math.max(w,h))
   c.width=Math.max(1,Math.round(w*r));c.height=Math.max(1,Math.round(h*r))
   const ctx=c.getContext('2d')
   ctx.drawImage(im,(im.width-w)/2,(im.height-h)/2,w,h,0,0,c.width,c.height)
   cb(c.toDataURL('image/webp',.88))
  }catch{toast('图片读取失败，请试试 JPG 或 PNG')}
  finally{URL.revokeObjectURL(u)}
 }
 file.click()
}
const field=(name,label,val,limit,hint='',multi=false)=>`<label for="${name}">${label}</label>${multi?`<textarea class="field" id="${name}" placeholder="${hint}" maxlength="${limit}">${esc(val)}</textarea>`:`<input class="field" id="${name}" value="${esc(val)}" placeholder="${hint}" maxlength="${limit}">`}`
function profileEditor(mode='edit'){
 const p=mode==='create'?fresh():profile()
 editor={...p}
 sheet(mode==='create'?'制作我的名片':'编辑名片',`<div class="label">头像</div><div id="avas" class="avatars flex"></div>
 ${field('nick','昵称',p.name,14,'你的名字')}${field('bio','一句话介绍',p.bio,52,'你平时喜欢玩什么？')}${field('tags','个人标签 <span class="muted">用逗号分开，最多 3 个</span>',p.tags.join('，'),36,'例如 FPS，罗技 G，磁轴键盘')}
 ${mode==='create'?'<label class="import"><input id="keepGear" type="checkbox" '+(store.touched?'checked':'')+'> 沿用当前示例的装备和合影设置</label>':''}
 <details><summary>桌搭照片与位置标记（选填）</summary><div id="covers"></div></details>
 <p id="warn" class="callout" hidden>换封面后，原照片上的圆点会移除。装备清单会保留。</p>`,footer('saveprofile',mode==='create'?'创建名片':'保存名片'))
 function pics(){
  $('#covers').innerHTML=btn('coverpic',image(editor.cover)+'<span>'+icon('camera',15)+' 上传桌搭照</span>','cover-mini')+(editor.cover==='plain'?'':btn('plain','移除桌搭照','link'))+'<small>这张照片用于标记装备位置。合影背景请在合影设置中更换。</small>'
  $('#avas').innerHTML=[0,1,2,3].map(i=>btn('ava',image('cat'+i),'ava '+(editor.avatar==='cat'+i?'chosen':''),'头像 '+(i+1),i)).join('')+btn('avapic',editor.avatar.startsWith('data:')?image(editor.avatar):icon('camera',19),'ava '+(editor.avatar.startsWith('data:')?'chosen':''),'上传头像')
  $('#warn').hidden=editor.cover===p.cover||!p.items.some(g=>g.point)
 }
 pics()
 $('.sheet-body').onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  const {go,i}=b.dataset
  if(go==='plain')editor.cover='plain'
  if(go==='scene')editor.cover='scenes'+i
  if(go==='ava')editor.avatar='cat'+i
  if(go==='coverpic')return upload(pic=>{editor.cover=pic;pics()})
  if(go==='avapic')return upload(pic=>{editor.avatar=pic;pics()},220,true)
  pics()
 }
 $('[data-go="saveprofile"]').onclick=()=>{
  const name=$('#nick').value.trim(), tags=[...new Set($('#tags').value.split(/[，,、#]+/).map(t=>t.trim()).filter(Boolean))]
  if(!name){$('#nick').focus();return toast('先取一个昵称吧')}
  if(tags.length>3||tags.some(t=>Array.from(t).length>10))return toast('最多 3 个标签，每个不超过 10 个字')
  const next={...editor,name,tags,bio:$('#bio').value.trim()}
  if(next.cover!==p.cover)next.items=next.items.map(g=>({...g,point:null}))
  if(mode==='create'){if($('#keepGear').checked){
   next.items=store.demo.items.map(g=>({...g,point:null}))
   next.studio={...store.demo.studio}
  }
  store.current='mine';visitor=false}
  store[store.current]=next
  changed(true,mode==='create'?'名片已创建':'名片已更新')
 }
}
function gearEditor(i,again=false){
 const p=profile()
 if(!again){editAt=i;draft=i<0?{cat:'键盘',model:'',spec:'',note:'',pic:'',point:null}:{...p.items[i]}}
 const g=draft;let beforeCut=''
 sheet(i<0?'添加装备':'编辑装备',`<div class="flex"><button class="upload" data-go="gearpic" aria-label="上传装备照片"></button><div class="upload-text"><div class="brandchoose">${btn('library',icon('grid',17)+'从外设库选择','pill dark')}</div><div class="muted">${brands.length} 个品牌 · ${models.length} 款外设</div><div id="picfrom"></div></div></div>
 <div class="label">品类</div><div class="options">${cats.map((t,j)=>btn('category',t,'option',t,j)).join('')}</div>
 ${field('model','品牌和型号<span class="manual"></span>',g.model,36,'例如 雷蛇 Viper V4 Pro')}
 ${field('spec','颜色或配置 <span class="muted">选填</span>',g.spec,45,'例如 白色 · 800 DPI')}
 ${field('review','使用感受 <span class="muted">选填</span>',g.note,160,'好用在哪？有什么不满意的地方？',true)}
 ${p.cover==='plain'?'':choice('locate','pin',g.point?'调整照片上的位置':'在桌搭照上标记位置',g.point?'已标记':'选填，朋友点击圆点就能查看型号')}
 ${i>=0?btn('remove',icon('trash',17)+'移除这件装备','choose danger'):''}`,footer('savegear',i<0?'添加到名片':'保存修改'))
 const sync=()=>{g.model=$('#model').value.trim();g.spec=$('#spec').value.trim();g.note=$('#review').value.trim()}
 function refresh(){
  $('#model').readOnly=!!byPic(g.pic)
  $('#model').onclick=()=>{if(byPic(g.pic)){sync();chooseOfficial()}}
  $('.manual').innerHTML=byPic(g.pic)?btn('manual','改为手动填写','manual-btn'):''
  $('.upload').innerHTML=gearImg(g)+'<span>'+icon('camera',15)+'</span>'
  document.querySelectorAll('.option').forEach(o=>o.classList.toggle('selected',cats[o.dataset.i]===g.cat))
  $('#picfrom').innerHTML=g.pic?.startsWith('data:')?btn('whiteCut',beforeCut?'还原照片':'去除纯白底色','link accent'):sourceLink(byPic(g.pic))||'<span class="muted">也可以点左图上传照片</span>'
 }
 refresh()
 $('.sheet-body').onclick=e=>{
  const b=e.target.closest('button');if(!b)return
  const {go,i:n}=b.dataset
  if(go==='gearpic')return upload(pic=>{beforeCut='';g.pic=pic;refresh()},1100)
  if(go==='whiteCut'){
   if(beforeCut){g.pic=beforeCut;beforeCut='';refresh();return}
   const previous=g.pic;b.disabled=true
   return clearWhitePhoto(previous).then(photo=>{
    if(!b.isConnected||g.pic!==previous)return
    beforeCut=previous;g.pic=photo;refresh()
   }).catch(()=>{b.disabled=false;toast('没有找到可以去除的纯白底色')})
  }
  if(go==='library'){sync();return chooseOfficial()}
  if(go==='manual'){beforeCut='';e.preventDefault();sync();g.pic='';refresh();$('#model').focus();$('#model').select();return}
  if(go==='category'){
   const m=byPic(g.pic)
   g.cat=cats[n]
   if(m&&m.cat!==g.cat){g.pic='';g.point=null;if($('#model').value===m.model)$('#model').value='';if($('#spec').value===m.spec)$('#spec').value=''}
  }

  if(go==='locate'){sync();return position()}
  if(go==='remove'){sync();return confirmOp('移除装备','确定从名片移除「'+g.model+'」和对应标记吗？','移除',()=>{p.items.splice(i,1);resetPoses(p);changed(false,'装备已移除')},()=>gearEditor(i,true))}
  refresh()
 }
 $('[data-go="savegear"]').onclick=()=>{
  sync()
  if(!g.model){$('#model').focus();return toast('请填写品牌和型号')}
  if(byPic(g.pic)&&g.model!==byPic(g.pic).model){$('#model').focus();return toast('请重新选择对应型号的图片，或上传自己的照片')}
  const reflow=i<0||p.items[i].pic!==g.pic||p.items[i].cat!==g.cat
  if(i<0)p.items.unshift(g);else p.items[i]=g
  if(reflow)resetPoses(p)
  changed(false,i<0?'已添加到名片':'装备已更新')

 }
}
function confirmOp(t,desc,yes,ok,back=close){
 sheet(t,'<p style="overflow-wrap:anywhere">'+esc(desc)+'</p>',footer('cancelOp','取消','','')+footer('okOp',yes))
 $('[data-go="cancelOp"]').onclick=back;$('[data-go="okOp"]').onclick=ok
}
async function copyText(txt){
 try{await navigator.clipboard.writeText(txt);toast('已复制')}catch{
 const text=document.createElement('textarea');text.value=txt;document.body.append(text);text.select()
 let ok=false;try{ok=document.execCommand('copy')}catch{}text.remove()
 if(ok)toast('已复制');else sheet('长按或选中文字复制','<textarea class="field" style="height:165px" readonly>'+esc(txt)+'</textarea>')
 }
}
function loadImg(key){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=src(key)})}

const brands=[...new Set(catalog.gears.map(g=>g.brand))]
const models=[...new Set(catalog.gears.map(g=>g.model))]
const kinds=cats.filter(c=>catalog.gears.some(g=>g.cat===c))
const sameModel=m=>catalog.gears.filter(g=>g.model===m.model)
const alias={'盖世小鸡':'GameSir','微星':'MSI','泰坦军团':'Titan Army','绘王':'Huion','飞利浦':'Philips','珂芝':'KZZI','罗技 G':'Logitech LogitechG','雷蛇':'Razer','赛睿':'SteelSeries','八位堂':'8BitDo','卓威':'Zowie BenQ','ROG':'华硕 ASUS 玩家国度','重力星球':'GravaStar','CHERRY':'樱桃','Keychron':'渴创','RK':'Royal Kludge'}
function keywords(g){
 const common=[[/Viper/,'毒蝰'],[/Basilisk/,'巴塞利斯蛇 终极巴蛇'],[/BlackShark/,'旋风黑鲨'],[/BlackWidow/,'黑寡妇'],[/Huntsman/,'猎魂光蛛'],[/Gigantus/,'巨甲虫'],[/DeathAdder/,'炼狱蝰蛇'],[/Harpe/,'龙鳞2 龙鳞二'],[/Kraken/,'北海巨妖'],[/Dragonfly/,'蜻蜓']]
 return [g.brand,alias[g.brand]||'',g.cat,g.name,g.spec,g.about,...common.filter(([pattern])=>pattern.test(g.name)).map(x=>x[1])].join(' ').toLowerCase().replace(/[\s.-]/g,'')
}
const indexText=catalog.gears.map(keywords)
const sourceLink=q=>q?(q.name&&q.cat?external(q.src,q.brand+(q.brandPage?' 官网':' 产品页'))+' '+external(q.raw,q.credit?'报道原图':'官网原图'):external(q.src,'图片来源 · '+(q.brand||q.name.split(' · ')[0])+'官网')):''
const productIntro=q=>q?.about?'<p class="introCopy">'+esc(q.about)+'</p>':''
function addBack(cb,label){
 const b=$('#layers .sheet-h')
 b.insertAdjacentHTML('afterbegin',btn('goBack',icon('left',21),'goBack',label||'返回'))
 $('#layers .goBack').onclick=cb
}
function chooseOfficial(){library(true)}
function product(current,back,fromForm){
 const versions=sameModel(current)
 sheet('外设详情','<div id="productInfo" class="detail"></div>',footer('useKit',fromForm?'选择这款':store.current==='demo'?'添加到示例名片':'添加到我的名片',fromForm?'check':'plus'))
 addBack(back)
 if(fromForm)$('#layers .close').onclick=back
 function paint(m){
  current=m
  $('#productInfo').innerHTML=`<div class="detail-photo">${gearImg(m)}</div>
  <div class="eyebrow">${icon(m.cat,17)}${esc(m.brand)} · ${esc(m.cat)}</div><h2>${esc(m.name)}</h2>
  <p class="extra">${esc(m.spec)}</p>
  ${versions.length>1?'<div class="variantBar">'+versions.map((v,i)=>btn('variant',esc(v.color),m===v?'picked':'',v.color,i)).join('')+'</div>':''}
  ${productIntro(m)}<div class="refLine">${sourceLink(m)}${m.report?external(m.report,'IT之家报道'):''}</div>`
  motion($('#productInfo .photo'),[{opacity:.25,transform:'scale(.96)'},{opacity:1,transform:'none'}],280)
 }
 paint(current)
 $('#productInfo').onclick=e=>{const b=e.target.closest('[data-go="variant"]');if(b)paint(versions[+b.dataset.i])}
 $('[data-go="useKit"]').onclick=()=>{
  const {cat,pic,model,spec}=current
  if(!fromForm)return addSelection(current)
  if(draft.cat!==cat||draft.model&&draft.model!==model)draft.point=null
  Object.assign(draft,{cat,pic,model,spec})
  gearEditor(editAt,true)

 }
}

function external(url,label){
 return '<a class="source" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(label)+icon('forward',14)+'</a>'
}
function showStory(s){
 const q=s.file?catalog.gears.find(m=>m.file===s.file):null
 const art=s.photo?'<div class="articlePhoto '+(s.light||q?.light?'paper':q?.scene||s.photo?.endsWith('-news')?'fullpic':'')+'">'+image(s.photo,s.title)+'</div>':''
 const related=s.file==='rfk_3'?btn('otherGear','查看联名鼠标垫 '+icon('arrow',14),'otherGear'):''
 const foot=q?footer('readProduct','查看这款外设','grid'):'<a href="'+esc(s.url)+'" target="_blank" rel="noreferrer noopener" class="big pill hot">查看来源原文'+icon('forward',18)+'</a>'
 let credit=''
 if(s.photoSource)credit=external(s.photoSource,'查看原图 · '+s.source)
 else if(s.photo==='x5-news'||q?.credit)credit='图片来自 IT之家报道'
 else if(s.photo==='kzzi-news')credit=external(catalog.leadImage,'珂芝官网原图')
 sheet('新品快讯',`<article>${art}<div class="briefTags"><span>${esc(s.tag)}</span>${esc(s.source)} · ${esc(s.date.replaceAll('-','.'))}${s.time?' '+s.time:''}</div><h2>${esc(s.title)}</h2><p>${esc(s.body)}</p>${q?external(s.url,'阅读原文'):''}${related}${credit?'<div class="credit">'+credit+'</div>':''}</article>`,foot)
 if(q)$('[data-go="readProduct"]').onclick=()=>product(q,()=>showStory(s),false)
 if(related)$('[data-go="otherGear"]').onclick=()=>product(byPic('products-rfp_12'),()=>showStory(s),false)
}



;
const feedKey='waishebu.news.v2'
const feeds=['https://www.razer.com/newsroom/feed','https://www.pulsar.gg/pages/release']
const dayOf=d=>new Date(+d+28800000).toISOString().slice(0,10)
const nowText=()=>new Date().toLocaleTimeString('zh-CN',{hour12:false,hour:'2-digit',minute:'2-digit'})
function safeFeedLink(url){
 return typeof url==='string'&&(/^https:\/\/www\.ithome\.com\/1\/\d{3}\/\d{3}\.htm$/.test(url)||/^https:\/\/(www\.razer\.com\/newsroom\/product-news\/|www\.pulsar\.gg\/pages\/calendar-detail-)[\w-]+\/?$/.test(url))
}
function validNews(v){
 return v&&safeFeedLink(v.url)&&/^20\d\d-\d\d-\d\d$/.test(v.date)&&v.date>='2026-12-16'&&v.date<=dayOf(Date.now())&&typeof v.title==='string'&&v.title.length>1&&v.title.length<=220
}
function categoryOf(t){
 for(const [pattern,cat] of [[/mouse ?pad|desk ?mat|gigantus|strider/i,'鼠标垫'],[/mouse|mice|x[1-9]|viper|deathadder|basilisk|orochi|naga|crazylight/i,'鼠标'],[/key(board|pad)|huntsman|blackwidow|reclusa/i,'键盘'],[/headset|earbud|headphone|earphone|iem|kraken|blackshark|hammerhead|barracuda/i,'耳机'],[/controller|wolverine|raiju/i,'手柄'],[/seiren|microphone/i,'麦克风'],[/nommo|speaker/i,'音箱'],[/monitor/i,'显示器']])if(pattern.test(t))return cat
 return ''
}
function textAt(n,q){return (n.querySelector(q)?.textContent||'').replace(/\s+/g,' ').trim()}
function readBrand(html,id){
 let list=[]
 if(!id){
  const xml=new DOMParser().parseFromString(html,'application/xml')
  const posts=xml.querySelectorAll('item')
  if(!posts.length)throw Error('No feed items')
  for(const n of posts){
   const title=textAt(n,'title'),url=textAt(n,'link'),stamp=Date.parse(textAt(n,'pubDate')),cat=categoryOf(title+' '+textAt(n,'description'))
   if(!cat||!Number.isFinite(stamp)||stamp>Date.now()||!safeFeedLink(url))continue
   const desc='雷蛇新闻中心发布了'+cat+'相关消息。详细配置与开售地区见官方原文。'
   list.push({date:dayOf(stamp),url,title,cat,tag:cat+'动态',source:'雷蛇新闻中心',body:desc||'点击下方链接，查看雷蛇发布的产品信息。'})
  }
 }else{
  const parts=html.match(/<a\s+class="calendar-items-item[^"]*"[^>]*>[\s\S]*?<\/a>/gi)||[]
  let parsed=0
  const box=document.createElement('template')
  for(const part of parts){
   box.innerHTML=part
   const n=box.content.querySelector('a.calendar-items-item')
   if(!n)continue
   const model=textAt(n,'.calendar-items-item-title'),kind=textAt(n,'.calendar-items-item-category')
   const stamp=Date.parse(textAt(n,'.status_item.second_line')+' '+textAt(n,'.status_item.first_line')+' 00:00 UTC')
   const url='https://www.pulsar.gg'+n.getAttribute('href'),cat=categoryOf(kind+' '+model)
   if(!model||!Number.isFinite(stamp)||!safeFeedLink(url))continue
   parsed++
   if(!cat||url.endsWith('/calendar-detail-es-x2'))continue
   const date=dayOf(stamp)
   list.push({date,url,title:'Pulsar '+model+' '+cat+'发布',source:'Pulsar 发布日历',cat,tag:'新品发布',body:'Pulsar 在官方发布日历中列出了 '+model+'（'+kind+'），发布日期为 '+date+'。详细参数与销售地区请查看官方发布页。'})
  }
  if(!parsed)throw Error('No calendar entries')
 }
 return list.filter(validNews)
}
const byDate=(a,b)=>(b.date+(b.time||'00:00')).localeCompare(a.date+(a.time||'00:00'))
function storyKey(s){return s.url.replace(/\/$/,'')}
function mergeFeed(incoming){
 const present=new Set([...catalog.stories.map(storyKey),...(catalog.excludedNews||[])])
 const output=new Map()
 for(const n of incoming){
  if(!validNews(n)||present.has(storyKey(n)))continue
  if(n.url.endsWith('/calendar-detail-es-x2')&&catalog.stories.some(x=>x.file==='nes_1'))continue
  const {date,url,title}=n
  const time=/^([01]\d|2[0-3]):[0-5]\d$/.test(n.time)?n.time:''
  const cat=cats.includes(n.cat)?n.cat:'其他'
  const source=url.startsWith('https://www.ithome.com/')?'IT之家':url.startsWith('https://www.razer.com/')?'雷蛇新闻中心':'Pulsar 发布日历'
  const tag=String(n.tag||'新品动态').slice(0,12)
  const body=String(n.body||'点击原文查看产品信息。').slice(0,340)
  output.set(storyKey(n),{date,time,url,title,cat,source,tag,body})
 }
 return Array.from(output.values()).sort(byDate).slice(0,60)
}
const overWeb=['https:','http:'].includes(location.protocol)
let saved=[],serverDate=''
try{saved=mergeFeed(JSON.parse(localStorage.getItem(feedKey)||'[]'))}catch{}
let feed=[...saved,...catalog.stories].sort(byDate),checking=false,lastTry=0,newsMessage='打开后检查新品动态'
function displayStatus(){
 const note=$('#newsNote')
 if(!note)return
 const current=checking?'正在检查新品动态…':newsMessage
 note.innerHTML='<p>'+esc(current)+'</p><p>图文核对至 '+esc(catalog.checked.replaceAll('-','.'))+' · 日期为发布或报道日</p>'+external('https://digi.ithome.com/acc','更多中文外设资讯 · IT之家')
 const b=$('.syncBtn')
 b.disabled=checking;b.querySelector('span').textContent=checking?'检查中':'刷新'
}
async function getSource(url,id){
 const control=new AbortController(),stop=setTimeout(()=>control.abort(),8500)
 try{
  const r=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:control.signal})
  if(!r.ok)throw Error('Source unavailable')
  if(id===2){
   const data=await r.json()
   if(data.version!==1||!Array.isArray(data.items))throw Error('Invalid update')
   if(typeof data.checked==='string'&&/^20\d\d-\d\d-\d\d/.test(data.checked))serverDate=data.checked.slice(5,10).replace('-','/')
   return mergeFeed(data.items)
  }
  return readBrand(await r.text(),id)
 }finally{clearTimeout(stop)}
}
async function syncNews(force){
 if(checking||(!force&&Date.now()-lastTry<600000))return
 checking=true;lastTry=Date.now();displayStatus()
 const targets=overWeb?[...feeds,'./news.json']:feeds
 const results=await Promise.allSettled(targets.map(getSource))
 const done=results.map((r,i)=>r.status==='fulfilled'?['雷蛇','Pulsar','本站资讯'+(serverDate?' '+serverDate:'')][i]:'').filter(Boolean)
 const updates=results.flatMap(x=>x.status==='fulfilled'?x.value:[])
 const before=JSON.stringify(saved)
 saved=mergeFeed([...saved,...updates])
 const count=saved.filter(x=>!feed.some(s=>storyKey(s)===storyKey(x))).length
 try{localStorage.setItem(feedKey,JSON.stringify(saved))}catch{}
 checking=false
 newsMessage=done.length?nowText()+' 已读取 '+done.join('、')+(done.length<targets.length?' · 部分来源不可用':''):'暂时无法联网更新，正在显示已保存的消息'
 feed=[...saved,...catalog.stories].sort(byDate)
 if(!atHub)return
 if(before!==JSON.stringify(saved)){drawNews();motion($('#stories'),[{opacity:.5},{opacity:1}])}else displayStatus()
 if(force&&$('#layers').hidden)toast(count?'已增加 '+count+' 条新品动态':!done.length?'暂时无法更新，已保留原有消息':done.length===targets.length?'已检查新品，暂无新增':newsMessage)
}
window.addEventListener('online',()=>{if(atHub)syncNews(true)})
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&atHub)syncNews(false)})
setInterval(()=>{if(!document.hidden&&atHub)syncNews(false)},30*60*1000)


;
// All positions and textures are calculated in a 1920 × 1080 drawing space.
const W=1920,H=1080,clamp=(x,lo,hi)=>Math.max(lo,Math.min(x,hi))
const backgrounds=['石墨岩','柔光灰','胡桃木','深海蓝','落日橙','极光紫']
const palettes=[
 ['#9c9ea2','#63666c','#343639'],['#ededea','#d6d6d2','#b1b1ae'],['#ba8256','#98613d','#553420'],
 ['#244872','#142441','#060d1d'],['#ec7543','#692a26','#25171d'],['#735691','#363259','#141424']]
const makeCanvas=(w,h)=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a}
const contexts=(w,h)=>makeCanvas(w,h).getContext('2d')
function grad(c,pts,stops){
 const g=c.createLinearGradient(...pts)
 stops.forEach(([p,k])=>g.addColorStop(p,k));return g
}
function paintGround(c,n,w,h){
 const [a,b,d]=palettes[n],wood=n===2
 c.fillStyle=grad(c,[0,0,w*.76,h],[[0,a],[.48,b],[1,d]])
 c.fillRect(0,0,w,h)
 if(n<3){
  const stops=[[0,'#060a1028'],[.145,'#15111a15'],[.175,'#fff9ea3b'],[.226,'#fff3d82b'],[.262,'#221b1f12'],[.36,'#10152220'],[.406,'#ddedff11'],[.48,'#95b7ff09'],[.72,'#19223100'],[.95,'#100f1b2a']]
  c.fillStyle=grad(c,[0,0,w*.88,h*.99],stops);c.fillRect(0,0,w,h)
  if(wood){
   c.fillStyle='#25110055'
   for(let x=0;x<5;x++)c.fillRect(0,h*(x+.23)/4,w,h/590)
  }
 }else{
  function bloom(x,y,r,color){
   const g=c.createRadialGradient(x*w,y*h,0,x*w,y*h,r*w)
   g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
   c.fillStyle=g;c.fillRect(0,0,w,h)
  }
  bloom(.9,.1,.51,['#007effac','#ff7d349f','#dd4bffa6'][n-3])
  bloom(.15,1,.46,['#2277edcc','#ff491599','#494dffaf'][n-3])
  c.fillStyle=grad(c,[w*.17,0,.75*w,h],[[0,'#fff0'],[.52,'#fff0'],[.57,'#fff1'],[.64,'#fff0'],[1,'#fff0']]);c.fillRect(0,0,w,h)
 }
 const vignette=c.createRadialGradient(w*.5,h*.47,h*.3,w*.5,h*.47,w*.62)
 vignette.addColorStop(0,'#15141700');vignette.addColorStop(1,n===1?'#15141722':'#15141767')
 c.fillStyle=vignette;c.fillRect(0,0,w,h)
 let seed=818463+n
 const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const frame=c.getImageData(0,0,w,h),px=frame.data
 const smooth=t=>t*t*(3-2*t),lerp=(a,b,t)=>a+(b-a)*t
 function lattice(a,b){
  const m=new Float32Array((a+1)*(b+1))
  for(let i=0;i<m.length;i++)m[i]=random()-.5
  return (x,y)=>{
   const u=x/w*a,v=y/h*b,j=Math.floor(u),k=Math.floor(v),i=k*(a+1)+j,fx=smooth(u-j)
   return lerp(lerp(m[i],m[i+1],fx),lerp(m[i+a+1],m[i+a+2],fx),smooth(v-k))
  }
 }
 const big=lattice(17,10),stone=lattice(160,90),fibers=lattice(12,570)
 for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){
  let noise=(random()+random()-1)*[14,8,10,6,7,7][n]
  if(!n)noise+=big(x,y)*8+stone(x,y)*9
  if(wood){
   let v=(y/h+.014*Math.sin(x/w*7+y/h*18)+.005*big(x,y)+1)%1
   noise+=26*fibers(x,Math.floor(v*h)) + 3*Math.sin(v*2100)+5*Math.sin(v*175+big(x,y)*8)+5*big(x,y)
  }
  px[i]+=noise;px[i+1]+=noise;px[i+2]+=noise
 }
 c.putImageData(frame,0,0)
}
const miniBG=backgrounds.map((s,n)=>{const c=contexts(212,116);paintGround(c,n,212,116);return c.canvas.toDataURL('image/webp',.91)})
let lastBG=null
function baseLayer(p){
 const b=p.studio
 if(!lastBG||lastBG.key!==b.bg||b.bg==='photo'&&lastBG.photo!==b.photo||b.bg==='color'&&lastBG.color!==b.color){
  const c=contexts(W,H)
  if(b.bg==='color'){c.fillStyle=b.color;c.fillRect(0,0,W,H)}
  else if(b.bg!=='photo')paintGround(c,+b.bg,W,H)
  lastBG={key:b.bg,photo:b.photo,color:b.color,canvas:c.canvas}
 }
 return lastBG.canvas
}
const backgroundsLoaded=new Map()
async function prepareGround(p){
 if(p.studio.bg==='photo'&&p.studio.photo&&!backgroundsLoaded.has(p.studio.photo)){
  const key=p.studio.photo
  const loaded=await loadImg(key)
  backgroundsLoaded.clear();backgroundsLoaded.set(key,loaded)
 }
}
function drawGround(c,p){
 const b=p.studio,img=backgroundsLoaded.get(b.photo)
 if(b.bg==='photo'&&img){
  const ratio=Math.max(W/img.width,H/img.height)*(b.zoom||1)
  const w=img.width*ratio,h=img.height*ratio
  c.fillStyle='#1a1a1b';c.fillRect(0,0,W,H)
  c.drawImage(img,(W-w)*(b.px??.5),(H-h)*(b.py??.5),w,h)
 }else c.drawImage(baseLayer(p),0,0)
 if(b.light!==100){
  c.fillStyle=b.light<100?'rgba(0,0,0,'+(1-b.light/100)+')':'rgba(255,255,255,'+((b.light-100)/125)+')'
  c.fillRect(0,0,W,H)
 }
}


;
// Images from the catalog remain unchanged. These paths isolate products in lifestyle shots.
// Coordinates use a normalized 300 × 200 space, irrespective of the source aspect ratio.
const side='M144 49L148 42Q152 40 157 46L165 56Q183 80 184 104Q186 136 169 154L161 149 154 127 152 108 143 77Q135 52 144 49Z'
const paths={
 rogmini_52:side,rogmini_53:side,rogmini_55:side,
 rogmini_54:'M79 113Q86 101 100 95Q104 82 118 83Q144 64 173 68Q206 72 225 119Q218 129 198 131L124 138Q90 139 85 129Z',
 nes_1:'M68 168Q66 164 107 137Q110 117 133 115Q154 85 196 97Q221 99 233 142Q225 158 162 179L88 190Q69 186 68 168Z',
 atk_136:'M108 101L116 81 197 95 217 127 151 162Z',
 nrk_1:'M99 164L105 142 183 142 195 165Z',
 narc_3:'M24 125Q26 108 79 86Q166 35 232 65Q272 86 278 128Q276 141 256 145L190 154Q126 178 57 164Q30 158 24 125Z',
 as680:'M28 61L50 22Q52 18 59 20L154 34Q164 36 159 47L139 82Q136 87 126 85L30 66Z M141 113L180 73Q182 68 190 71L284 100Q293 104 283 113L256 146Q253 151 245 148L146 120Z M9 92L18 73 126 95 119 114 9 96Z M114 141L130 127 242 158 224 180 115 146Z',
 as682:'M30 42Q32 35 41 37L139 37Q148 38 148 49L145 161 39 161 30 108Z M153 43Q154 37 164 37L262 37Q271 37 271 47L261 161H155Z',
 riviera0:'M87 104L209 104 209 164 87 164Z M219 151L224 128 239 129 245 134 242 145Q250 167 228 164Q218 162 219 151Z',
 gamesir0:'M36 163C39 123 60 79 80 63Q92 53 119 52L185 52Q222 52 233 62Q277 111 277 163L253 164Q229 128 203 120L114 120Q96 126 74 163Z',
 gc0:'M76 140L78 107Q79 92 91 89Q116 79 135 91Q142 94 143 107L143 138Q142 146 139 145Q135 145 134 139L132 125Q112 132 89 125L85 141Q80 151 76 140Z M158 141L160 107Q162 91 174 89Q196 81 216 91Q223 95 223 106L225 137Q224 146 220 145L217 141 214 125Q193 133 169 125L166 141Q161 150 158 141Z',
 atk_5:'M87 141L87 72L90 45Q94 22 149 20Q204 22 210 45L213 141C211 193 92 194 87 141Z',
 rogk_0:'M1 54H269V158H1Z',
 rghead_0:'M67 133Q58 101 83 91L76 84Q112 -1 164 37Q181 53 177 83L166 84 165 90Q192 103 179 125Q166 146 124 141L101 143 29 155 2 161 0 142 26 143Z'
}
function whiteCut(data,w,h){
 const q=new Int32Array(w*h),d=data.data
 let a=0,b=0
 function visit(i){
  const j=i*4
  if(d[j+3]&&Math.min(d[j],d[j+1],d[j+2])>=246){
   d[j+3]=0;q[b++]=i
  }
 }
 for(let x=0;x<w;x++){visit(x);visit(w*(h-1)+x)}
 for(let y=0;y<h;y++){visit(y*w);visit((y+1)*w-1)}
 while(a<b){
  const i=q[a++]
  if(i%w>0)visit(i-1)
  if((i+1)%w)visit(i+1)
  if(i>=w)visit(i-w)
  if(i<w*(h-1))visit(i+w)
 }
 return b>0&&b<w*h*.99
}
async function clearWhitePhoto(key){
 const im=await loadImg(key),c=contexts(im.width,im.height)
 c.drawImage(im,0,0)
 const px=c.getImageData(0,0,im.width,im.height)
 if(!whiteCut(px,im.width,im.height))throw Error('no background')
 c.putImageData(px,0,0)
 return c.canvas.toDataURL('image/webp',.94)
}
const sprites=new Map()
async function cutout(key){
 const im=await loadImg(key),w=im.width,h=im.height,c=contexts(w,h)
 const q=byPic(key),f=q?.file
 if(paths[f]){
  c.scale(w/300,h/200);c.clip(new Path2D(paths[f]));c.resetTransform()
 }else if(/^rhunt[13]$/.test(f)){
  c.beginPath();c.rect(0,h*.193,w,h*.807);c.clip()
 }else if(/^keys3/.test(f)){
  c.beginPath();c.rect(0,h*.198,w,h*.802);c.clip()
 }else if(/^pulsar_(53|55)/.test(f)){
  c.beginPath();c.rect(0,0,w,h*.88);c.clip()
 }else if(q?.scene){
  c.beginPath();c.roundRect(0,0,w,h,Math.min(w,h)*.055);c.clip()
 }
 c.drawImage(im,0,0)
 const px=c.getImageData(0,0,w,h),d=px.data
 if(!paths[f]&&(q?.light||/^ngrav/.test(f))){whiteCut(px,w,h);c.putImageData(px,0,0)}
 let l=w,t=h,r=0,b=0
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  if(d[4*(y*w+x)+3]<32)continue
  l=Math.min(x,l);r=Math.max(x,r);t=Math.min(y,t);b=Math.max(b,y)
 }
 if(r<=l||b<=t)throw Error('empty image')
 const result=contexts(r-l+1,b-t+1)
 result.drawImage(c.canvas,-l,-t)
 return result.canvas
}
function getSprite(key){
 if(!sprites.has(key))sprites.set(key,cutout(key).catch(()=>null))
 return sprites.get(key)
}
function studioOf(p){
 if(!p.studio){
  p.studio={bg:0,light:100,color:'#b1bbc0',photo:'',zoom:1,px:.5,py:.5,layout:0}
 }
 return p.studio
}
function resetPoses(p){p.items.forEach(g=>{delete g.pose;delete g.z})}
const rad=x=>x*Math.PI/180
function occupied(w,h,rot){
 const cs=Math.abs(Math.cos(rad(rot))),sn=Math.abs(Math.sin(rad(rot)))
 return [w*cs+h*sn,w*sn+h*cs]
}
function fit(a,x,y,bw,bh,angle,z){
 const [w,h]=occupied(a.im.width,a.im.height,angle)
 const scale=Math.min(bw*W/w,bh*H/h)
 a.w=a.im.width*scale;a.h=a.im.height*scale
 a.initial={x,y,size:1,angle}
 a.z=z??a.i
}
// Keep a mouse on its mat and let wider objects use the horizontal space.
function arrange(rows,layout){
 if(!rows.length)return
 const remaining=rows.slice()
 const find=cat=>remaining.find(a=>a.g.cat===cat)
 const pad=find('鼠标垫'),mouse=find('鼠标'),keyboard=find('键盘'),audio=find('耳机')
 const pair=!layout&&pad&&mouse
 if(pair)remaining.splice(remaining.indexOf(mouse),1)
 const n=remaining.length
 if(!layout&&keyboard&&audio&&mouse&&n===4){
  const extra=remaining.find(a=>a!==keyboard&&a!==audio&&a!==(pad||mouse))
  fit(audio,.22,.305,.29,.5,-18)
  fit(keyboard,.338,.706,.58,.49,-9)
  if(pad){
   fit(pad,.794,.579,.36,.69,11,-1)
   fit(extra,.49,.228,.252,.337,6)
  }else{
   fit(mouse,.747,.642,.21,.446,15)
   fit(extra,.585,.239,.33,.36,8)
  }
 }else if(!layout&&keyboard&&audio&&n===3&&(pad||mouse)){
  fit(audio,.235,.279,.33,.47,-18)
  fit(keyboard,.335,.692,.582,.5,-10)
  fit(pad||mouse,pad?.75:.733,.481,pad?.423:.22,pad?.75:.465,12,-1)
 }else if(!layout&&keyboard&&n===2){
  const other=remaining.find(a=>a!==keyboard)
  fit(keyboard,.365,.55,.607,.75,-10)
  fit(other,.794,.432,.32,other===mouse?.448:.68,13,-1)
 }else{
  let best=-Infinity,cols=1
  const physical=a=>({'键盘':1.45,'鼠标垫':1.42,'耳机':1,'麦克风':.87,'显示器':1.6,'鼠标':.63,'手柄':.86}[a.g.cat]||1)
  const sizes=remaining.map(physical),largest=Math.max(...sizes)
  for(let col=1;col<=n;col++){
   const lines=Math.ceil(n/col),cw=W/col,ch=H/lines
   let score=0
   for(const {im} of remaining)score+=Math.sqrt(im.width*im.height)*Math.min(cw/im.width,ch/im.height)
   score*=1-.14*(lines*col-n)/n
   if(score>best){best=score;cols=col}
  }
  const lines=Math.ceil(n/cols)
  remaining.forEach((a,i)=>{
   const line=Math.floor(i/cols),units=Math.min(cols,n-line*cols)
   const alt=(i%2===0?-1:1)
   const angle=layout?0:alt*(a.g.cat==='键盘'?7:12)
   const ratio=layout?1:Math.sqrt(sizes[i]/largest)
   fit(a,(i%cols+.5+(cols-units)*.5)/cols,(line+.5+(layout||n===1?0:alt*.043))/lines,
    (n===1?.76:.88)*ratio/cols,(n===1?.76:.83)*ratio/lines,angle)
  })
 }
 if(pair){
  const {x,y,angle}=pad.initial
  fit(mouse,x,y,pad.w*.47/W,pad.h*.6/H,angle+7,rows.length+1)
 }
}
async function compose(p){
 const b=studioOf(p)
 const tasks=p.items.map(async(g,i)=>({g,i,im:g.pic?await getSprite(g.pic):null}))
 const [result]=await Promise.all([Promise.all(tasks),prepareGround(p)])
 const rows=result.filter(a=>a.im)
 arrange(rows,b.layout)
 for(const a of rows)if(a.g.pose)constrain(a,a.g.pose)
 return rows
}
const pose=a=>a.g.pose||a.initial
const editPose=a=>a.g.pose??={...a.initial}
function constrain(a,t){
 const [w,h]=occupied(a.w,a.h,t.angle)
 t.size=clamp(t.size,.25,Math.min(3,W*.99/w,H*.99/h))
 const rx=w*t.size/W/2,ry=h*t.size/H/2
 t.x=clamp(t.x,rx,1-rx);t.y=clamp(t.y,ry,1-ry)
}
function stacked(rows){return [...rows].sort((a,b)=>(a.g.z??a.z)-(b.g.z??b.z))}
function paint(c,p,rows){
 c.save()
 c.imageSmoothingQuality='high'
 drawGround(c,p)
 for(const a of stacked(rows)){
  const t=pose(a),w=a.w*t.size,h=a.h*t.size
  c.save();c.translate(t.x*W,t.y*H);c.rotate(rad(t.angle))
  const cast=Math.min(1,Math.max(w,h)/480)*(a.g.cat==='鼠标垫'?.26:1)
  c.shadowColor='rgba(4,6,12,.48)';c.shadowOffsetX=17*cast;c.shadowOffsetY=32*cast;c.shadowBlur=37*cast
  c.drawImage(a.im,-w/2,-h/2,w,h)
  c.shadowColor='rgba(0,0,0,.65)';c.shadowOffsetX=3*cast;c.shadowOffsetY=7*cast;c.shadowBlur=10*cast
  c.drawImage(a.im,-w/2,-h/2,w,h)
  c.restore()
 }
 c.restore()
}
async function compositeCanvas(p){
 const c=contexts(W,H),rows=await compose(p)
 paint(c,p,rows)
 return c.canvas
}
function hitTest(rows,x,y){
 for(const a of stacked(rows).reverse()){
  const t=pose(a),dx=x-t.x*W,dy=y-t.y*H,cs=Math.cos(rad(t.angle)),sn=Math.sin(rad(t.angle))
  const u=(dx*cs+dy*sn)/(a.w*t.size)+.5,v=(dy*cs-dx*sn)/(a.h*t.size)+.5
  if(u<0||u>=1||v<0||v>=1)continue
  if(a.im.getContext('2d').getImageData(Math.floor(u*a.im.width),Math.floor(v*a.im.height),1,1).data[3]>24)return a
 }
}

;
let rows=[],selection=null,painting=0,sceneId=0
function studio(p){
 studioOf(p)
 return `<div class="studio${visitor?' preview':''}">
 <div class="stage">
 <div id="surface">
 <canvas width="1920" height="1080" id="photo" aria-label="${esc(p.name)}的装备合影" tabindex="0"></canvas>
 <div id="outline" hidden></div><div id="photoMsg">正在合成装备…</div>
 <div class="floatActions">${btn('expand',icon('expand',18),'glass','放大查看合影')}</div>
 ${visitor?'':'<span id="hint" class="glass">'+icon('drag',15)+'拖动装备调整位置</span>'}
 </div>
 <div id="tools" hidden></div>
 </div>
 ${visitor?'':'<aside id="settings"></aside>'}
 </div><p id="missing" class="muted" hidden></p>`
}
function range(id,label,value,min,max,step,unit,ico=''){
 return `<label class="range">${ico?icon(ico,17):''}<span>${label}</span><input type="range" id="${id}" aria-label="${label}" min="${min}" max="${max}" value="${value}" step="${step}" data-unit="${unit}"><output>${value}${unit}</output></label>`
}
function settings(){
 const root=$('#settings')
 if(!root)return
 const b=studioOf(profile())
 root.innerHTML=`<div class="line settingTitle"><h2>${icon('tune',20)}合影设置</h2>${btn('resetLayout',icon('refresh',15)+'重排','link','恢复自动排列')}</div>
 <div class="layout"><div class="label">排列方式</div>
 <div class="segments">${['自由摆放','整齐排列'].map((s,i)=>btn('layout',icon(i?'grid':'layers',17)+s,b.layout===i?'on':'',s,i)).join('')}</div></div>
 <div class="background"><div class="line"><div class="label">背景</div><small>${backgrounds[b.bg]||(b.bg==='photo'?'我的照片':'自定义纯色')}</small></div>
 <div class="swatches">${backgrounds.map((s,i)=>btn('backdrop',image(miniBG[i],s)+(b.bg===i?'<b>'+icon('check',15,2.5)+'</b>':''),b.bg===i?'selected':'',s,i)).join('')}</div>
 <div class="custom">${btn('uploadBG',icon('upload',17)+(b.photo?'更换照片':'上传背景'),'outline'+(b.bg==='photo'?' on':''))}
 <label class="outline color ${b.bg==='color'?'on':''}"><input id="tint" type="color" aria-label="自定义纯色背景" value="${b.color}">纯色背景</label></div>
 ${b.photo?'<div class="photoOpts">'+(b.bg==='photo'?btn('cropBG',icon('crop',15)+'调整取景','link'):btn('reuseBG','使用上次上传的照片','link'))+btn('forgetBG',icon('trash',15)+'移除','link')+'</div>':''}</div>
 ${range('lighting','亮度',b.light,30,160,1,'%','sun')}`
 const color=$('#tint')
 color.oninput=()=>{b.bg='color';b.color=color.value;requestPaint()}
 color.onchange=()=>{b.bg='color';b.color=color.value;settings();requestPaint();persist()}
 $('#lighting').oninput=e=>{b.light=Number(e.target.value);setOutput(e.target);requestPaint()}
 $('#lighting').onchange=persist
}
function persist(){
 if(store.current==='demo')store.touched=true
 save()
}
function setOutput(el,val=el.value){el.value=val;el.nextElementSibling.textContent=val+el.dataset.unit}
function requestPaint(){
 if(!painting)painting=requestAnimationFrame(()=>{
  painting=0
  const c=$('#photo')
  if(!c)return
  paint(c.getContext('2d'),profile(),rows)
  outline()
 })
}
function outline(){
 const box=$('#outline'),a=selection
 if(!box)return
 box.hidden=!a
 if(!a)return
 const t=pose(a)
 Object.assign(box.style,{left:t.x*100+'%',top:t.y*100+'%',width:(a.w*t.size/W)*100+'%',height:(a.h*t.size/H)*100+'%',transform:'translate(-50%,-50%) rotate('+t.angle+'deg)'})
}
function selectObject(a){
 const tools=$('#tools')
 if(!tools)return
 selection=a
 outline()
 tools.hidden=!a
 if($('#hint'))$('#hint').hidden=!!a||!rows.length
 document.querySelectorAll('.gearCard').forEach(el=>el.classList.toggle('focused',Number(el.dataset.gear)===a?.i))
 if(!a){tools.innerHTML='';return}
 const t=pose(a)
 tools.innerHTML=`<div class="toolHeader"><b class="ell">${esc(a.g.model)}</b>
 ${btn('front',icon('layers',15)+'置顶','link')}${btn('undoOne',icon('refresh',15)+'复位','link')}${btn('done',icon('check',15)+'完成','link accent')}</div>
 <div class="scales">${range('size','大小',Math.round(t.size*100),25,300,1,'%')}${range('angle','旋转',t.angle,-180,180,1,'°')}</div>`
 for(const k of ['size','angle']){
  const el=$('#'+k)
  el.oninput=()=>{
   const q=editPose(a);q[k]=Number(el.value)/(k==='size'?100:1)
   constrain(a,q);requestPaint()
   setOutput($('#size'),Math.round(q.size*100));setOutput($('#angle'),q.angle)
  }
  el.onchange=persist
 }
}
function bindPhoto(){
 const canvas=$('#photo')
 if(visitor)return
 let move=null
 function coords(e){
  const r=canvas.getBoundingClientRect()
  return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]
 }
 canvas.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary)return
  const [x,y]=coords(e),a=hitTest(rows,x,y)
  selectObject(a)
  if(!a)return
  const t=pose(a)
  move={a,id:e.pointerId,dx:t.x-x/W,dy:t.y-y/H}
  canvas.setPointerCapture(e.pointerId);canvas.classList.add('grabbing')
 }
 canvas.onpointermove=e=>{
  if(!move||e.pointerId!==move.id)return
  const [x,y]=coords(e),q=editPose(move.a)
  q.x=x/W+move.dx;q.y=y/H+move.dy
  constrain(move.a,q)
  requestPaint()
 }
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>{
  if(move&&move.id===e.pointerId){move=null;canvas.classList.remove('grabbing');persist()}
 }
 canvas.onkeydown=e=>{
  if(!rows.length)return
  if(e.key==='Enter'){selectObject(rows[(rows.indexOf(selection)+1)%rows.length]);e.preventDefault();return}
  if(!selection||!e.key.startsWith('Arrow'))return
  e.preventDefault()
  const t=editPose(selection),step=e.shiftKey?25:5
  t.x+=({ArrowLeft:-1,ArrowRight:1}[e.key]||0)*step/W
  t.y+=({ArrowUp:-1,ArrowDown:1}[e.key]||0)*step/H
  constrain(selection,t);requestPaint();persist()
 }
}
async function mountStudio(){
 const id=++sceneId,p=profile()
 rows=[];selection=null;settings()
 for(const key of sprites.keys())if(!p.items.some(g=>g.pic===key))sprites.delete(key)
 const canvas=$('#photo')
 let result
 try{result=await compose(p)}catch{
  p.studio.bg=0;result=await compose(p);toast('背景无法读取，已显示默认背景')
 }
 if(id!==sceneId||!canvas.isConnected)return
 rows=result;const message=$('#photoMsg')
 message.hidden=!!rows.length
 if(!rows.length)message.innerHTML=`<strong>${p.items.length?'给装备补一张照片':'选几件装备，生成第一张合影'}</strong>${visitor?'':btn('browse',icon('plus')+'从外设库选择','pill hot')}`
 if($('#hint'))$('#hint').hidden=!rows.length
 for(const b of document.querySelectorAll('[data-go="download"],[data-go="expand"]'))b.disabled=!rows.length
 if(rows.some(a=>byPic(a.g.pic)?.file==='msi1')){
  $('#missing').hidden=false;$('#missing').textContent='微星 STRIKE 700 的原图有手部遮挡，合影中保留了完整的场景照。编辑装备可换用自己的透明底图片。'
 }
 if(rows.length!==p.items.length){
  $('#missing').hidden=false;$('#missing').textContent+='有 '+(p.items.length-rows.length)+' 件装备缺少可用照片，已保留在清单里。编辑装备可上传透明底图片。'
 }
 paint(canvas.getContext('2d'),p,rows)
 bindPhoto()
}
function autoLayout(n){
 const p=profile()
 if(n!=null)p.studio.layout=n
 resetPoses(p);arrange(rows,p.studio.layout);selectObject(null);settings();requestPaint();persist()
 motion($('#photo'),[{opacity:.67,transform:'scale(.99)'},{opacity:1,transform:'none'}])
}
async function useGround(bg){
 const p=profile(),b=p.studio
 b.bg=bg
 settings()
 try{await prepareGround(p)}catch{b.bg=0;toast('照片无法读取，请更换背景');settings()}
 if(bg!==b.bg)return
 requestPaint();persist()
 motion($('#photo'),[{opacity:.8},{opacity:1}],240)
}
function uploadBG(){
 const p=profile()
 upload(photo=>{
  if(p!==profile())return
  Object.assign(p.studio,{photo,px:.5,py:.5,zoom:1,light:100})
  useGround('photo')
 },2100)
}
function cropBG(){
 const p=profile(),b=p.studio,tmp={...p,studio:{...b}}
 sheet('调整背景取景',`<canvas id="crop" width="1920" height="1080"></canvas>
 ${range('zoom','缩放',Math.round(b.zoom*100),100,300,1,'%')}
 ${range('px','水平',Math.round(b.px*100),0,100,1,'%')}
 ${range('py','垂直',Math.round(b.py*100),0,100,1,'%')}<p class="muted">先放大照片，再调整画面中保留的区域。</p>`,footer('applyCrop','应用取景'))
 const draw=()=>paint($('#crop').getContext('2d'),tmp,rows)
 draw()
 for(const key of ['px','py','zoom']){
  $('#'+key).oninput=e=>{tmp.studio[key]=Number(e.target.value)/100;setOutput(e.target);draw()}
 }
 $('[data-go="applyCrop"]').onclick=()=>{Object.assign(b,tmp.studio);close();persist();requestPaint()}
}
const studioActions={
 layout:autoLayout,resetLayout:()=>{autoLayout();toast('已恢复自动排列')},uploadBG,cropBG,backdrop:useGround,reuseBG:()=>useGround('photo'),
 forgetBG:()=>confirmOp('移除背景照片','确定从这张名片中移除已上传的背景吗？','移除',()=>{const b=profile().studio;b.photo='';backgroundsLoaded.clear();close();useGround(b.bg==='photo'?0:b.bg)}),
 done:()=>selectObject(null),undoOne:()=>{delete selection.g.pose;delete selection.g.z;selectObject(selection);persist();requestPaint()},
 front:()=>{selection.g.z=Math.max(...rows.map(a=>a.g.z??a.z))+1;requestPaint();persist();toast('已放到最上层')},
 adjust:i=>{
  const a=rows.find(a=>a.i===i)
  if(!a)return gearEditor(i)
  selectObject(a);$('#surface').scrollIntoView({block:'center',behavior:still()?'instant':'smooth'});$('#photo').focus({preventScroll:true})
 }
}

;
const basket=new Map()
const blankFilters=()=>({cat:'全部',query:'',brand:''})
let filters=blankFilters()
function library(fromForm=false,state=fromForm?blankFilters():filters){
 const view=`<section id="library">
 <div class="filters"><label class="search">${icon('search',19)}<input type="search" id="searchKit" maxlength="80" autocomplete="off" placeholder="搜索型号、品牌或别名" aria-label="搜索外设" value="${esc(state.query)}"></label>
 <select id="brand" aria-label="筛选品牌">${['',...brands].map(b=>'<option '+(b===state.brand?'selected':'')+' value="'+esc(b)+'">'+esc(b||'全部品牌')+'</option>').join('')}</select></div>
 <div id="categories">${['全部',...kinds].map((v,i)=>btn('filter',(i?icon(v,17):'')+v,v===state.cat?'on':'',v,i)).join('')}</div>
 <div id="found"></div><div id="results" class="grid"></div></section>`
 if(fromForm){
  sheet('选择外设',view)
  $('.sheet').classList.add('wide')
  $('.sheet-h .close').onclick=()=>gearEditor(editAt,true)
 }else{
  $('#page').innerHTML=`<div class="sectionTitle"><div><h1>外设库</h1><p>${brands.length} 个品牌 · ${models.length} 款外设 · 可多选添加到${store.current==='demo'?'示例':'我的'}名片</p></div>${btn('add',icon('plus',17)+'手动添加','pill')}</div>${view}<div id="basket" hidden></div>`
 }
 const input=$('#searchKit'),result=$('#results'),main=$('#library')
 function draw(){
  const terms=state.query.toLowerCase().trim().split(/\s+/).map(s=>s.replace(/[.-]/g,''))
  const shown=new Set(),filtered=[]
  catalog.gears.forEach((q,i)=>{
   if(state.cat!=='全部'&&q.cat!==state.cat||state.brand&&state.brand!==q.brand||shown.has(q.model)||!terms.every(s=>indexText[i].includes(s)))return
   shown.add(q.model);filtered.push(i)
  })
  $('#found').textContent='共 '+filtered.length+' 款'
  result.innerHTML=filtered.map(i=>{
   const q=catalog.gears[i],variants=sameModel(q)
   const chosen=variants.find(m=>fromForm?m.pic===draft.pic:basket.has(m.pic))
   return `<div class="catalogCard">${btn('showProduct',`<div class="minihead">${esc(q.brand)} <span>${variants.length>1?variants.length+' 款配色':esc(q.cat)}</span></div><div class="itemPic">${gearImg(chosen||q)}</div><b>${esc(q.name)}</b><small class="ell">${esc((chosen||q).spec)}</small>`,'catalogOpen',q.model,i)}
   ${fromForm?'':btn('toggleKit',icon(chosen?'check':'plus',18),'pick'+(chosen?' picked':''),(chosen?'移除':'选择')+q.model,catalog.gears.indexOf(chosen||q))}</div>`
  }).join('')||'<div class="empty">没有找到匹配的外设。'+btn('clearFilter','清空筛选','link accent')+'</div>'
  if(!fromForm)paintBasket()
 }
 input.oninput=()=>{state.query=input.value;draw()}
 $('#brand').onchange=e=>{state.brand=e.target.value;draw()}
 main.onclick=e=>{
  const el=e.target.closest('button')
  if(!el)return
  const {go,i}=el.dataset,q=catalog.gears[i]
  if(go==='filter'||go==='clearFilter'){
   if(go==='clearFilter'){Object.assign(state,blankFilters());input.value='';$('#brand').value=''}
   else state.cat=['全部',...kinds][i]
   main.querySelectorAll('#categories button').forEach((b,j)=>b.classList.toggle('on',['全部',...kinds][j]===state.cat))
   draw()
  }
  if(go==='showProduct'){
   const y=fromForm?$('.sheet-body').scrollTop:0
   product((fromForm?sameModel(q).find(m=>m.pic===draft.pic):sameModel(q).find(m=>basket.has(m.pic)))||q,()=>{
    if(fromForm){library(true,state);$('.sheet-body').scrollTop=y}else close()
   },fromForm)
  }
  if(go==='toggleKit'){
   if(basket.has(q.pic))basket.delete(q.pic);else basket.set(q.pic,q)
   el.classList.toggle('picked',basket.has(q.pic));el.innerHTML=icon(basket.has(q.pic)?'check':'plus',18)
   el.setAttribute('aria-label',(basket.has(q.pic)?'移除':'选择')+q.model)
   paintBasket()
  }
 }
 draw()
}
function paintBasket(){
 const el=$('#basket')
 if(!el)return
 el.hidden=!basket.size
 el.innerHTML=`<div class="pickedList">${[...basket.values()].map((q,i)=>btn('unpick',gearImg(q)+icon('close',12),'thumb','取消选择 '+q.model,i)).join('')}</div><strong>已选 ${basket.size} 件</strong>${btn('clearBasket','清空','link')}${btn('addSet','添加到名片'+icon('forward',17),'hot pill')}`
}
function addSelection(extra){
 if(extra){
  for(const m of sameModel(extra))basket.delete(m.pic)
  basket.set(extra.pic,extra)
 }
 if(!basket.size)return
 const p=profile(),picked=[...basket.values()].filter(m=>!p.items.some(g=>g.pic===m.pic))
 p.items.push(...picked.map(m=>sample(m.file,null)))
 basket.clear()
 if(picked.length)resetPoses(p)
 changed(true,picked.length?'已添加 '+picked.length+' 件装备，合影已更新':'这些装备已在名片中')
}
function drawNews(){
 const el=$('#stories')
 if(!el)return
 el.innerHTML=(route==='home'?feed.slice(0,3):feed).map((s,i)=>{
  const q=byPic(s.photo)
  const art=s.photo?image(s.photo,s.title):icon(s.cat,64,1.25)
  return btn('story',`<div class="newsImage ${s.light||q?.light?'paper':q?.scene||s.photo?.endsWith('-news')?'fullpic':''}">${art}</div><div class="newsText"><small>${esc(s.source)}<time>${esc(s.date.replaceAll('-','.'))}</time></small><h3>${esc(s.title)}</h3></div>`,'story',s.title,i)
 }).join('')
 displayStatus()
}
function news(){
 $('#page').innerHTML=`<div class="sectionTitle"><div><h1>新品资讯</h1><p>关注新发布的外设和品牌动态</p></div>${btn('sync',icon('refresh',17)+'<span>刷新</span>','pill syncBtn')}</div><div id="stories"></div><div id="newsNote"></div>`
 drawNews();syncNews(false)
}
function homepage(){
 const p=profile()
 $('#page').innerHTML=`<div class="intro">
 <div class="introText"><b>外设簿</b><h1>把你的装备<br>摆在一起。</h1>
 <p>从外设库选好型号，搭配喜欢的背景。<br>一键生成装备合影，分享你的专属名片。</p>
 ${btn('start','打开我的名片'+icon('forward'),'pill hot')}${btn('browse','逛逛外设库','pill')}</div>
 ${newArt()}</div>
 <div class="stats">${image(p.avatar,'','avatar')}<div><h2>欢迎回来，${esc(p.name)}</h2><p>${store.current==='demo'?'示例名片':'我的名片'} · 已收集 ${p.items.length} 件装备</p></div>${btn('start',icon('arrow',20),'circle','查看装备')}</div>
 <div class="line sectionTitle"><h2>新品资讯</h2>${btn('news','查看全部'+icon('arrow',15),'link')}</div>
 <div id="stories"></div>`
 activateArt();drawNews();syncNews(false)
}

;
Object.assign(symbols,{
 expand:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',
 tune:'M3 7h3m4 0h11M3 17h10m4 0h4M10 7a2 2 0 1 0-4 0 2 2 0 1 0 4 0M17 17a2 2 0 1 0-4 0 2 2 0 1 0 4 0',
 layers:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
 upload:'M4 16v4h16v-4M12 15V3M7 8l5-5 5 5',
 drag:'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3',
 crop:'M6 3v13a2 2 0 0 0 2 2h13M3 6h13a2 2 0 0 1 2 2v13',
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0'
})
const logo=`<svg viewBox="0 0 36 36" width="36" height="36" aria-hidden="true"><path fill="currentColor" d="M18 1.7 34 10.4 27.9 13.8 18 8.4 8.2 13.8 2 10.4ZM2 13.4 15.3 20.7V34L2 26.6ZM18 34V20.7L34 12V18.8L24 24.3V27L34 21.5V26.7Z"/><path fill="currentColor" d="m11 15.2 7-3.8 7 3.8-7 3.9Z"/></svg>`
const pages={home:'首页',card:'我的名片',library:'外设库',news:'新品资讯'}
let route='card'
function header(){
 const p=profile()
 $('#top').innerHTML=`<div class="wrap nav"><a href="#home" class="brand">${logo}外设簿</a>
 <nav>${Object.entries(pages).map(([k,v])=>'<a href="#'+k+'" '+(route===k?'aria-current="page"':'')+'>'+v+'</a>').join('')}</nav>
 <div class="account">${store.current==='demo'?btn(store.mine?'mine':'create',store.mine?'回到我的名片':'创建我的名片','pill white'):btn('browse',icon('plus',16)+'添加装备','pill white')}
 ${btn('menu',image(p.avatar,'','avatar')+icon('down',15),'profile','账户与名片')}</div></div>`
}
function card(){
 const p=profile(),demo=store.current==='demo'
 $('#page').innerHTML=`<div class="profileRow">
 <div class="identity">${image(p.avatar,'','avatar')}<div class="bio"><div class="nameRow"><h1>${esc(p.name)}的装备名片</h1>${demo&&!visitor?'<span class="badge">示例</span>':''}${visitor?'':btn('profile',icon('edit',17),'link','编辑名片')}</div>
 <div class="tagline">${p.bio?'<span>'+esc(p.bio)+'</span>':''}${p.tags.map(t=>'<small>#'+esc(t)+'</small>').join('')}</div></div></div>
 <div class="controls">${visitor?btn('backEdit',icon('left',17)+'返回编辑','pill')+btn('poster',icon('poster',17)+'保存名片','pill hot'):btn('viewer',icon('eye',18)+'预览名片','pill')+btn('download',icon('save')+'下载合影','pill hot')}</div></div>
 ${studio(p)}
 <div class="line collectionTitle"><h2>我的装备 <small>${p.items.length}</small></h2><div class="controls">${p.cover!=='plain'?btn('map',icon('pin',16)+'桌搭照','link'):''}${visitor?btn('copyall',icon('copy',16)+'复制清单','link'):btn('browse',icon('plus',18,2)+'添加装备','pill addBtn')}</div></div>
 <div class="grid">${p.items.map((g,i)=>{
  const q=byPic(g.pic)
  return `<div class="gearCard" data-gear="${i}">
  <div class="minihead"><span>${icon(g.cat,17)}${esc(g.cat)}</span>${visitor?'':btn('editGear',icon('edit',16),'link','编辑 '+g.model,i)}</div>
  ${btn('detail','<div class="itemPic">'+gearImg(g)+'</div><b>'+esc(q?.name||g.model)+'</b><small class="ell">'+esc([q?.brand,g.spec].filter(Boolean).join(' · ')||g.cat)+'</small>','openGear',g.model,i)}
  ${visitor?'':btn('adjust',icon('drag',16),'focusGear','调整 '+g.model,i)}</div>`
 }).join('')||'<div class="empty">还没有装备</div>'}</div>
 <div class="pageFooter">${btn('copyall',icon('copy',16)+'复制装备清单','link')}${btn('poster',icon('poster',16)+'生成分享海报','link')}${!visitor?btn('add',icon('camera',16)+'手动添加装备','link'):''}</div>`
 mountStudio()
}
function menu(){
 const mine=store.current==='mine'
 sheet('账户与名片',`<div class="profileMenu">${image(profile().avatar,'','avatar')}<strong>${esc(profile().name)}</strong><small>${mine?'我的名片':'示例名片'}</small></div>`+
 choice('profile','edit','编辑名片','修改头像、昵称与个人介绍')+
 (mine?choice('sample','badge','查看示例名片'):store.mine?choice('mine','user','回到我的名片'):choice('create','user','创建我的名片'))+
 choice('poster','poster','生成分享海报')+choice('copyall','copy','复制装备清单')+
 (!mine?choice('swap','layers',store.green?'切换到罗技 G 示例':'切换到雷蛇示例')+choice('reset','refresh','恢复初始示例'):'')+
 '<p class="muted">名片和上传的照片仅保存在当前浏览器中。更换设备前，建议先下载合影或保存海报。</p>')
}
function render(top=true){
 close()
 atHub=route==='home'||route==='news'
 document.title=pages[route]+' · 外设簿'
 document.body.dataset.page=route
 header()
 $('#page').className='wrap'+(visitor?' viewing':'')
 const view={card,home:homepage,news,library}
 view[route]()
 if(top)window.scrollTo(0,0)
 motion($('#page'),[{opacity:.42,transform:'translateY(7px)'},{opacity:1,transform:'none'}],330)
}
function gotoPage(k,top=true){
 if(route!==k){history.pushState(null,'','#'+k);visitor=false}
 route=k;render(top)
}
function readRoute(){
 const k=location.hash.slice(1)
 route=Object.hasOwn(pages,k)?k:'card';visitor=false;render()
}
window.addEventListener('hashchange',readRoute)
function changed(top=false,msg='已保存'){
 visitor=false
 if(store.current==='demo')store.touched=true
 gotoPage('card',top)
 if(save()&&msg)toast(msg)
}
function switchTo(which){
 store.current=which;visitor=false;basket.clear()
 gotoPage('card');save()
}
const actions={
 ...studioActions,
 stepGear:d=>feature(focusItem+d,d),selectGear:i=>feature(i,Math.sign(i-focusItem)),artinfo:infoArt,
 start:()=>gotoPage('card'),news:()=>gotoPage('news'),story:i=>showStory(feed[i]),sync:()=>syncNews(true),browse:()=>gotoPage('library'),
 profile:()=>profileEditor(),create:()=>profileEditor('create'),mine:()=>switchTo('mine'),sample:()=>switchTo('demo'),
 swap:()=>{const prev=store.demo;store.demo=store.alt||razerDemo();store.alt=prev;store.green=!store.green;switchTo('demo')},
 reset:()=>confirmOp('恢复示例','恢复两套示例的初始资料，你单独创建的名片会保留。','恢复',()=>{store.demo=demo();store.alt=razerDemo();store.green=false;store.touched=false;switchTo('demo')}),
 close,menu,mark,map,detail,viewer:()=>{visitor=true;render()},backEdit:()=>{visitor=false;render()},
 add:()=>gearEditor(-1),edit:()=>gearEditor(active),editGear:i=>gearEditor(i),move:i=>{editAt=i;draft={...profile().items[i]};position(true)},
 copy:()=>copyText(profile().items[active].model),
 copyall:()=>copyText([profile().name+'的装备清单',...profile().items.map(g=>[g.cat,g.model,g.spec].filter(Boolean).join(' · '))].join('\n')),
 clearBasket:()=>{basket.clear();library()},unpick:i=>{basket.delete([...basket.keys()][i]);library()},addSet:()=>addSelection(),
 download:()=>downloadPhoto(),poster:()=>openGraphic(true),expand:()=>openGraphic(false)
}
document.addEventListener('click',e=>{
 if(e.target===$('#layers'))return $('#layers .close').click()
 const b=e.target.closest('button[data-go]')
 if(!b||!b.isConnected)return
 const go=b.dataset.go
 if(Object.hasOwn(actions,go))actions[go](Number(b.dataset.i))
})
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return
 if(!$('#layers').hidden)$('#layers .close').click()
 else if(visitor){visitor=false;render()}
 else if(selection)selectObject(null)
})

function downloadLink(url,name){
 const a=document.createElement('a')
 a.href=url;a.download=name+'.png'
 document.body.append(a);a.click();a.remove()
}
function exportPNG(canvas,name){
 canvas.toBlob(blob=>{
  if(!blob)return toast('下载失败，请重试')
  const url=URL.createObjectURL(blob)
  downloadLink(url,name)
  setTimeout(()=>URL.revokeObjectURL(url),60000)
 },'image/png')
}
async function downloadPhoto(){
 const p=profile()
 if(!rows.length)return toast('请先添加带图片的装备')
 exportPNG(await compositeCanvas(p),p.name+'的装备合影')
}
async function createImage(p){
 const [av,combined]=await Promise.all([loadImg(p.avatar),compositeCanvas(p)])
 const c=contexts(1200,1070+Math.ceil(p.items.length/2)*110)
 function label(txt,x,y,size,color,max=1000,bold=550){
  c.fillStyle=color;c.font=bold+' '+size+'px -apple-system,"PingFang SC","Microsoft YaHei",sans-serif'
  let str=txt
  while(c.measureText(str).width>max&&str.length)str=str.slice(0,-1)
  c.fillText(str+(str===txt?'':'…'),x,y)
 }
 c.fillStyle='#101113';c.fillRect(0,0,1200,c.canvas.height)
 c.save();c.beginPath();c.arc(104,106,53,0,Math.PI*2);c.clip();c.drawImage(av,51,53,106,106);c.restore()
 label(p.name+'的装备名片',188,94,42,'white',760,700)
 label(p.bio||p.tags.map(t=>'#'+t).join('  '),189,145,26,'#a8aab2',780)
 label('外设簿',1030,92,36,'#ff7139',160,800)
 c.save();c.beginPath();c.roundRect(50,197,1100,619,24);c.clip();c.drawImage(combined,50,197,1100,619);c.restore()
 label('我的装备  /  '+p.items.length,52,900,34,'white',400,700)
 p.items.forEach((g,i)=>{
  const x=i%2*566+52,y=Math.floor(i/2)*110+972
  c.fillStyle='#303136';c.fillRect(x,y-40,520,2)
  label(g.model,x,y+8,27,'#f3f4f5',492,650)
  label([g.cat,g.spec].filter(Boolean).join('  ·  '),x,y+47,23,'#abadb6',470,400)
 })
 label(p.tags.map(t=>'#'+t).join('    '),52,c.canvas.height-51,26,'#ff8352')
 return c.canvas
}
async function openGraphic(poster){
 const p=profile()
 if(!p.items.length)return toast('先添加装备，再生成名片')
 sheet(poster?'分享海报':'装备合影','<div id="graphic">正在生成…</div>',footer('saveFile',poster?'保存名片海报':'下载合影','save'))
 const target=$('#graphic'),button=$('[data-go="saveFile"]')
 button.disabled=true
 if(!poster)$('.sheet').classList.add('full')
 try{
  const canvas=await (poster?createImage(p):compositeCanvas(p))
  if(!target.isConnected)return
  const name=p.name+(poster?'的装备名片':'的装备合影')
  const im=new Image();im.alt=name;im.src=canvas.toDataURL()
  target.replaceChildren(im)
  button.disabled=false
  button.onclick=()=>downloadLink(im.src,name)
 }catch{target.textContent='图片生成失败，请检查照片后重试'}
}
readRoute()
