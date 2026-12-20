(function(){
var D=window.ECU=window.ECU||{},MQ=window.matchMedia('(max-width:767px)'),box=document.getElementById('mwrap'),tpl=document.getElementById('mtpl');
if(!box||!tpl)return;
var pid=document.body.getAttribute('data-pid')||'index',root=null,Z=1,built=false;
function qa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}

function wirePg(root){qa('[data-n="페이지 번호"]',root).forEach(function(pg){if(pg._pg)return;pg._pg=1;var nums=qa('[data-n^="번호/"]',pg),G=nums.length,mv={f:pg.querySelector('[data-n="이동/처음"]'),p:pg.querySelector('[data-n="이동/이전"]'),n:pg.querySelector('[data-n="이동/다음"]'),l:pg.querySelector('[data-n="이동/끝"]')};if(G<2)return;
 var on=nums[0].className,off=nums[1].className,ont=nums[0].firstElementChild?nums[0].firstElementChild.className:'',offt=nums[1].firstElementChild?nums[1].firstElementChild.className:'',cur=1,MAX=30;
 function draw(){var base=Math.floor((cur-1)/G)*G;nums.forEach(function(b,i){var v=base+i+1,t=b.firstElementChild||b;t.textContent=v;var s=v===cur;b.className=s?on:off;if(b.firstElementChild)b.firstElementChild.className=s?ont:offt;b.style.cursor='pointer';b.setAttribute('role','button');b.setAttribute('aria-current',s?'page':'false');b.style.visibility=v>MAX?'hidden':''});
  [['f',cur<=G],['p',cur<=1],['n',cur>=MAX],['l',base+G>=MAX]].forEach(function(x){var e=mv[x[0]];if(!e)return;e.style.cursor='pointer';e.setAttribute('role','button');e.style.opacity=x[1]?.4:1;e.style.pointerEvents=x[1]?'none':'';e.setAttribute('aria-disabled',x[1]?'true':'false')})}
 nums.forEach(function(b){b.addEventListener('click',function(){cur=+(b.firstElementChild||b).textContent;draw()})});
 if(mv.f)mv.f.addEventListener('click',function(){cur=Math.max(1,Math.floor((cur-1)/G)*G-G+1);draw()});
 if(mv.p)mv.p.addEventListener('click',function(){cur=Math.max(1,cur-1);draw()});
 if(mv.n)mv.n.addEventListener('click',function(){cur=Math.min(MAX,cur+1);draw()});
 if(mv.l)mv.l.addEventListener('click',function(){cur=Math.min(MAX,Math.floor((cur-1)/G)*G+G+1);draw()});
 draw()})}
function q(s,r){return (r||document).querySelector(s)}
function hold(){D._h=Date.now()}
function go(f){hold();if(window.__dry){D._log=(D._log||[]).concat([f||'toast']);return}if(f==='back'){history.length>1?history.back():location.href='index.html';return}if(f)location.href=(f==='index'?'index':f)+'.html';else if(D.toast)D.toast()}
var SEC=[['ECU 뉴스','PR-02'],['연구','EDU-04'],['학부·학과','EDU-01'],['ECU 역사','ABT-05'],['온라인 캠퍼스','LRN-01'],['ECU 피플','PR-04'],['행사','ACA-01'],['ECU SNS','PR-08'],['공지','PR-07'],['Focus','PR-02']];
var CHIP=[['예비 신입생','ADM-02'],['재학생','MY-01'],['교직원',null],['동문','LIF-11'],['방문객','ABT-11'],['등교하기','MY-02'],['입학지원센터','ADM-01',1],['대학원','EDU-02'],['ECU 포털','MY-01'],['ENG',null]];
var FTX={'총장 인사말':1,'개인정보처리방침':1,'이용약관':1,'이메일무단수집거부':1,'영상정보처리기기 운영방침':1,'찾아오시는 길':1,'사이트맵':1,'YouTube':1,'Instagram':1,'Blog':1,'Facebook':1};

function fit(){if(!root)return;var vw=document.documentElement.clientWidth;Z=vw/375;root.style.zoom=Z;var hc=q('[data-n="히어로 문구"]',root);if(hc){var hd=q('[data-n="M/헤더"]',root),sh=(window.visualViewport?Math.max(innerHeight,document.documentElement.clientHeight):innerHeight);if(!fit._h||Math.abs(sh-fit._h)>120)fit._h=sh;hc.style.height=Math.max(560,fit._h/Z-(hd?hd.offsetHeight:56))+'px';hc.style.flexShrink='0'}if(menu){menu.style.zoom=Z;menu.style.height=(innerHeight/Z)+'px'}}

// ---------- full menu
var menu=null,dim=null,curCat=0;
function catOf(){var p=pid.split('-')[0],m={ABT:0,ADM:1,APP:1,EDU:2,ACA:3,LRN:4,LIF:5,PR:6,MY:4,MEM:0,COM:0};return m[p]||0}
function buildMenu(){
 if(menu)return;var nav=D.nav||[];
 dim=document.createElement('div');dim.className='mm-dim';document.body.appendChild(dim);
 menu=document.createElement('nav');menu.className='mmenu';menu.setAttribute('aria-label','전체 메뉴');
 var logo=q('[data-n="M/헤더"] [data-n="로고"] img',root)||q('[data-n="로고"] img',root);
 var h='<div class="mm-top"><a class="lg" href="index.html" aria-label="환경사이버대학교 메인"><img src="svg/7v90tg_2004.svg" alt="" style="width:30px;height:30px;object-fit:cover;object-position:left center">환경사이버대학교</a><button class="mm-x" type="button" aria-label="메뉴 닫기"><svg width="24" height="24" viewBox="0 -960 960 960" fill="#101820"><path d="M480-438 270-228q-9 9-21 9t-21-9q-9-9-9-21t9-21l210-210-210-210q-9-9-9-21t9-21q9-9 21-9t21 9l210 210 210-210q9-9 21-9t21 9q9 9 9 21t-9 21L522-480l210 210q9 9 9 21t-9 21q-9 9-21 9t-21-9L480-438Z"/></svg></button></div>';
 h+='<div class="mm-mem"><a class="ln" href="MEM-01.html">로그인<svg width="20" height="20" viewBox="0 -960 960 960" fill="#0B1F3A"><path d="M480-120v-80h280v-560H480v-80h280q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H480Zm-80-160-55-58 102-102H120v-80h327L345-622l55-58 200 200-200 200Z"/></svg></a><a class="gr" href="APP-01.html">입학 지원<svg width="20" height="20" viewBox="0 -960 960 960" fill="#fff"><path d="M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z"/></svg></a></div>';
 h+='<div class="mm-body"><div class="mm-d1">';nav.forEach(function(c,i){h+='<button type="button" data-i="'+i+'">'+c[0]+'</button>'});h+='</div><div class="mm-d2"></div></div>';
 h+='<div class="mm-chips">';CHIP.forEach(function(c){h+='<a href="'+(c[1]?c[1]+'.html':'#')+'"'+(c[2]?' class="hot"':'')+(c[1]?'':' data-toast="1"')+'>'+c[0]+'</a>'});h+='</div>';
 h+='<div class="mm-links">';[['모집요강 보기','ADM-03'],['전형 일정 보기','ADM-04'],['샘플 강의 듣기',''],['등록금 안내','ADM-06'],['연혁 보기','ABT-05'],['홍보 영상 보기','PR-05']].forEach(function(c){h+='<a href="'+(c[1]?c[1]+'.html':'#')+'"'+(c[1]?'':' data-toast="1"')+'>'+c[0]+'<svg width="16" height="16" viewBox="0 -960 960 960" fill="#8B95A1"><path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/></svg></a>'});h+='</div>';
 menu.innerHTML=h;document.body.appendChild(menu);
 var d2=q('.mm-d2',menu);
 function show(i){curCat=i;qa('.mm-d1 button',menu).forEach(function(b,k){b.classList.toggle('on',k===i)});var c=nav[i];if(!c){d2.innerHTML='';return}
  var s='<a class="top" href="'+c[1]+'.html">'+c[0]+' 바로가기<svg width="18" height="18" viewBox="0 -960 960 960" fill="#00A85A"><path d="M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z"/></svg></a>';
  c[2].forEach(function(g){s+='<div><h3>'+g[0]+'</h3>';g[1].forEach(function(it){s+='<a href="'+(it[1]?it[1]+'.html':'#')+'"'+(it[1]===pid?' class="cur"':'')+(it[1]?'':' data-toast="1"')+'>'+it[0]+'</a>'});s+='</div>'});d2.innerHTML=s;d2.scrollTop=0}
 qa('.mm-d1 button',menu).forEach(function(b){b.addEventListener('click',function(){show(+b.getAttribute('data-i'))})});
 menu.addEventListener('click',function(e){var a=e.target.closest('a[data-toast]');if(a){e.preventDefault();if(D.toast)D.toast()}});
 q('.mm-x',menu).addEventListener('click',closeMenu);dim.addEventListener('click',closeMenu);
 show(catOf());fit();
}
function openMenu(){buildMenu();fit();menu.classList.add('on');dim.classList.add('on');document.documentElement.style.overflow='hidden'}
function closeMenu(){if(!menu)return;menu.classList.remove('on');dim.classList.remove('on');document.documentElement.style.overflow=''}

// ---------- location bar dropdowns (lists come from the PC location bar)
var drop=null;
function closeDrop(){if(drop){drop.remove();drop=null}}
function wireBar(){var bar=q('[data-n="M/위치 바"]',root);if(!bar)return;var lcs=qa('.lnb .lc');
 var cells=[q('[data-n="메뉴/1뎁스"]',bar),q('[data-n="메뉴/2뎁스"]',bar),q('[data-n="메뉴/3뎁스"]',bar)];
 var path=q('[data-n="경로"]',bar);if(path){path.classList.add('mpath');var fadeP=function(){path.classList.toggle('mfl',path.scrollLeft>2);path.classList.toggle('mfr',path.scrollLeft<path.scrollWidth-path.clientWidth-2)};var toEnd=function(){path.scrollLeft=path.scrollWidth;fadeP()};path.addEventListener('scroll',fadeP,{passive:true});toEnd();setTimeout(toEnd,300);addEventListener('load',toEnd)}
 cells.forEach(function(c,k){if(!c)return;var src=k===0?null:lcs[lcs.length-3+k];c.addEventListener('click',function(){hold();var was=drop&&drop._k===k;closeDrop();if(was)return;
  var ul=document.createElement('ul');ul.className='mdrop';ul._k=k;
  if(k===0){(D.nav||[]).forEach(function(m){var li=document.createElement('li'),a=document.createElement('a');a.href=m[1]+'.html';a.textContent=m[0];li.appendChild(a);ul.appendChild(li)})}
  else{if(!src)return;qa('.ld a',src).forEach(function(a){var li=document.createElement('li');var n=a.cloneNode(true);li.appendChild(n);ul.appendChild(li)})}
  ul.style.top=(bar.offsetTop+bar.offsetHeight)+'px';root.appendChild(ul);drop=ul})});
 var ims=qa(':scope>img',bar),hm=ims[0],sh=ims.length>1?ims[ims.length-1]:null;if(hm)hm.addEventListener('click',function(){go('index')});
 if(sh)sh.addEventListener('click',function(){hold();var u=location.href;if(navigator.share){navigator.share({title:document.title,url:u}).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(u).then(function(){D.toast&&D.toast('주소를 복사했습니다.')})}else if(D.toast)D.toast()});
 document.addEventListener('click',function(e){if(drop&&!e.target.closest('.mdrop')&&!e.target.closest('[data-n="M/위치 바"]'))closeDrop()});
}

// ---------- horizontal scroll lists + indicators
var scrolled=false;function wireScroll(){if(scrolled)return;scrolled=true;
 qa('div',root).forEach(function(el){var cs=getComputedStyle(el);if(cs.display!=='flex'||cs.flexDirection!=='row'||cs.overflow!=='hidden'||cs.flexWrap==='wrap')return;var n=el.getAttribute('data-n')||'';if(!/목차|탭|분류|칩|카드|가로 스크롤|필터/.test(n))return;for(var i=0;i<el.children.length;i++){var k=el.children[i];if(parseFloat(getComputedStyle(k).flexGrow)===0)k.style.flexShrink='0'}});
 qa('div',root).forEach(function(el){var cs=getComputedStyle(el);if(cs.display!=='flex'||cs.flexDirection!=='row'||!el.children.length)return;if(el.scrollWidth<=el.clientWidth+4)return;if(el.closest('[data-n="표"]'))return;if(el.getBoundingClientRect().width>root.getBoundingClientRect().width+1)return;
  el.classList.add('mscroll');var n=el.getAttribute('data-n')||'';if(n==='카드'||/사진|갤러리|그리드/.test(n))el.classList.add('msnap')});
 qa('[data-n="M/스크롤 인디케이터"]',root).forEach(function(ind){var sc=ind.previousElementSibling;if(!sc||!sc.classList.contains('mscroll'))return;var th=ind.firstElementChild;if(!th)return;
  function up(){var r=sc.clientWidth/sc.scrollWidth;th.style.width=(r*100)+'%';var max=sc.scrollWidth-sc.clientWidth,p=max>0?sc.scrollLeft/max:0;th.style.transform='translateX('+((1-r)/r*p*100)+'%)'}
  sc.addEventListener('scroll',up,{passive:true});up()});
}

// ---------- tabs, choices, checks, questions (same rules as the PC page)
function isAct(t){var c=getComputedStyle(t),bg=c.backgroundColor;if(c.borderTopColor==='rgb(0, 168, 90)'&&parseFloat(c.borderTopWidth)>0)return true;if(bg!=='rgba(0, 0, 0, 0)'&&bg!=='rgb(255, 255, 255)')return true;if(c.borderBottomColor==='rgb(16, 24, 32)'&&parseFloat(c.borderBottomWidth)>0)return true;return false}
function groups(sel){var m=[],ps=[];qa(sel,root).forEach(function(t){var p=t.parentElement,i=ps.indexOf(p);if(i<0){ps.push(p);m.push([]);i=ps.length-1}m[i].push(t)});return m}
function wire(items){if(items.length<2)return;var cnt={};items.forEach(function(t){cnt[t.className]=(cnt[t.className]||0)+1});var act=items.filter(function(t){return cnt[t.className]===1});act=act.length===1?act[0]:items.filter(isAct)[0];if(!act)return;var norm=items.filter(function(t){return t!==act})[0];
 var inner=function(t){return t.firstElementChild};var A=[act.className,inner(act)?inner(act).className:''],N=[norm.className,inner(norm)?inner(norm).className:''];
 var TB=(D.tabs||{})[pid];
 items.forEach(function(t){t.addEventListener('click',function(){hold();var x=t.textContent.trim(),GO={'아이디 찾기':'MEM-02','비밀번호 재설정':'MEM-03'};
  if(GO[x]&&GO[x]!==pid)return go(GO[x]);
  if(TB){for(var i=0;i<TB.length;i++)if(TB[i][0]===x){if(TB[i][1]===pid)return;return go(TB[i][1])}}
  items.forEach(function(o){o.className=N[0];if(inner(o))inner(o).className=N[1]});t.className=A[0];if(inner(t))inner(t).className=A[1]})})}
function wireStates(){
 groups('[data-n^="탭/"]').filter(function(g){return !(pid==='index'&&g[0].closest('[data-n="섹션 제목"]'))}).forEach(wire);groups('[data-n^="선택/"]').forEach(wire);
 qa('[data-n^="체크/"],[data-n="체크박스"]',root).forEach(function(c){c.addEventListener('click',function(){hold();c.classList.toggle('unchk')})});
 qa('[data-n="질문"]',root).forEach(function(qq){var a=qq.nextElementSibling,has=a&&a.getAttribute('data-n')==='답변';if(!has)qq.classList.add('shut');qq.addEventListener('click',function(){hold();if(has){a.classList.toggle('hide');qq.classList.toggle('shut')}else if(D.toast)D.toast('답변을 준비하고 있습니다.')})});
}

// ---------- links
function wireLinks(){
 qa('[data-n="M/헤더"]',root).forEach(function(h){var t=qa(':scope>img',h).pop();if(!t)return;t.style.cursor='pointer';t.setAttribute('role','button');t.setAttribute('aria-label','검색 · 전체 메뉴');t.addEventListener('click',function(e){var r=t.getBoundingClientRect();if(e.clientX-r.left<r.width/2)go('COM-01');else{hold();openMenu()}})});
 qa('[data-n="M/헤더"] [data-n="로고"],[data-n^="테마="] [data-n="로고"]',root).forEach(function(b){b.addEventListener('click',function(){go('index')})});
 qa('[data-n="검색"]',root).forEach(function(b){b.addEventListener('click',function(){go('COM-01')})});
 var ft=q('[data-n="M/푸터"]',root);if(ft)qa('div',ft).forEach(function(d){if(d.children.length)return;var x=d.textContent.trim();if(x in FTX)d.classList.add('ftl')});
 qa('[data-n="게시판 목록"]>[data-n="행"]',root).forEach(function(r){r.classList.add('brow')});
 qa('[data-n="버튼/add"]',root).forEach(function(b){b.addEventListener('click',function(){hold();var hd=b.closest('[data-n="섹션 제목"]')||b.parentElement,tx=hd?hd.textContent.trim():'';for(var i=0;i<SEC.length;i++)if(tx.indexOf(SEC[i][0])===0)return go(SEC[i][1]);go(null)})});
 var fl=q('[data-n="M/플로팅 버튼"]',root),top=fl?fl.firstElementChild:null;if(fl&&top&&top.tagName!=='IMG'){top=document.createElement('img');fl.insertBefore(top,fl.firstElementChild)}if(top&&top.tagName==='IMG'){var tb=document.createElement('button');tb.type='button';tb.className='mtop';tb.setAttribute('aria-label','맨 위로');tb.innerHTML='<svg width="24" height="24" viewBox="0 -960 960 960" fill="#101820"><path d="M450-674 264-488q-9 9-21 9t-21-9q-9-9-9-21t9-21l237-237q5-5 10-7t11-2q6 0 11 2t10 7l237 237q9 9 9 21t-9 21q-9 9-21 9t-21-9L510-674v434q0 13-8.5 21.5T480-210q-13 0-21.5-8.5T450-240v-434Z"/></svg>';top.replaceWith(tb);top=tb}if(top)top.addEventListener('click',function(){hold();scrollTo({top:0,behavior:'smooth'})});
 var cb=q('[data-n="챗봇"]',root);if(cb)cb.addEventListener('click',function(){go('ADM-08')});
 qa('[data-n^="목차/"]',root).forEach(function(it){it.addEventListener('click',function(){hold();var x=it.textContent.trim();var hs=qa('div',root).filter(function(d){return !d.children.length&&d.textContent.trim()===x&&!d.closest('[data-n="고정 목차"]')});if(hs[0])scrollTo({top:hs[0].getBoundingClientRect().top+scrollY-12,behavior:'smooth'})})});
}


// ---------- mascots stay in the gap above their section; long one-line texts wrap instead of overflowing
function mascots(){var M=[['캐릭터/정장','학부·학과'],['캐릭터/학사모','ECU 역사'],['캐릭터/아이스커피','배너']];
 M.forEach(function(m){var c=qa(':scope>[data-n^="'+m[0]+'"]',root)[0],s=qa(':scope>[data-n="'+m[1]+'"]',root)[0];if(!c||!s)return;var pt=parseFloat(getComputedStyle(s).paddingTop)||0;var d=(s.offsetTop+pt-12-c.offsetHeight)-c.offsetTop;if(Math.abs(d)<1)return;
  var list=[c],e=c.previousElementSibling;while(e&&(e.getAttribute('data-n')||'').indexOf('캐릭터 그림자')===0){list.push(e);e=e.previousElementSibling}
  list.forEach(function(x){x.style.top=(x.offsetTop+d)+'px'})})}
function unclip(){qa('div',root).forEach(function(d){if(d.children.length)return;var cs=getComputedStyle(d);if(cs.whiteSpace!=='nowrap'||cs.textOverflow==='ellipsis')return;if(d.closest('.mscroll'))return;var p=d.parentElement;if(!p)return;var ps=getComputedStyle(p),pr=p.getBoundingClientRect(),r=d.getBoundingClientRect();
 if(r.right>pr.right-parseFloat(ps.paddingRight)+1||d.scrollWidth>d.clientWidth+1){d.style.whiteSpace='normal';d.style.wordBreak='keep-all';d.style.minWidth='0';d.style.flexShrink='1'}})}
function layer(){qa('div',root).forEach(function(p){var ks=p.children,abs=false;for(var i=0;i<ks.length;i++){var cs=getComputedStyle(ks[i]);if(cs.position==='absolute'){abs=true;continue}if(abs&&cs.position==='static')ks[i].style.position='relative'}})}
function settle(){unclip();wireScroll();mascots()}
function floatOut(){var fl=q('[data-n="M/플로팅 버튼"]',box);if(!fl)return;var hb=document.getElementById('mfloat');if(!hb){hb=document.createElement('div');hb.id='mfloat';box.appendChild(hb)}if(fl.parentElement!==hb)hb.appendChild(fl);fl.style.transformOrigin='100% 100%';fl.style.transform='scale('+Z+')';fl.style.right=(16*Z)+'px';fl.style.bottom=(16*Z)+'px'}
function build(){if(built)return;built=true;box.appendChild(tpl.content.cloneNode(true));root=box.firstElementChild;fit();wireBar();wireLinks();wireStates();layer();floatOut();D.mroot=root;wirePg(root);qa('div',root).forEach(function(g){var cs=getComputedStyle(g);if(cs.display!=='flex'||cs.flexDirection!=='row')return;var k=[].slice.call(g.children);if(k.length<2||k.length>3||k.some(function(x){return x.children.length}))return;if(!/^[\d,.]+$/.test(k[0].textContent.trim()))return;if(/^[\d,.]+$/.test(k[1].textContent.trim()))return;if(parseFloat(getComputedStyle(k[0]).fontSize)<=parseFloat(getComputedStyle(k[1]).fontSize))return;g.style.alignItems='baseline'});qa('div',root).forEach(function(g){var cs=getComputedStyle(g);if(cs.flexWrap!=='wrap'||cs.flexDirection!=='row'||g.children.length<2)return;var ks=[].slice.call(g.children);if(ks.every(function(k){return k.offsetHeight<=56}))return;if(ks.some(function(k){return !k.children.length}))return;g.style.alignItems='stretch'});if(!document.getElementById('mmain')&&!/index/.test(location.pathname)&&location.pathname.slice(-1)!=='/')qa('[data-n^="학과/"]',root).forEach(function(b){var n=b.getAttribute('data-n').slice(3),DP=D.depts||{};if(b._mk||!(n in DP))return;b._mk=1;b.style.cursor='pointer';b.setAttribute('role','link');b.addEventListener('click',function(e){e.stopPropagation();hold();if(DP[n])go(DP[n]);else if(D.toast)D.toast()})});qa('[data-n^="바로가기/"]',root).forEach(function(c){if(!c._mk&&!c.closest('[data-n="M/푸터"]')){c.classList.add('scard');c.style.cursor='pointer'}});if(D.onM)D.onM();requestAnimationFrame(function(){unclip();wireScroll();mascots()});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(settle);addEventListener('load',settle);addEventListener('resize',function(){fit();floatOut();mascots()});}
function check(){if(MQ.matches)build();else closeMenu()}
if(MQ.addEventListener)MQ.addEventListener('change',check);else if(MQ.addListener)MQ.addListener(check);
check();
})();
