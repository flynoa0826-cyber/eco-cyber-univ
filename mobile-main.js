// Mobile main page: sliders, tabs that swap content, and links for every card, row and arrow
(function(){
var D=window.ECU=window.ECU||{},F=D.frags||{};
function qa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function q(s,r){return (r||document).querySelector(s)}
function N(s){return (s||'').replace(/[\u2060\s]+/g,'')}
function hold(){D._h=Date.now()}
function go(f){hold();if(window.__dry){D._log=(D._log||[]).concat([f||'toast']);return}if(f)location.href=f+'.html';else if(D.toast)D.toast()}
function dn(e){return e?e.getAttribute('data-n')||'':''}
function clk(e,fn){if(!e||e._mk)return;e._mk=1;e.classList.add('mclk');e.addEventListener('click',function(ev){ev.stopPropagation();hold();fn(ev)})}
function leaves(r){return qa('*',r).filter(function(e){if(e.tagName==='IMG'||e.tagName==='B'||e.closest('svg'))return false;for(var i=0;i<e.children.length;i++)if(e.children[i].tagName!=='BR')return false;return N(e.textContent).length>0})}
function bgs(r){return qa('*',r).filter(function(e){var b=getComputedStyle(e).backgroundImage;return b&&b.indexOf('url(')>=0&&b.indexOf('.svg')<0})}
function pid(u){var m=/photo-[\w-]+/.exec(u||'');return m?m[0]:(u||'')}
var HOLD=null;
function frag(k){if(!F[k])return null;var w=document.getElementById('wrap');if(!w)return null;if(!HOLD){HOLD=document.createElement('div');HOLD.style.display='none';w.appendChild(HOLD)}var d=document.createElement('div');d.innerHTML=F[k];HOLD.appendChild(d);return d}
function fade(e){e.classList.remove('mfade');void e.offsetWidth;e.classList.add('mfade')}
// Region: mobile block m mirrors PC block p; fragments written for p are poured into m by matching texts and photos
function Region(m,p){if(!m||!p)return null;var P=leaves(p),M=leaves(m).filter(function(e){var h=e.closest('[data-n="섹션 제목"]');return !h||h===m||m.contains(h)&&h.contains(m)}),byT={},used={},pairs=[];
 P.forEach(function(e,i){var t=N(e.textContent);(byT[t]=byT[t]||[]).push(i)});
 M.forEach(function(e){var t=N(e.textContent),l=byT[t];if(!l)return;var k=used[t]||0;if(k<l.length){pairs.push([e,l[k],e.innerHTML]);used[t]=k+1}});
 var PB=bgs(p).map(function(e){return pid(getComputedStyle(e).backgroundImage)}),mb=[];
 bgs(m).forEach(function(e){var i=PB.indexOf(pid(getComputedStyle(e).backgroundImage));if(i>=0)mb.push([e,i,e.style.backgroundImage])});
 return {m:m,set:function(k){if(k==='__0'){pairs.forEach(function(x){x[0].innerHTML=x[2]});mb.forEach(function(x){x[0].style.backgroundImage=x[2]});fade(m);return}
  var f=frag(k);if(!f)return;var FL=leaves(f),FB=bgs(f).map(function(e){return getComputedStyle(e).backgroundImage});
  pairs.forEach(function(x){var s=FL[x[1]];if(!s)return;var h=s.innerHTML;if(x[2].indexOf('<br')<0)h=h.replace(/<br\s*\/?>/g,' ');x[0].innerHTML=h});
  mb.forEach(function(x){if(FB[x[1]])x[0].style.backgroundImage=FB[x[1]]});f.remove();fade(m);pairs.forEach(function(x){var e=x[0],pr=e.parentElement.getBoundingClientRect(),er=e.getBoundingClientRect();if(e.scrollWidth>e.clientWidth+1||er.right>pr.right+1){e.style.maxWidth='100%';e.style.width='auto';e.style.whiteSpace='normal';e.style.wordBreak='keep-all';e.style.minWidth='0';e.style.flexShrink='1';e.style.textOverflow='clip'}})}}}
// arrows drawn as one picture: left half goes back, right half forward
function arrows(img,fn){if(!img||img._mk)return;img._mk=1;img.classList.add('mclk');img.setAttribute('role','button');img.setAttribute('aria-label','이전 · 다음');
 img.addEventListener('click',function(e){e.stopPropagation();hold();var r=img.getBoundingClientRect();fn(e.clientX<r.left+r.width/2?-1:1)})}
function tabOn(sec,el){var ts=qa('[data-n="섹션 제목"] [data-n^="탭/"]',sec);if(!ts.length)return;if(!el)el=ts[0];
 var lab=function(t){return q('[data-n="라벨"]',t)||leaves(t)[0]||t},bar=function(t){return q('[data-n="선택 표시"]',t)};
 var H=ts[0].closest('[data-n="섹션 제목"]');if(!H._tb){var on=ts[0],off=ts[1]||ts[0],a=getComputedStyle(lab(on)),b=getComputedStyle(lab(off)),c=bar(on)?getComputedStyle(bar(on)).backgroundColor:'';H._tb={sc:a.color,sw:a.fontWeight,dc:b.color,dw:b.fontWeight,bc:c}}var S=H._tb;
 ts.forEach(function(t){var on=t===el,l=lab(t),b=bar(t);l.style.color=on?S.sc:S.dc;l.style.fontWeight=on?S.sw:S.dw;if(b){b.style.backgroundColor=on?S.bc:'transparent'}t.setAttribute('role','tab');t.setAttribute('aria-selected',on?'true':'false')})}
function labelOf(t,stop){for(var k=0;k<4&&t&&t!==stop;k++,t=t.parentElement){var x=N(t.textContent);if(x)return x}return ''}

function init(root){if(!root||root._mm)return;root._mm=1;var W=document.getElementById('wrap');if(!W)return;
 function M(n,r){return q('[data-n="'+n+'"]',r||root)}function P(n,r){return q('[data-n="'+n+'"]',r||W)}

 // ---- hero slider
 (function(){var copy=M('히어로 문구'),pc=P('히어로 문구');if(!copy||!pc)return;var hero=M('히어로'),bg=hero&&q(':scope>[data-n="이미지/히어로"]',hero);
  var reg=Region(copy,pc),i=0,paused=false,el=0,last=0,DUR=5000,U='https://images.unsplash.com/photo-',Q='?w=828&h=1792&fit=crop&q=80&fm=jpg',bgk=['1577555695198-590127bcee8b','1765650114706-6f71e3cc904a','1773332585956-2d0e8ac80cb6','1773332598413-a6d5279d1ae8','1720527599446-941d90555a21'].map(function(x){return 'url('+U+x+Q+')'});
  bgk.slice(1).forEach(function(u){var im=new Image();im.src=u.slice(4,-1)});if(bg)bg.style.backgroundImage=bgk[0];
  var cur=M('현재',copy),ctl=M('슬라이드 컨트롤',copy),imgs=ctl?qa(':scope>img',ctl):[];var pause=imgs[0],arr=imgs[1];
  function bar(){if(cur){cur.style.transition='none';cur.style.width=Math.min(100,el/DUR*100)+'%'}}
  function show(n){i=(n+5)%5;reg.set(i?'hcopy'+(i+1):'__0');if(bg&&bgk[i])bg.style.backgroundImage=bgk[i];el=0;bar()}
  function tick(t){if(!last)last=t;var d=t-last;last=t;if(!paused&&!document.hidden&&copy.getBoundingClientRect().bottom>0){el+=Math.min(d,100);if(el>=DUR)show(i+1);else bar()}requestAnimationFrame(tick)}
  if(pause)clk(pause,function(){paused=!paused;pause.style.opacity=paused?.5:1});
  arrows(arr,function(d){show(i+d)});
  // swipe left/right on the hero changes the slide; hidden buttons keep prev/next for keyboard and screen readers
  if(hero){var sx=0,sy=0,tr=false;hero.addEventListener('touchstart',function(e){var t=e.touches[0];sx=t.clientX;sy=t.clientY;tr=true},{passive:true});
   hero.addEventListener('touchend',function(e){if(!tr)return;tr=false;var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.2){hold();show(i+(dx<0?1:-1))}},{passive:true})}
  if(ctl&&!arr){[['이전 슬라이드',-1],['다음 슬라이드',1]].forEach(function(a){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',a[0]);b.style.cssText='position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);border:0';b.addEventListener('click',function(){hold();show(i+a[1])});ctl.appendChild(b)})}requestAnimationFrame(tick)})();

 // ---- Focus on ECU: arrows move the card row one card
 (function(){var f=M('Focus on ECU');if(!f)return;var row=M('카드',f),hd=M('제목',f),a=hd&&q('img',hd);if(!row)return;var sc=row.closest('.mscroll')||row;
  arrows(a,function(d){var c=row.firstElementChild,w=c?c.getBoundingClientRect().width+12*(root.getBoundingClientRect().width/375):240;sc.scrollBy({left:d*w,behavior:'smooth'})})})();

 // ---- news title tabs
 (function(){var sec=M('뉴스·공지'),ps=P('뉴스·공지');if(!sec||!ps)return;var t=Region(M('섹션 제목',sec),P('섹션 제목',ps)),b=Region(M('뉴스',sec),P('뉴스',ps));var NM={'대학뉴스':0,'학과소식':2,'언론속ECU':3};
  qa('[data-n="섹션 제목"] [data-n^="탭/"]',sec).forEach(function(e){clk(e,function(){var l=N(e.textContent);if(!(l in NM))return;var k=NM[l];if(b)b.set(k?'news'+k+'b':'__0');tabOn(sec,k?e:null)})})})();

 // ---- notices: tabs swap the list, rows open the notice
 (function(){var box=M('공지사항'),pb=P('공지사항');if(!box||!pb)return;var reg=Region(box,pb),MAP={'학사':'__0','입학':'notice_입학','장학':'notice_장학','일반':'notice_일반'};
  var tabs=qa('[data-n^="탭/"]',box);if(!tabs.length)return;var on=tabs[0],off=tabs[1],A=[on.className,on.firstElementChild?on.firstElementChild.className:''],B=[off.className,off.firstElementChild?off.firstElementChild.className:''];
  tabs.forEach(function(tb){clk(tb,function(){var l=N(tb.textContent);if(!(l in MAP))return;reg.set(MAP[l]);tabs.forEach(function(o){var s=o===tb?A:B;o.className=s[0]+' mclk';if(o.firstElementChild)o.firstElementChild.className=s[1]})})});
  qa('[data-n^="공지/"]',box).forEach(function(r){clk(r,function(){go('PR-07-1')})});
  var plus=q('[data-n="제목"]>img',box);if(plus)clk(plus,function(){go('PR-07')})})();

 // ---- academic calendar: arrows change month, rows open the calendar
 (function(){var sc=M('학사일정'),ps=P('학사일정');if(!sc||!ps)return;var reg=Region(sc,ps),keys=['sched0','__0','sched2'],ci=1,a=q('[data-n="제목"]>img',sc);
  arrows(a,function(d){var n=Math.max(0,Math.min(2,ci+d));if(n===ci)return;ci=n;reg.set(keys[ci])});
  qa('[data-n^="일정/"]',sc).forEach(function(r){clk(r,function(){go('ACA-01')})})})();

 // ---- research: arrows cycle, tabs swap
 (function(){var sec=M('연구·교육 성과'),ps=P('연구·교육 성과');if(!sec||!ps)return;var reg=Region(M('container',sec),P('container',ps)),cyc=['__0','res2','res3','res4'],c=0,MAP={'이달의연구':'__0','수상':'res5','산학협력':'res6'};
  var a=q('[data-n="진행"]>img',sec);arrows(a,function(d){c=(c+d+4)%4;reg.set(cyc[c])});
  qa('[data-n="섹션 제목"] [data-n^="탭/"]',sec).forEach(function(e){clk(e,function(){var l=N(e.textContent);if(l in MAP){c=0;reg.set(MAP[l]);tabOn(sec,MAP[l]==='__0'?null:e)}})});
  ['대표 연구','성과/1','성과/2'].forEach(function(n){var e=M(n,sec);if(e)clk(e,function(){go('EDU-04')})})})();

 // ---- departments: chips and tabs swap cards, cards open the department
 (function(){var sec=M('학부·학과'),ps=P('학부·학과');if(!sec||!ps)return;var reg=Region(M('container',sec),P('container',ps)),MAP={'학부·학과':'__0','전체':'__0','환경공학부':'dept2','기후에너지학부':'dept3','생태디자인학부':'dept4','지속가능사회학부':'dept5','대학원':'dept6','평생교육원':'dept7'};
  qa('[data-n^="탭/"]',sec).forEach(function(e){e.addEventListener('click',function(){hold();var l=N(e.textContent);if(l in MAP){reg.set(MAP[l]);if(e.closest('[data-n="섹션 제목"]'))tabOn(sec,MAP[l]==='__0'?null:e)}});e.classList.add('mclk')});
  var DP=D.depts||{};qa('[data-n^="학과/"]',sec).forEach(function(cd){clk(cd,function(){var nm=qa('div',cd).filter(function(x){return !x.children.length&&/학과$|과정$|원$/.test(x.textContent.trim())})[0],t=nm?nm.textContent.trim():'';go(DP[t]||'EDU-07')})});
  var all=M('전체 학과 보기',sec);if(all)clk(all,function(){go('EDU-01')});
  var LK={'교육과정':'EDU-08','교수진':'EDU-09','졸업후진로':'EDU-11'};qa('[data-n^="링크/"]',sec).forEach(function(l){clk(l,function(){go(LK[N(l.textContent)]||'EDU-07')})})})();

 // ---- history: same as PC, 연혁 / 기록관 change the content in place
 (function(){var sec=M('ECU 역사');if(!sec)return;var body=q('[data-n="내용"]',sec),arc=null;
  function archive(){if(arc)return arc;var f=frag('hist3');if(!f)return null;arc=document.createElement('div');arc.setAttribute('data-n','기록관');arc.style.cssText='display:grid;grid-template-columns:1fr 1fr;column-gap:13px;row-gap:24px;width:100%';
   qa('[data-n^="기록/"]',f).forEach(function(r){var ph=q('[data-n="사진"]',r),L=leaves(r),c=document.createElement('div');c.setAttribute('data-n',dn(r));c.style.cssText='display:flex;flex-direction:column;gap:10px;min-width:0';
    var im=document.createElement('div');im.setAttribute('data-n','사진');im.style.cssText='height:110px;border-radius:8px;background:'+(ph?getComputedStyle(ph).backgroundImage:'#dde3df')+' center/cover no-repeat';c.appendChild(im);
    var d=document.createElement('div');d.style.cssText='display:flex;flex-direction:column;gap:2px';var y=document.createElement('div');y.textContent=L[0]?L[0].textContent.trim():'';y.style.cssText='font-size:13px;font-weight:700;color:#008545;line-height:1.4';var t=document.createElement('div');t.textContent=L[1]?L[1].textContent.trim():'';t.style.cssText='font-size:14px;font-weight:500;color:#101820;line-height:1.45;letter-spacing:-0.01em;word-break:keep-all';d.appendChild(y);d.appendChild(t);c.appendChild(d);arc.appendChild(c)});
   f.remove();body.parentElement.insertBefore(arc,body.nextSibling);arc.style.display='none';return arc}
  function show(k,el){var a=k==='arc'?archive():arc;if(body)body.style.display=k==='arc'?'none':'';if(a)a.style.display=k==='arc'?'grid':'none';tabOn(sec,el);fade(k==='arc'&&a?a:body)}
  qa('[data-n="섹션 제목"] [data-n^="탭/"]',sec).forEach(function(e){clk(e,function(){var l=N(e.textContent);if(l==='기록관')show('arc',e);else if(l==='연혁')show('tl',e);else show('tl',null)})});
  var LK={'연혁전체보기':'ABT-05','역대총장':'ABT-03','대학상징':'ABT-09','사진으로보는25년':'PR-06'};qa('[data-n^="링크/"]',sec).forEach(function(l){clk(l,function(){go(LK[N(l.textContent)]||'ABT-05')})});
  qa('[data-n="링크"]',sec).forEach(function(l){if(!l.closest('[data-n="연혁"]')&&!q('[data-n^="링크/"]',l))clk(l,function(){go('ABT-06')})})})();

 // ---- online campus
 (function(){var sec=M('온라인 캠퍼스'),ps=P('온라인 캠퍼스');if(!sec||!ps)return;var reg=Region(M('container',sec),P('container',ps)),MAP={'온라인수업':'__0','학습지원':'oc2','모바일앱':'oc3'},cur='__0';
  qa('[data-n="섹션 제목"] [data-n^="탭/"]',sec).forEach(function(e){clk(e,function(){var l=N(e.textContent);if(l in MAP){cur=MAP[l];reg.set(cur);tabOn(sec,cur==='__0'?null:e)}})});
  var GO={'__0':['LRN-01','LRN-06','ADM-07'],'oc2':['LRN-06','LRN-04','LRN-05'],'oc3':['LRN-07','MY-04','LRN-07']};
  qa('[data-n^="특징/"]',sec).forEach(function(f,ix){clk(f,function(){go((GO[cur]||GO.__0)[ix]||'LRN-01')})});
  var card=M('학습 현황 카드',sec);if(card){card.style.position='relative';card.style.zIndex='3';clk(card,function(){go('MY-03')})}})();

 // ---- people and events
 (function(){var sec=M('ECU 피플'),ps=P('ECU 피플');if(sec&&ps){var reg=Region(sec,ps),cyc=['__0','ppl2','ppl3'],c=0;
   var a=q('[data-n="진행"]>img',sec);arrows(a,function(d){c=(c+d+3)%3;reg.set(cyc[c])});
   qa('[data-n="섹션 제목"] [data-n^="탭/"]',sec).forEach(function(e){clk(e,function(){var l=N(e.textContent);if(l==='동문이야기'){c=0;reg.set('ppl4');tabOn(sec,e)}else if(l==='전체'){c=0;reg.set('__0');tabOn(sec,null)}})})}
  qa('[data-n^="행사/"]',root).forEach(function(r){clk(r,function(){go(/입학설명회/.test(N(r.textContent))?'ADM-09':'LIF-09')})})})();

 // ---- SNS: 유튜브 / 인스타그램 / 블로그 change the content in place, sliding from the side
 (function(){var sec=M('SNS');if(!sec)return;var body=q('[data-n="내용"]',sec),yt=M('유튜브',sec),ig=M('인스타그램',sec);if(!body||!yt||!ig)return;
  var U='https://images.unsplash.com/',bg=function(e){if(!e)return '';var i=e.querySelector('.phi');var b=getComputedStyle(i||e).backgroundImage;return b&&b!=='none'?b:getComputedStyle(e).backgroundImage};
  var IG=qa('[data-n^="이미지/인스타"]',ig).map(bg),XIG=['photo-1466629437334-b4f6603563c5','photo-1497435334941-8c899ee9e8e9','photo-1562007768-d8d528ab3eb4'].map(function(p){return 'url("'+U+p+'?w=440&h=440&fit=crop&q=80&fm=jpg")'});
  var LINE='1px solid #E5E8EB',NAVY='#101820',GRAY='#6B737D',GREEN='#008545';
  function el(tag,css,txt){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;return e}
  function row(img,iw,ih,r,first,parts,right){var w=el('div','display:flex;gap:'+(right?14:12)+'px;align-items:'+(right?'center':'flex-start')+';padding:'+(right?16:14)+'px 0;border-top:'+(first&&right?'0':LINE)+';cursor:pointer');
   var th=el('div','flex:0 0 '+iw+'px;width:'+iw+'px;height:'+ih+'px;border-radius:'+r+'px;background:'+img+' center/cover no-repeat;background-color:#E5E8EB');var tx=el('div','flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:'+(right?6:4)+'px');parts.forEach(function(p){tx.appendChild(p)});
   if(right){w.appendChild(tx);w.appendChild(th)}else{w.appendChild(th);w.appendChild(tx)}clk(w,function(){go('PR-08')});return w}
  var acc=q('[data-n="계정"]',ig);
  function panel(k){IG=qa('[data-n^="이미지/인스타"]',ig).map(bg);var p=el('div','display:flex;flex-direction:column;gap:18px;width:100%');p.setAttribute('data-n','SNS 패널/'+k);
   if(k==='유튜브'){var v=yt.cloneNode(true);v.style.display='';v.style.transform='';v.style.opacity='';p.appendChild(v);clk(v,function(){go('PR-08')});var L=el('div','display:flex;flex-direction:column');
    [['ECU 캠퍼스 투어: 지역 학습관 5곳 한 번에 보기','조회수 6,400회 · 2주 전 · 8:21',IG[2]],['재학생 인터뷰: 퇴근 후 한 시간의 공부','조회수 9,800회 · 1개월 전 · 5:37',IG[3]],['2027학년도 입학 설명회 다시 보기','조회수 3,100회 · 1개월 전 · 42:10',IG[4]]].forEach(function(d){
     L.appendChild(row(d[2],128,72,6,false,[el('div','font-size:15px;font-weight:500;line-height:1.4;color:'+NAVY+';letter-spacing:-0.01em;word-break:keep-all',d[0]),el('div','font-size:13px;line-height:1.5;color:'+GRAY,d[1])],false))});p.appendChild(L)}
   else if(k==='인스타그램'){var g=ig.cloneNode(true);g.style.display='';g.style.transform='';g.style.opacity='';var gr=q('[data-n="그리드"]',g),c0=gr.children[0];XIG.forEach(function(u,i){var c=c0.cloneNode(true);c.setAttribute('data-n','이미지/인스타 '+(7+i));var ph=c.querySelector('.phi');if(ph)ph.style.backgroundImage=u;else c.style.backgroundImage=u;gr.appendChild(c)});qa('[data-n^="이미지/인스타"]',g).forEach(function(i){i.style.cursor='pointer';i.addEventListener('click',function(e){e.stopPropagation();hold();go('PR-08')})});var fb=q('[data-n="버튼/팔로우"]',g);if(fb)fb.addEventListener('click',function(e){e.stopPropagation();hold();go('PR-08')});p.appendChild(g)}
   else{var L2=el('div','display:flex;flex-direction:column');
    [['학습 팁','직장인 재학생이 알려 주는 주 10시간 공부 루틴','2026.11.28',IG[1]],['캠퍼스','부산 학습관 스터디룸, 이렇게 예약하세요','2026.11.20',IG[2]],['입학','편입학 준비생이 가장 많이 묻는 질문 7가지','2026.11.12',IG[3]],['연구','도시 습지 연구팀의 현장 조사 하루','2026.11.03',IG[4]]].forEach(function(d,i){
     L2.appendChild(row(d[3],88,88,8,i===0,[el('div','font-size:13px;font-weight:700;line-height:1.4;color:'+GREEN,d[0]),el('div','font-size:16px;font-weight:500;line-height:1.4;color:'+NAVY+';letter-spacing:-0.01em;word-break:keep-all',d[1]),el('div','font-size:13px;line-height:1.5;color:'+GRAY,d[2])],true))});p.appendChild(L2);
    if(acc){var a2=acc.cloneNode(true);a2.style.display='';var ls=leaves(a2);ls.forEach(function(x){var t=N(x.textContent);if(/^Instagram/.test(t))x.textContent='Blog · blog.ecu.ac.kr';else if(/^게시물/.test(t))x.textContent='게시글 316 · 이웃 5,200';else if(t==='팔로우')x.textContent='블로그 가기'});var b2=q('[data-n="버튼/팔로우"]',a2);if(b2)b2.addEventListener('click',function(e){e.stopPropagation();hold();go('PR-08')});p.appendChild(a2)}}
   return p}
  var ORDER=['__0','유튜브','인스타그램','블로그'],cur='__0',P={},home=[].slice.call(body.children);body.style.overflow='hidden';
  function show(k,el2){if(k===cur)return;var dir=ORDER.indexOf(k)>ORDER.indexOf(cur)?1:-1;cur=k;
   var kids=[].slice.call(body.children);kids.forEach(function(c){c.style.display='none'});
   var t;if(k==='__0'){home.forEach(function(c){c.style.display=''});t=body}else{t=P[k]||(P[k]=panel(k));if(t.parentNode!==body)body.appendChild(t);t.style.display='flex'}
   tabOn(sec,el2);var tg=k==='__0'?home:[t];tg.forEach(function(x){x.style.transition='';x.style.transform='';x.style.opacity='';if(x.animate)x.animate([{transform:'translateX('+(dir*40)+'px)',opacity:0},{transform:'translateX(0)',opacity:1}],{duration:400,easing:'cubic-bezier(.2,.7,.2,1)'})})}
  qa('[data-n="섹션 제목"] [data-n^="탭/"]',sec).forEach(function(e){clk(e,function(){var l=N(e.textContent);if(l==='유튜브'||l==='인스타그램'||l==='블로그')show(l,e);else show('__0',null)})});
  clk(yt,function(){go('PR-08')});qa('[data-n^="이미지/인스타"]',ig).forEach(function(i){clk(i,function(){go('PR-08')})})})();

 qa('[data-n="섹션 제목"]',root).forEach(function(h){var sc=h.parentElement;if(q('[data-n^="탭/"]',h))tabOn(h.parentElement.closest('[data-n]')||sc,null)});
 // ---- floating chatbot and screen list stay hidden on the first screen, then appear after scrolling
 (function(){var els=[document.getElementById('mfloat'),document.querySelector('a.allnav')].filter(Boolean);if(!els.length)return;
  els.forEach(function(e){e.style.transition='opacity .25s ease, transform .25s ease'});
  function upd(){var mw=document.getElementById('mwrap'),mob=mw&&getComputedStyle(mw).display!=='none';var on=!mob||(window.scrollY||document.documentElement.scrollTop)>window.innerHeight*0.6;els.forEach(function(e){e.style.opacity=on?'1':'0';e.style.transform=on?'':'translateY(12px)';e.style.pointerEvents=on?'':'none';e.setAttribute('aria-hidden',on?'false':'true')})}
  upd();window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd)})();
 // ---- section "+" buttons
 var SEC={'뉴스·공지':'PR-02','연구·교육 성과':'EDU-04','학부·학과':'EDU-01','ECU 역사':'ABT-05','온라인 캠퍼스':'LRN-01','ECU 피플':'PR-04','행사·일정':'ACA-01','SNS':'PR-08'};
 qa('[data-n="섹션 제목"] [data-n="행"]>img',root).forEach(function(im){var s=im.closest('[data-n="ECU 피플"],[data-n="행사·일정"],[data-n="뉴스·공지"],[data-n="연구·교육 성과"],[data-n="학부·학과"],[data-n="ECU 역사"],[data-n="온라인 캠퍼스"],[data-n="SNS"]');clk(im,function(){go(SEC[dn(s)]||null)})});

 // ---- shortcut cards
 var SC={'전자도서관':'LRN-05','대학원':'EDU-02','증명서 발급':'ACA-08','평생교육원':'EDU-03'};
 qa('[data-n^="바로가기/"]',root).forEach(function(c){clk(c,function(){go(SC[dn(c).slice(5)]||null)})});

 // ---- footer: logo and related sites
 var ft=M('M/푸터');if(ft){var lg=M('로고',ft);if(lg)clk(lg,function(){go('index')});var rs=M('관련 사이트',ft);
  if(rs){var dd=null;clk(rs,function(){if(dd){dd.remove();dd=null;return}dd=document.createElement('div');dd.className='mrel';['환경부','국가평생교육진흥원','한국원격대학협의회','K-MOOC','학점은행제'].forEach(function(x){var a=document.createElement('button');a.type='button';a.textContent=x;a.addEventListener('click',function(e){e.stopPropagation();hold();if(D.toast)D.toast('외부 사이트로 연결됩니다.')});dd.appendChild(a)});rs.style.position='relative';for(var e=rs;e&&e!==ft.parentElement;e=e.parentElement)e.style.overflow='visible';rs.appendChild(dd)})}}

 // ---- TOP appears once the first screen has scrolled away
 var tb=q('#mwrap .mtop'),an=document.querySelector('.allnav'),fo=M('M/푸터');var tv=function(){if(tb)tb.classList.toggle('mhide',scrollY<innerHeight*0.6);if(an&&fo)an.classList.toggle('mhide',fo.getBoundingClientRect().top<innerHeight)};addEventListener('scroll',tv,{passive:true});tv()
}
function run(){var r=D.mroot||(document.getElementById('mwrap')||{}).firstElementChild;if(r)init(r)}
D.onM=run;run();
})();
