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
const demo=()=>({name:'阿屿',bio:'白天写代码，晚上打瓦。鼠标是桌上唯一的亮色。',tags:['FPS','罗技 G','磁轴键盘'],avatar:'cat0',cover:'scenes0',items:[
 sample('keys35',[36,49],'我会给移动键单独设一套触发参数，写代码时再切回来。'),
 sample('mouse35',[54,71],'平时用低灵敏度，桌上留出大半张鼠标垫来拉枪。'),
 sample('audio35',[79,49],'晚上和朋友开黑用，麦克风不用的时候就拆下来。'),
 sample('mat35',null,'我更喜欢厚一点的布垫，手腕靠上去很舒服。')
]})
const razerDemo=()=>({name:'阿青',bio:'偏爱电竞绿，键盘、耳机和鼠标都得是同一套。',tags:['电竞绿','雷蛇','FPS'],avatar:'cat2',cover:'scenes1',items:[
 sample('rhunt5',[34,60],'用小一点的键盘，右手能多腾出一些空间。'),
 sample('rda0',[65,68],'这只是我日常用的鼠标，平时习惯趴握。'),
 sample('rblack11',[40,32],'周末开黑时用，平时就挂在显示器旁边。'),
 sample('rviper4',null,'换着用的另一只鼠标，带去线下和朋友组队。')
]})
function kitTabs(){
 if(visitor||store.current!=='demo')return ''
 return `<div class="kit"><span>示例</span><div class="switch">${btn('kit','罗技 G',store.green?'':'on','切换到罗技 G 示例',0)}${btn('kit','雷蛇',store.green?'on':'','切换到雷蛇示例',1)}</div></div>`
}
function toggleKit(n){
 if(visitor||store.current!=='demo'||Boolean(n)===!!store.green)return
 const old=store.demo
 store.demo=store.alt||razerDemo()
 store.alt=old;store.green=!!n
 changed(true,'')
}
let atHub=false,screen='',oldX=0
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const ease='cubic-bezier(.22,.79,.23,1)'
function motion(el,frames,ms=325,delay=0){
 if(!el?.animate||still())return
 return el.animate(frames,{duration:ms,easing:ease,delay,fill:'backwards'})
}
function dissolve(el,kind){
 if(!el||still()||!el.animate)return
 const ghost=el.cloneNode(true)
 ghost.removeAttribute('id')
 ghost.removeAttribute('role')
 ghost.inert=true
 ghost.setAttribute('aria-hidden','true')
 ghost.classList.add('leaving',kind)
 for(const item of ghost.querySelectorAll('[id],[data-go],[role]')){
  item.removeAttribute('id');item.removeAttribute('data-go');item.removeAttribute('role')
 }
 $('#phone').appendChild(ghost)
 ghost.scrollTop=el.scrollTop
 const from=el.querySelector('.sheet-body')
 if(from)ghost.querySelector('.sheet-body').scrollTop=from.scrollTop
 let end=kind==='fadePage'?'translateY(-8px)':kind==='fadeSheet'?'translateY(42px)':'translateX(-9px)'
 const a=motion(ghost,[{opacity:1,transform:'translate(0)'},{opacity:0,transform:end}],kind==='replaceSheet'?170:225)
 if(a)a.finished.catch(()=>{}).finally(()=>ghost.remove());else ghost.remove()
}
function beginScreen(next){
 if(next===screen)return false
 oldX=$('.device').getBoundingClientRect().left
 if(screen)dissolve($('#page'),'fadePage')
 screen=next
 return true
}
function entered(move){
 if(!move)return
 const dev=$('.device')
 dev.getAnimations?.().forEach(a=>a.cancel())
 const dx=oldX-dev.getBoundingClientRect().left
 if(Math.abs(dx)>2)motion(dev,[{transform:'translateX('+dx+'px)'},{transform:'translateX(0)'}],465)
 motion($('#page'),[{opacity:.12,transform:'translateY(15px)'},{opacity:1,transform:'none'}],390)
 motion($('.nav'),[{opacity:.45},{opacity:1}],300)
 if(!$('#side').hidden)motion($('#side'),[{opacity:0,transform:'translateX(12px)'},{opacity:1,transform:'none'}],345,100)
 if(atHub)motion($('.briefing'),[{opacity:.1,transform:'translateY(12px)'},{opacity:1,transform:'none'}],390,65)
}
function pile(items){
 const imgs=items.filter(g=>g.pic).slice(0,3)
 if(!imgs.length)return '<span class="bigcube">'+icon('logo',82,1.15)+'</span>'
 return '<span class="pile pile'+imgs.length+'">'+imgs.map((g,i)=>{
  const m=byPic(g.pic)
  return '<span class="slab '+(m?.light?'paper':m?.scene||!m?'fullpic':'')+'">'+image(g.pic,g.model)+'</span>'
 }).join('')+'</span>'
}
function dashboard(top=true){
 const move=beginScreen('hub'),page=$('#page'),y=top?0:page.scrollTop
 close();onHome=false;visitor=false;atHub=true
 document.body.classList.remove('home');document.body.classList.add('portal')
 $('#reset').hidden=true;$('#side').hidden=true
 const p=profile(),n=p.items.length,ncat=new Set(p.items.map(g=>g.cat)).size
 const demoMode=store.current==='demo'
 const hour=new Date().getHours()
 const hello=hour<5?'夜深了':hour<11?'早上好':hour<14?'中午好':hour<18?'下午好':'晚上好'
 nav()
 page.innerHTML=`<div class="dashboard">
 <section class="greeting">
 <div><h1>${hello}，<bdi>${esc(p.name)}</bdi></h1>
 <p>${demoMode?'欢迎体验外设簿，这里是示例名片。':n?'欢迎回来，看看今天的外设新品。':'欢迎来到外设簿，收下第一件装备吧。'}</p></div>
 ${btn('profile',image(p.avatar,p.name+'的头像'),'avatarEdit','编辑名片资料')}
 </section>
 <section class="vault">
 ${btn('cardview',`<span class="tally"><span>已收集外设</span><span class="total"><strong>${n}</strong>件</span><small>${n?'涵盖 '+ncat+' 个品类':'从外设库挑选或手动添加'}</small></span>${pile(p.items)}`,'vaultBody','查看名片，共 '+n+' 件外设')}
 <div class="vaultBtns">${btn('cardview',icon('badge',18)+(demoMode?'查看示例名片':'查看我的名片'),'viewBtn')}${btn('browse',icon('grid',17)+'逛外设库','browseBtn')}</div>
 </section>
 <section class="briefing">
 <div class="split newsHeader"><h2>外设新品</h2>${btn('sync',icon('refresh',16)+'<span>刷新</span>','syncBtn','刷新品牌动态')}</div>
 <div id="stories"></div>
 <div id="newsNote"></div>
 </section></div>`
 drawNews()
 page.scrollTop=y
 $('#top').classList.toggle('scrolled',page.scrollTop>55)
 entered(move)
 syncNews(false)
}
function drawNews(){
 if(!$('#stories'))return
 const rows=feed.map((s,i)=>{
  const d=s.date.slice(5).replace('-','/')
  const q=byPic(s.photo)
  const visual=s.photo?image(s.photo,s.title):icon(s.cat,42,1.3)
  const meta=`<small>${esc(s.source)}<i></i>${d}${s.time?' · '+s.time:''}</small>`
  if(!i&&s.photo)return btn('story',`${visual}<span class="leadShade"></span><span class="leadTop">${meta}${icon('forward',17)}</span>
    <span class="leadText"><strong>${esc(s.title)}</strong><span>${esc(s.sub)}</span></span>`,'lead '+(s.file==='as680'?'splitKb':''),s.title,i)
  return btn('story',`<span class="newsThumb ${q?.light?'paper':q?.scene||s.photo?.endsWith('-news')?'fullpic':''}">${visual}</span><span class="newsCopy"><strong>${esc(s.title)}</strong>${meta}</span>`,'newsRow',s.title,i)
 }).join('')
 $('#stories').innerHTML=rows
 displayStatus()
}
function external(url,label){
 return '<a class="source" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(label)+icon('forward',14)+'</a>'
}
function showStory(s){
 const q=s.file?catalog.gears.find(m=>m.file===s.file):null
 const art=s.photo?'<div class="articlePhoto '+(q?.light?'paper':q?.scene||s.photo?.endsWith('-news')?'fullpic':'')+'">'+image(s.photo,s.title)+'</div>':''
 const related=s.file==='rfk_3'?btn('otherGear','查看联名鼠标垫 '+icon('arrow',14),'otherGear'):''
 const foot=q?footer('readProduct','查看这款外设','grid'):'<a href="'+esc(s.url)+'" target="_blank" rel="noreferrer noopener" class="big pill hot">查看来源原文'+icon('forward',18)+'</a>'
 sheet('新品快讯',`<article>${art}<div class="briefTags"><span>${esc(s.tag)}</span>${esc(s.source)} · ${esc(s.date.replaceAll('-','.'))}${s.time?' '+s.time:''}</div><h2>${esc(s.title)}</h2><p>${esc(s.body)}</p>${q?external(s.url,'阅读原文'):''}${related}${s.photo==='x5-news'||q?.credit?'<div class="credit">图片来自 IT之家报道</div>':s.photo==='kzzi-news'?'<div class="credit">'+external(catalog.leadImage,'珂芝官网原图')+'</div>':''}</article>`,foot)
 if(q)$('[data-go="readProduct"]').onclick=()=>product(q,()=>showStory(s),false)
 if(related)$('[data-go="otherGear"]').onclick=()=>product(byPic('products-rfp_12'),()=>showStory(s),false)
}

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
function library(fromForm=false,state={cat:'全部',brand:'',query:'',y:0,x:0}){
 const g=fromForm?draft:null
 sheet('外设库',`<div id="library">
 <div class="finder">
 <div class="searchbar">${icon('search',18)}<input id="searchKit" placeholder="搜品牌、型号或别名，如 GPW 3" aria-label="搜索外设" maxlength="64" value="${esc(state.query)}" type="search" autocomplete="off"><button type="button" id="clearKit" aria-label="清除搜索">${icon('close',16)}</button></div>
 <div class="pickFilters"><div class="catList">${['全部',...kinds].map((c,i)=>btn('filter',c,c===state.cat?'chosenCat':'','',i)).join('')}</div></div>
 <div class="split statistics"><span id="found"></span><div class="brandSelect"><select id="chooseBrand" aria-label="筛选品牌">${['',...brands].map(b=>'<option value="'+esc(b)+'" '+(b===state.brand?'selected':'')+'>'+esc(b||'全部品牌')+'</option>').join('')}</select>${icon('down',14)}</div></div></div><div id="results"></div></div>`,fromForm?'':footer('manualGear','手动添加装备','plus','dark'))
 const body=$('#layers .sheet-body'),input=$('#searchKit'),catsBox=$('.catList')
 if(fromForm){addBack(()=>gearEditor(editAt,true),'返回装备编辑');$('#layers .close').onclick=()=>gearEditor(editAt,true)}
 function renderLibrary(back=false){
  const terms=state.query.toLowerCase().trim().replace(/gpw\s+(?=\d)/g,'gpw').split(/\s+/).map(t=>t.replace(/[.-]/g,'')).filter(Boolean)
  const list=catalog.gears.filter((m,i)=>(!state.brand||m.brand===state.brand)&&(state.cat==='全部'||state.cat===m.cat)&&terms.every(t=>indexText[i].includes(t)))
  const unique=[...new Set(list.map(m=>m.model))]
  $('#found').textContent=unique.length+' 款 · '+list.length+' 张产品图'
  $('#clearKit').hidden=!state.query
  $('#results').innerHTML=unique.length?unique.map(key=>{
    const items=list.filter(m=>m.model===key),m=items.find(v=>v.pic===g?.pic)||items[0]
    const variants=sameModel(m).length
    return btn('chooseKit',`<span class="kitPic ${m.light?'paper':m.scene?'fullpic':''}">${image(m.pic,m.name)}</span><span class="kitLabel"><small>${esc(m.brand)} · ${esc(m.cat)}</small><strong>${esc(m.name)}</strong>${variants>1?'<span>'+variants+' 种款式</span>':'<span>'+esc(m.color)+'</span>'}</span>`,'kitModel',m.model,catalog.gears.indexOf(m))
   }).join(''):`<div class="noKits">${icon('search',34)}<h3>没有找到这款外设</h3><p>换个关键词试试，或手动补充型号和照片。</p>${btn('allKits','重置筛选','pill dark')}${btn('manualGear','手动添加','pill hot')}</div>`
  body.scrollTop=back?state.y:0
  catsBox.scrollLeft=state.x
  if(!back)motion($('#results'),[{opacity:.35,transform:'translateY(4px)'},{opacity:1,transform:'none'}],210)
 }
 renderLibrary(true)
 input.oninput=()=>{state.query=input.value;renderLibrary()}
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)input.blur()}
 $('#clearKit').onclick=()=>{state.query=input.value='';renderLibrary();input.focus()}
 $('#chooseBrand').onchange=e=>{state.brand=e.target.value;renderLibrary()}
 catsBox.onscroll=()=>state.x=catsBox.scrollLeft
 $('#layers .sheet').onclick=e=>{
  const b=e.target.closest('button[data-go]');if(!b)return
  const i=+b.dataset.i
  switch(b.dataset.go){
   case 'filter':
    state.cat=b.textContent
    catsBox.querySelectorAll('button').forEach(k=>k.classList.toggle('chosenCat',k===b))
    state.x=catsBox.scrollLeft;renderLibrary()
    catsBox.scrollTo({left:b.offsetLeft-(catsBox.clientWidth-b.offsetWidth)/2,behavior:still()?'instant':'smooth'})
    break
   case 'chooseKit':
    state.y=body.scrollTop;state.x=catsBox.scrollLeft
    product(catalog.gears[i],()=>library(fromForm,state),fromForm);break
   case 'allKits':library(fromForm);break
   case 'manualGear':if(fromForm)gearEditor(editAt,true);else gearEditor(-1);break
  }
 }
}
function product(current,back,fromForm){
 const versions=sameModel(current)
 sheet('外设详情','<div id="productInfo" class="detail"></div>',footer('useKit',fromForm?'选择这款':store.current==='demo'?'添加到示例名片':'添加到我的名片',fromForm?'check':'plus'))
 addBack(back)
 if(fromForm)$('#layers .close').onclick=()=>gearEditor(editAt,true)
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
  if(!fromForm){editAt=-1;draft={point:null,note:''}}
  if(draft.cat!==cat||draft.model&&draft.model!==model)draft.point=null
  Object.assign(draft,{cat,pic,model,spec})
  gearEditor(editAt,true)
  if(!fromForm)addBack(()=>product(current,back,false),'返回外设详情')
 }
}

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
 const present=new Set(catalog.stories.map(storyKey))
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


const fresh=()=>({name:'',bio:'',tags:[],avatar:'cat1',cover:'plain',items:[]})
let store={demo:demo(),mine:null,current:'demo',list:false},visitor=false,tab='wechat',draft,editAt,editor,active=-1,posterURL='',version=0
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

let onHome=true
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

function welcome(){
 const move=beginScreen('intro')
 atHub=false;document.body.classList.remove('portal')
 close()
 onHome=true;visitor=false;version++;posterURL='';tab='wechat'
 document.body.classList.add('home')
 $('#side').hidden=true
 $('#reset').hidden=true
 $('#page').innerHTML=`<section class="landing">
 ${newArt()}
 <div class="headlineIntro">
 <h1>玩家装备档案<span></span></h1>
 <p>记录桌搭和手感，把整套配置分享给队友。</p></div>
 <div class="openingActions">
 ${btn('start','<span>'+(store.mine?'打开我的名片':'制作我的名片')+'</span>'+icon('forward',22,2),'launchButton primary')}
 ${btn('sample','查看示例名片'+icon('arrow',15),'exampleLink')}
 </div>
 </section>`
 $('#page').scrollTop=0
 $('#top').classList.remove('scrolled')
 nav();activateArt();entered(move)
}
function startCard(){
 if(!store.mine)return profileEditor('create')
 openCard('mine')
}
function openCard(which){
 store.current=which
 close();visitor=false;posterURL='';version++;tab='wechat'
 dashboard(true)
}
function infoArt(i){
 const q=byPic('products-'+showcase[i])
 sheet('装备档案',`<div class="detail"><div class="detail-photo">${gearImg(q)}</div>
 <div class="eyebrow">${icon(q.cat,17)}${q.cat}</div><h2>${q.model}</h2>
 <p class="extra">${q.spec}</p>${productIntro(q)}${sourceLink(q)}</div>`,footer('start',store.mine?'打开我的名片':'制作我的名片','forward'))
}
function about(){
 sheet('关于外设簿',`<div class="how">
 <p>用一张名片，告诉朋友你在用什么外设。</p>
 <div>${icon('camera',22)}<section><h3>换上你的桌搭照</h3><p>上传照片，或直接使用深色封面。</p></section></div>
 <div>${icon('键盘',22)}<section><h3>记下型号和手感</h3><p>从外设库选图，或自己添加装备和使用感受。</p></section></div>
 <div>${icon('share',22)}<section><h3>分享给朋友</h3><p>保存名片海报或复制装备清单。</p></section></div>
 <p class="note">原型数据保存在当前浏览器，微信转发仅供预览。</p>
 </div>`,footer('start',store.mine?'打开我的名片':'制作我的名片','forward'))
}


let timer
function toast(t){clearTimeout(timer);$('#toast').textContent=t;$('#toast').classList.add('show');timer=setTimeout(()=>$('#toast').classList.remove('show'),2100)}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(store));return true}catch{toast('浏览器空间不足，修改仅在本次打开时有效');return false}}
$('#logo').innerHTML=icon('logo',24,2.1)
$('#reset').innerHTML=icon('refresh',15)+'恢复示例'
const footer=(go,txt,ic='',cl='hot')=>btn(go,(ic?icon(ic):'')+txt,'big pill '+cl)
const choice=(go,ic,title,sub='')=>btn(go,icon(ic,20)+'<span>'+title+(sub?'<small>'+sub+'</small>':'')+'</span>'+icon('arrow',16),'choose')
const sheet=(title,body,foot='',back='close')=>{
 $('#toast').classList.remove('show');clearTimeout(timer)
 const layer=$('#layers'),swap=!layer.hidden
 if(swap)dissolve(layer,'replaceSheet')
 layer.innerHTML=`<section role="dialog" aria-modal="true" aria-label="${esc(title)}" class="sheet"><div class="sheet-h"><h2>${esc(title)}</h2>${btn(back,icon('close',18),'close','关闭')}</div><div class="sheet-body">${body}</div>${foot?'<div class="sheet-foot">'+foot+'</div>':''}</section>`
 layer.hidden=false;$('#page').inert=true;$('#top').inert=true
 if(!swap)motion(layer,[{opacity:0},{opacity:1}],260)
 motion($('#layers .sheet'),swap?[{opacity:.36,transform:'translateY(14px)'},{opacity:1,transform:'none'}]:[{opacity:.4,transform:'translateY(63px)'},{opacity:1,transform:'none'}],swap?310:395)
}
function close(){ if(!$('#layers').hidden)dissolve($('#layers'),'fadeSheet');$('#layers').hidden=true;$('#layers').innerHTML='';$('#page').inert=false;$('#top').inert=false }
const status=`<div class="status"><span>9:41</span><svg viewBox="0 0 75 14" width="74" height="14" fill="currentColor"><rect x="1" y="8" width="3" height="5" rx=".8"/><rect x="5.7" y="6" width="3" height="7" rx=".8"/><rect x="10.4" y="4" width="3" height="9" rx=".8"/><rect x="15.1" y="1.5" width="3" height="11.5" rx=".8"/><path d="M24 5q8-8 16 0l-1.8 2q-6-6-12.4 0Zm3 3q5-5 10 0l-1.8 2q-3.2-3-6.4 0ZM30 11q2-2 4 0l-2 2.5Z"/><rect x="46.5" y="1.5" width="24" height="11" rx="3" fill="none" stroke="currentColor" opacity=".65"/><rect x="48.5" y="3.3" width="20" height="7.4" rx="1.6"/><path d="M72 5q3 2 0 4Z"/></svg></div>`
function nav(){
 const head=atHub?btn('home',icon('left',17,2.1)+'<span class="homeLogo">'+icon('logo',21,2.1)+'</span>外设簿','navbrand','返回介绍页'):btn('hub',icon('left',16,2.2)+'个人首页','back')
 $('#top').innerHTML=status+`<div class="nav">${visitor?btn('return',icon('left',15)+'返回我的视角','back'):onHome?'<div class="navbrand"><span class="homeLogo">'+icon('logo',21,2.1)+'</span>外设簿</div>':head}<div class="capsule">${btn('menu','<svg width="21" height="10" fill="currentColor"><circle cx="3" cy="5" r="1.7"/><circle cx="10.5" cy="5" r="2.3"/><circle cx="18" cy="5" r="1.7"/></svg>','','更多操作')}<span></span>${btn(atHub?'cardview':onHome?'sample':visitor?'return':'viewer','<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="9" r="7.5"/><circle cx="9" cy="9" r="3" fill="currentColor" stroke="none"/></svg>','',atHub?'查看名片':onHome?'查看示例名片':visitor?'返回我的视角':'好友视角')}</div></div>`
}
$('#page').addEventListener('scroll',()=>$('#top').classList.toggle('scrolled',$('#page').scrollTop>55))
const dot=(g,i,extra='')=>g.point?`<button type="button" class="dot ${extra}" style="left:${g.point[0]}%;top:${g.point[1]}%" aria-label="${esc(g.cat+' '+g.model)}" data-go="detail" data-i="${i}"><span>${esc(g.cat)}</span></button>`:''
const gearImg=g=>g.pic?image(g.pic,g.model,'photo '+(g.pic.startsWith('products')?'asset '+(g.cat==='键盘'?'kb':'')+(byPic(g.pic)?.light?' bright':byPic(g.pic)?.scene?' scenePic':''):'')):`<span class="fallback">${icon(g.cat,40,1.25)}</span>`
const gearBtn=(g,i)=>btn('detail',`<div class="item-photo">${gearImg(g)}</div><div class="cat ${g.pic&&!g.pic.startsWith('products')?'onpic':''}">${esc(byPic(g.pic)?.brand?byPic(g.pic).brand+' · '+g.cat:g.cat)}</div><div class="itxt"><h3 class="ell">${esc(!store.list&&byPic(g.pic)?.model===g.model?byPic(g.pic).name:g.model)}</h3><p class="ell">${esc(g.spec||g.cat)}</p></div>${icon('arrow',17)}`,'item '+(g.pic&&!g.pic.startsWith('products')?'custom':''),g.cat+' '+g.model,i)
function render(start=false){
 const move=beginScreen(visitor?'visitor':'card')
 atHub=false;document.body.classList.remove('portal')
 onHome=false
 document.body.classList.remove('home')
 $('#reset').hidden=false;$('#side').hidden=false
 const p=profile(),page=$('#page'),y=start?0:page.scrollTop
 nav()
 const gear=p.items.map(gearBtn).join('')
 const tags=p.tags.map(t=>`<span class="tag"><b>#</b>${esc(t)}</span>`).join('')
 const actions=visitor?btn('collect',icon('collect')+(p.star?'已收藏':'收藏'),p.star?'pill tint':'pill outline'):btn('profile',icon('edit',15)+'编辑名片','pill outline')
 page.innerHTML=`<div class="cover">${image(p.cover,'桌搭封面')}${btn('map','','cover-open','查看桌面标记')}${p.items.map((g,i)=>dot(g,i)).join('')}</div>
 <div class="profile">
 <div class="hero-row">${image(p.avatar,p.name+'的头像','avatar')}<div class="actions">${actions}${btn('share',icon('share',16,2)+'分享','pill hot')}</div></div>
 <div class="headline"><h1>${esc(p.name)}</h1>${kitTabs()}</div>
 ${p.bio?'<p class="bio">'+esc(p.bio)+'</p>':''}${tags?'<div class="tags">'+tags+'</div>':''}</div>
 <div class="gear"><div class="section split"><h2>在用装备<span class="count">${p.items.length}</span></h2>
 <div class="flex">${visitor?'':btn('add',icon('plus',16,2.1)+'添加装备','add')+'<span class="sep"></span>'}${btn('list',icon(store.list?'grid':'list',18),'mode',store.list?'切换图卡':'切换清单')}</div></div>
 ${gear?'<div class="'+(store.list?'list':'grid')+'">'+gear+'</div>':visitor?'<p class="note emptyhint">还没有展示装备</p>':btn('add',icon('plus',23)+'添加第一件装备','blank')}
 <div class="note end">${visitor?btn('return','返回我的视角 '+icon('forward',14)):store.current==='demo'?btn('switch',store.mine?'打开我的名片 '+icon('forward',14):'用自己的资料制作名片 '+icon('forward',14)):btn('viewer',icon('eye',15)+'查看好友视角')}</div></div>`
 page.scrollTop=y
 $('#top').classList.toggle('scrolled',page.scrollTop>55)
 side();entered(move)
}
function wechat(){
 const p=profile()
 return btn('viewer',`<div class="wx-head flex"><span class="wx-logo">${icon('logo',16,2)}</span>外设簿</div><div class="wx-title">${esc(p.name)}的装备名片</div><div class="wx-photo">${image(p.cover,'封面')}<div class="wx-flag flex">${icon('grid',12)} ${p.items.length} 件装备</div></div><div class="wx-foot flex">${icon('mini',14,2.3)}微信小程序</div>`,'wechat','以好友身份打开')
}
function side(){
 let wx=tab==='wechat'
 $('#side').innerHTML=`<div class="split sidehead"><h2>分享预览</h2><div class="switch">${btn('card','微信卡片',wx?'on':'')}${btn('poster','海报',wx?'':'on')}</div></div>${wx?wechat():btn('preview','<span id="mini-img">正在生成…</span>','poster','放大海报')}${wx?btn(visitor?'return':'viewer',visitor?'返回我的视角 '+icon('left',16):'以好友身份打开 '+icon('forward',17),'side-btn dark'):btn('download',icon('save',17)+'保存名片海报','side-btn dark')}<p class="note">${wx?'仅在本机预览，不会发送微信消息':'保存为图片后，可以自行分享'}</p>`
 if(!wx) paintPoster()
}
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
function menu(){
 if(onHome)return about()
 const change=store.current==='demo'?(store.mine?'打开我的名片':'制作我的名片'):'查看示例名片'
 sheet('外设簿',(atHub?'':choice('hub','badge','个人首页'))+choice('home','logo','返回介绍页')+choice(visitor?'return':'viewer','eye',visitor?'返回我的视角':'预览好友视角')+choice('share','share','分享名片')+(visitor?'':choice('switch','user',change)+choice('mark','pin','管理桌面标记')+choice('reset','refresh','恢复示例'))+'<p class="callout">这是本机交互原型，资料保存在当前浏览器。产品图来自品牌官网和 IT之家报道，可在详情页查看出处。新品消息支持联网检查雷蛇和 Pulsar，其他品牌为精选报道。</p>')
}
function share(){
 sheet('分享名片',`<div class="sharecard">${wechat()}</div><p class="note">点击卡片体验好友视角，不会发送消息</p>${choice('preview','poster','生成名片海报','保存桌搭和完整装备清单')}${choice('copyall','copy','复制装备清单')}`)
}
function view(flag){visitor=flag;close();render(true);toast(flag?'正在预览好友视角':'已返回我的视角')}
function changed(top=false,msg='已保存'){close();posterURL='';version++;if(save()&&msg)toast(msg);if(atHub)dashboard(top);else render(top)}
function switchCard(){
 if(store.current==='demo'&&!store.mine)return profileEditor('create')
 store.current=store.current==='demo'?'mine':'demo'
 visitor=false;atHub=true;changed(true,store.current==='mine'?'已打开我的名片':'已打开示例名片')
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
   const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height)
   ctx.drawImage(im,(im.width-w)/2,(im.height-h)/2,w,h,0,0,c.width,c.height)
   cb(c.toDataURL('image/jpeg',.86))
  }catch{toast('图片读取失败，请试试 JPG 或 PNG')}
  finally{URL.revokeObjectURL(u)}
 }
 file.click()
}
const field=(name,label,val,limit,hint='',multi=false)=>`<label for="${name}">${label}</label>${multi?`<textarea class="field" id="${name}" placeholder="${hint}" maxlength="${limit}">${esc(val)}</textarea>`:`<input class="field" id="${name}" value="${esc(val)}" placeholder="${hint}" maxlength="${limit}">`}`
function profileEditor(mode='edit'){
 const p=mode==='create'?fresh():profile()
 editor={...p}
 sheet(mode==='create'?'制作我的名片':'编辑名片',`<div id="covers"></div><div class="label">头像</div><div id="avas" class="avatars flex"></div>
 ${field('nick','昵称',p.name,14,'你的名字')}${field('bio','一句话介绍',p.bio,52,'你平时喜欢玩什么？')}${field('tags','个人标签 <span class="muted">用逗号分开，最多 3 个</span>',p.tags.join('，'),36,'例如 FPS，罗技 G，磁轴键盘')}
 <p id="warn" class="callout" hidden>换封面后，原照片上的圆点会移除。装备清单会保留。</p>`,footer('saveprofile',mode==='create'?'创建名片':'保存名片'))
 function pics(){
  $('#covers').innerHTML=btn('coverpic',image(editor.cover)+'<span>'+icon('camera',15)+' 上传桌搭照</span>','cover-mini')+sourceLink(coverInfo(editor.cover))+((mode==='create'||store.current==='mine')?'<div class="split own-cover-note"><span class="muted">封面可选，建议使用横向照片</span>'+(editor.cover==='plain'?'':btn('plain','恢复默认封面'))+'</div>':'<div class="covers">'+btn('plain',image('plain'),'cover-btn '+(editor.cover==='plain'?'chosen':''),'使用默认深色封面')+[0,1,2,3].map(i=>btn('scene',image('scenes'+i),'cover-btn '+(editor.cover==='scenes'+i?'chosen':''),catalog.covers[i].name,i)).join('')+'</div>')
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
  if(mode==='create'){store.current='mine';atHub=true;visitor=false;tab='wechat'}
  store[store.current]=next
  changed(true,mode==='create'?'名片已创建，来添加装备吧':'名片已更新')
 }
}
function gearEditor(i,again=false){
 const p=profile()
 if(!again){editAt=i;draft=i<0?{cat:'键盘',model:'',spec:'',note:'',pic:'',point:null}:{...p.items[i]}}
 const g=draft
 sheet(i<0?'添加装备':'编辑装备',`<div class="flex"><button class="upload" data-go="gearpic" aria-label="上传装备照片"></button><div class="upload-text"><div class="brandchoose">${btn('library',icon('grid',17)+'从外设库选择','pill dark')}</div><div class="muted">${brands.length} 个品牌 · ${models.length} 款外设</div><div id="picfrom"></div></div></div>
 <div class="label">品类</div><div class="options">${cats.map((t,j)=>btn('category',t,'option',t,j)).join('')}</div>
 ${field('model','品牌和型号<span class="manual"></span>',g.model,36,'例如 雷蛇 Viper V4 Pro')}
 ${field('spec','颜色或配置 <span class="muted">选填</span>',g.spec,45,'例如 白色 · 800 DPI')}
 ${field('review','使用感受 <span class="muted">选填</span>',g.note,160,'好用在哪？有什么不满意的地方？',true)}
 ${choice('locate','pin',g.point?'调整照片上的位置':'在桌搭照上标记位置',g.point?'已标记':'选填，朋友点击圆点就能查看型号')}
 ${i>=0?btn('remove',icon('trash',17)+'移除这件装备','choose danger'):''}`,footer('savegear',i<0?'添加到名片':'保存修改'))
 const sync=()=>{g.model=$('#model').value.trim();g.spec=$('#spec').value.trim();g.note=$('#review').value.trim()}
 function refresh(){
  $('#model').readOnly=!!byPic(g.pic)
  $('#model').onclick=()=>{if(byPic(g.pic)){sync();chooseOfficial()}}
  $('.manual').innerHTML=byPic(g.pic)?btn('manual','改为手动填写','manual-btn'):''
  $('.upload').innerHTML=gearImg(g)+'<span>'+icon('camera',15)+'</span>'
  document.querySelectorAll('.option').forEach(o=>o.classList.toggle('selected',cats[o.dataset.i]===g.cat))
  $('#picfrom').innerHTML=sourceLink(byPic(g.pic))||'<span class="muted">也可以点左图上传照片</span>'
 }
 refresh()
 $('.sheet-body').onclick=e=>{
  const b=e.target.closest('button');if(!b)return
  const {go,i:n}=b.dataset
  if(go==='gearpic')return upload(pic=>{g.pic=pic;refresh()},650)
  if(go==='library'){sync();return chooseOfficial()}
  if(go==='manual'){e.preventDefault();sync();g.pic='';refresh();$('#model').focus();$('#model').select();return}
  if(go==='category'){
   const m=byPic(g.pic)
   g.cat=cats[n]
   if(m&&m.cat!==g.cat){g.pic='';g.point=null;if($('#model').value===m.model)$('#model').value='';if($('#spec').value===m.spec)$('#spec').value=''}
  }

  if(go==='locate'){sync();return position()}
  if(go==='remove'){sync();return confirmOp('移除装备','确定从名片移除「'+g.model+'」和对应标记吗？','移除',()=>{p.items.splice(i,1);changed(false,'装备已移除')},()=>gearEditor(i,true))}
  refresh()
 }
 $('[data-go="savegear"]').onclick=()=>{
  sync()
  if(!g.model){$('#model').focus();return toast('请填写品牌和型号')}
  if(byPic(g.pic)&&g.model!==byPic(g.pic).model){$('#model').focus();return toast('请重新选择对应型号的图片，或上传自己的照片')}
  if(i<0)p.items.unshift(g);else p.items[i]=g
  changed(false,i<0?'已添加到名片':'装备已更新')
  if(i<0)$('#page').scrollTo({top:atHub?0:Math.min(216,$('#page').scrollHeight-$('#page').clientHeight),behavior:still()?'instant':'smooth'})
 }
}
function confirmOp(t,desc,yes,ok,back=close){
 sheet(t,'<p style="overflow-wrap:anywhere">'+esc(desc)+'</p>',footer('cancelOp','取消','','')+footer('okOp',yes))
 $('[data-go="cancelOp"]').onclick=back;$('[data-go="okOp"]').onclick=ok
}
async function copyText(txt){
 try{await navigator.clipboard.writeText(txt);toast('已复制')}catch{
 const text=document.createElement('textarea');text.value=txt;$('#phone').append(text);text.select()
 let ok=false;try{ok=document.execCommand('copy')}catch{}text.remove()
 if(ok)toast('已复制');else sheet('长按或选中文字复制','<textarea class="field" style="height:165px" readonly>'+esc(txt)+'</textarea>')
 }
}
const actions={
 stepGear:d=>feature(focusItem+d,d),selectGear:i=>feature(i,Math.sign(i-focusItem)),
 hub:()=>dashboard(true),cardview:()=>{close();render(true)},browse:()=>library(false),story:i=>showStory(feed[i]),sync:()=>syncNews(true),
 home:welcome,start:startCard,sample:()=>openCard('demo'),artinfo:infoArt,
 kit:toggleKit,close,menu,share,mark,map,detail,
 list:()=>{store.list=!store.list;save();render();motion($('.gear'),[{opacity:.36,transform:'translateY(5px)'},{opacity:1,transform:'none'}])},
 profile:()=>profileEditor(),viewer:()=>view(true),return:()=>view(false),switch:switchCard,
 add:()=>gearEditor(-1),edit:()=>gearEditor(active),move:i=>{editAt=i;draft={...profile().items[i]};position(true)},
 collect:()=>{let p=profile();p.star=!p.star;changed(false,p.star?'已收藏到本机':'已取消收藏')},
 card:()=>{tab='wechat';side()},poster:()=>{tab='poster';side()},
 copy:()=>copyText(profile().items[active].model),
 copyall:()=>copyText([profile().name+'的装备清单',...profile().items.map(g=>[g.cat,g.model,g.spec].filter(Boolean).join(' · '))].join('\n')),
 reset:()=>confirmOp('恢复示例','恢复罗技 G 和雷蛇两套示例的初始资料。你单独创建的名片会保留。','恢复',()=>{store.demo=demo();store.alt=razerDemo();store.green=false;store.list=false;store.current='demo';visitor=false;tab='wechat';changed(true,'示例已恢复')}),
 preview:()=>{sheet('名片海报','<div class="longpreview" id="full-img">正在生成…</div><p class="note" style="margin-top:10px">也可以长按图片保存</p>',footer('download','保存图片','save'));paintPoster()},
 download:async()=>{const url=posterURL||await paintPoster();if(!url)return;const link=document.createElement('a');link.download=profile().name+'的装备名片.png';link.href=url;document.body.append(link);link.click();link.remove()}
}
document.addEventListener('click',e=>{
 if(e.target===$('#layers')){return $('#layers .close').click()}
 const b=e.target.closest('button[data-go]')
 if(!b||!b.isConnected)return
 const go=b.dataset.go
 if(visitor&&['profile','edit','move','add','mark','switch'].includes(go))return
 if(Object.hasOwn(actions,go))actions[go](+b.dataset.i)
})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#layers').hidden)$('#layers .close').click()})
welcome()
function loadImg(key){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=src(key)})}

async function paintPoster(){
 const v=version
 try{
  const url=posterURL||await createImage(profile())
  if(v!==version)return
  posterURL=url
  for(const id of ['#full-img','#mini-img']) if($(id))$(id).innerHTML=image(url,'装备名片海报')
  return url
 }catch(e){console.error(e);toast('海报生成失败，请检查图片后重试')}
}
async function createImage(p){
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d'),accent='#fa6025',black='#f6f6f6',gray='#b1b1b7'
 const [cover,ava,...items]=await Promise.all([loadImg(p.cover),loadImg(p.avatar),...p.items.map(g=>g.pic?loadImg(g.pic):null)])
 const font=(size,bold=500)=>{c.font=bold+' '+size+'px -apple-system, BlinkMacSystemFont,"PingFang SC", sans-serif'}
 const lines=(text,max)=>{
  const ret=[];let t=''
  for(const ch of Array.from(text)){if(c.measureText(t+ch).width>max&&t){ret.push(t);t=''}t+=ch}
  if(t)ret.push(t)
  return ret
 }
 const label=(s,x,y,size,weight=500,color=black,w=900,align='left')=>{
   font(size,weight);c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(s,x,y,w)
 }
 function rect(x,y,w,h,r,col){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill()}
 function draw(im,x,y,w,h,r=0,contain=false){
  const ratio=(contain?Math.min:Math.max)(w/im.width,h/im.height)
  const W=im.width*ratio,H=im.height*ratio
  c.save();c.beginPath();c.roundRect(x,y,w,h,r);c.clip()
  c.drawImage(im,x+(w-W)*(im===cover?(coverInfo(p.cover)?.pos??.5):.5),y+(h-H)*.56,W,H);c.restore()
 }
 font(30,400)
 const bio=lines(p.bio,796)
 const titleHeight=846+bio.length*46+(p.tags.length?75:0)
 font(32,650)
 const titles=p.items.map(g=>lines(g.model,574))
 const heights=titles.map(t=>154+(t.length-1)*40)
 const bottom=titleHeight+102+heights.reduce((a,b)=>a+b,0)
 const scale=Math.min(1.25,15500/(bottom+128))
 canvas.width=900*scale;canvas.height=(bottom+128)*scale;c.scale(scale,scale)
 rect(0,0,900,bottom+128,0,'#080809')
 draw(cover,0,0,900,665)
 const shade=c.createLinearGradient(0,0,0,156);shade.addColorStop(0,'#2015099e');shade.addColorStop(1,'#20150900')
 rect(0,0,900,165,0,shade)
 c.save();c.translate(48,42);c.scale(2,2);c.lineJoin='round';c.lineWidth=2.2;c.strokeStyle='white';c.stroke(new Path2D(symbols.logo));c.restore()
 label('外设簿',106,69,37,700,'#fff')
 rect(0,626,900,180,54,'#080809')
 rect(44,552,168,168,84,'#080809')
 draw(ava,52,560,152,152,76)
 label('装备名片',848,685,26,600,accent,300,'right')
 label(p.name,52,772,59,700,black,796)
 bio.forEach((t,i)=>label(t,52,842+i*46,30,400,'#cccdd0',796))
 const tagged=p.tags.map(t=>'# '+t).join('     ')
 if(tagged)label(tagged,52,titleHeight-61,26,550,accent,796)
 rect(52,titleHeight,796,2,1,'#353538')
 label('在用装备',52,titleHeight+62,35,650)
 label(p.items.length+' 件',848,titleHeight+62,27,520,gray,175,'right')
 let y=titleHeight+102
 p.items.forEach((g,i)=>{
  const h=heights[i],m=y+h/2
  rect(52,m-65,155,130,20,'#383838')
  if(items[i]){
   if(g.pic.startsWith('products')){
    c.save();draw(items[i],59,m-53,141,106,6,true);c.restore()
   }else draw(items[i],52,m-65,155,130,20)
  }else label(g.cat,129,m,25,540,gray,134,'center')
  titles[i].forEach((t,j)=>label(t,236,y+54+j*40,32,650,black,598))
  label([g.cat,g.spec].filter(Boolean).join('   ·   '),236,y+h-47,24,400,gray,608)
  y+=h
 })
 rect(52,bottom+28,796,2,1,'#353538')
 rect(52,bottom+72,16,16,6,accent)
 label('外设簿',82,bottom+81,25,600,gray)
 label('GEAR  /  '+String(items.length).padStart(2,'0'),848,bottom+81,23,600,gray,240,'right')
 return canvas.toDataURL('image/png')
}
