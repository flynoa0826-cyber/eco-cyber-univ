(function(){
var D=window.ECU||{},W=document.getElementById('wrap');if(!W)return;
var MENUS=['대학소개','입학안내','학부·학과','학사안내','학습지원','대학생활','뉴스센터'];
function q(n,r){return (r||document).querySelector('[data-n="'+n+'"]')}
function qa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
var ACT={hd:{'예비 신입생':'ADM-02','재학생':'MY-01','교직원':null,'동문':'LIF-11','방문객':'ABT-11','입학지원센터':'ADM-01','대학원':'EDU-02','ECU 포털':'MY-01','ENG':null,'로그인':'MEM-01','입학 지원':'APP-01'},sc:{'원서 접수':'APP-01','모집요강':'ADM-03','장학 제도':'ADM-07','샘플 강의':null,'입학 상담':'ADM-08','증명서 발급':'ACA-08','전자도서관':'LRN-05'},pb:{'대학 한눈에 보기':'ABT-01','입학 지원하기':'APP-01','전체 학과 보기':'EDU-01','학사일정 보기':'ACA-01','강의실 이용 안내':'LRN-01','학생활동 보기':'LIF-02','공지사항 보기':'PR-07'},qk:{'예비 신입생':'ADM-02','재학생':'MY-01','교직원':null,'동문':'LIF-11','등교하기':'MY-02'}};
var tt,tm2;function toast(msg){if(!tt){tt=document.createElement('div');tt.id='toast';tt.setAttribute('role','status');document.body.appendChild(tt)}tt.innerHTML='<svg width="22" height="22" viewBox="0 -960 960 960"><path d="M440-280h80v-240h-80v240Zm40-320q17 0 28.5-11.5T520-640q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640q0 17 11.5 28.5T480-600Zm0 520q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Z"/></svg><span></span>';tt.lastChild.textContent=msg||'해당 콘텐츠는 준비 중입니다.';void tt.offsetWidth;tt.classList.add('on');clearTimeout(tm2);tm2=setTimeout(function(){tt.classList.remove('on')},2000)}
D.toast=function(m){D._h=Date.now();if(window.__dry){D._log=(D._log||[]).concat(['toast']);return}toast(m)};function go(f){D._h=Date.now();if(window.__dry){D._log=(D._log||[]).concat([f||'toast']);return}if(f)location.href=(f==='index'?'index':f)+'.html';else toast()}
function el(h){var t=document.createElement('div');t.innerHTML=h;return t.firstElementChild}
var S=1,qfix=null;
function fit(){if(window.matchMedia&&matchMedia('(max-width:767px)').matches){W.style.transform='';document.body.style.height='';return}var vw=document.documentElement.clientWidth;S=Math.min(1,vw/1920);W.style.transform=S<1?'scale('+S+')':'';document.documentElement.style.setProperty('--vw',(vw/S)+'px');document.body.style.height=S<1?(W.offsetHeight*S)+'px':'';if(qfix)qfix.style.transform='scale('+S+')';}
addEventListener('resize',fit);addEventListener('load',fit);
// full-bleed backgrounds
var root=W.firstElementChild;
qa(':scope>div',root).forEach(function(sec,i){var cs=getComputedStyle(sec);if(cs.position==='absolute')return;
 if(cs.backgroundImage!=='none'||(cs.backgroundColor!=='rgba(0, 0, 0, 0)'&&cs.backgroundColor!=='transparent')){var b=document.createElement('div');b.className='bleed';b.style.background=cs.background;sec.style.background='none';sec.style.isolation='isolate';sec.insertBefore(b,sec.firstChild);}
 if(i===0)qa(':scope>*',sec).forEach(function(c){var s=getComputedStyle(c);if(s.position==='absolute'&&c.offsetWidth>=1900&&c.offsetLeft===0)c.classList.add('bleedx');});});
// keep mascots with their own section so they do not drift when tab content changes height
(function(){var secs=qa(':scope>div',root).filter(function(d){return getComputedStyle(d).position!=='absolute'});var shs=[];qa(':scope>*',root).forEach(function(c){var n=c.getAttribute('data-n')||'';if(n.indexOf('캐릭터')!==0)return;if(n.indexOf('캐릭터 그림자')===0){shs.push(c);return}var mine=shs;shs=[];var cy=c.offsetTop+c.offsetHeight/2,host=null,t=null;var FX=[['학사모','숫자로 보는 대학',59],['아이스커피','SNS',481],['정장','연구·교육 성과',576]];FX.forEach(function(f){if(n.indexOf(f[0])>=0)secs.forEach(function(s){if(s.getAttribute('data-n')===f[1]){host=s;t=f[2]}})});if(!host){secs.forEach(function(s){if(cy>=s.offsetTop&&cy<s.offsetTop+s.offsetHeight)host=s});if(!host)return;t=c.offsetTop-host.offsetTop}var dys=mine.map(function(m){return m.offsetTop-c.offsetTop});c.style.zIndex='3';c.style.pointerEvents='none';mine.forEach(function(m){m.style.zIndex='2';m.style.pointerEvents='none'});var put=function(){var y=host.offsetTop+t;c.style.top=y+'px';mine.forEach(function(m,k){m.style.top=(y+dys[k])+'px'})};put();if(window.ResizeObserver){var ro=new ResizeObserver(put);secs.forEach(function(s){ro.observe(s)})}addEventListener('load',put)})})();
// photo zoom
function wraps(r){qa('div',r).forEach(function(d){var cs=getComputedStyle(d);if(cs.display!=='flex'||cs.flexDirection!=='row'||cs.flexWrap==='wrap'||d.children.length<3)return;var l=d.lastElementChild;if(l.offsetLeft+l.offsetWidth>d.clientWidth+40&&d.offsetWidth<=1200&&d.firstElementChild.offsetWidth===l.offsetWidth)d.style.flexWrap='wrap'})}
function photos(r){wraps(r);qa('div',r).forEach(function(d){if(d.classList.contains('phw')||d.classList.contains('phi')||d.classList.contains('bleed')||d.classList.contains('hbg'))return;var bi=getComputedStyle(d).backgroundImage;if(bi.indexOf('url(')<0)return;var n=d.getAttribute('data-n')||'';if(d.offsetWidth>=1900||/^캐릭터|^이미지\/히어로|서브 비주얼/.test(n)||d.closest('#qfix'))return;
 var cs=getComputedStyle(d),i=document.createElement('div');i.className='phi';i.style.backgroundImage=bi;i.style.backgroundSize=cs.backgroundSize;i.style.backgroundPosition=cs.backgroundPosition;i.style.backgroundRepeat='no-repeat';if(cs.position==='static')d.style.position='relative';d.style.backgroundImage='none';d.classList.add('phw');d.insertBefore(i,d.firstChild);
 var p=d.parentElement;if(p&&p.offsetWidth<=700&&p.offsetHeight<=700&&getComputedStyle(p).borderRadius!=='0px')p.classList.add('phr');else d.classList.add('phr');});}
// GNB
(function(){if(!D.gnb)return;var anchors=qa('a').filter(function(a){return MENUS.indexOf(a.textContent.trim())>=0&&!a.closest('#gnb')&&!a.closest('.lnb')});if(!anchors.length)return;
 var g=document.createElement('div');g.id='gnb';g.innerHTML='<div class="gbg"></div>';var hdr=el(D.gnb.hdr);hdr.style.margin='0';g.appendChild(hdr);var hold=document.createElement('div');g.appendChild(hold);W.appendChild(g);
 var ga=qa('a',hdr),ul=q('활성 밑줄',hdr),cur=-1,tm;
 function norm(p){qa('[data-n="3단계"]',p).forEach(function(l){var it=l.children;if(it.length>1){var a=it[0],b=it[1];qa('img',a).forEach(function(x){x.remove()});a.className=b.className;var ad=a.querySelector('div'),bd=b.querySelector('div');if(ad&&bd)ad.className=bd.className;if(!ad&&!bd){}}});var cols=qa('[data-n^="2단계/"]',p);if(cols.length>1){var t0=q('제목',cols[0]),t1=q('제목',cols[1]);if(t0&&t1){t0.className=t1.className;var d0=t0.querySelector('div'),d1=t1.querySelector('div');if(d0&&d1)d0.className=d1.className;}}return p}
 function open(i){clearTimeout(tm);g.classList.add('on');if(i===cur)return;cur=i;hold.innerHTML='';var p=norm(el(D.gnb['pan'+i]));p.classList.add('pan');p.style.margin='0';hold.appendChild(p);ga.forEach(function(a,k){a.classList.toggle('act',k===i)});if(ul){var a=ga[i];ul.style.left=(a.offsetLeft+a.offsetParent.offsetLeft-ul.offsetParent.offsetLeft-8)+'px';var r=a.getBoundingClientRect(),o=ul.offsetParent.getBoundingClientRect();ul.style.left=((r.left-o.left)/S-8)+'px';ul.style.width=(r.width/S+16)+'px';ul.style.top=((r.bottom-o.top)/S+8)+'px';}}
 function close(){tm=setTimeout(function(){g.classList.remove('on');cur=-1},160)}
 anchors.forEach(function(a){a.addEventListener('mouseenter',function(){open(MENUS.indexOf(a.textContent.trim()))});a.addEventListener('mouseleave',close)});
 ga.forEach(function(a,i){a.addEventListener('mouseenter',function(){open(i)})});g.addEventListener('mouseenter',function(){clearTimeout(tm)});g.addEventListener('mouseleave',close);
 g.addEventListener('click',function(e){if(e.target.closest('a[href]')||cur<0||!D.nav)return;var m=D.nav[cur],t=e.target,x;
  var it=t.closest('[data-n="3단계"]>*');if(it){x=it.textContent.trim();var gp=it.closest('[data-n^="2단계/"]'),gi=qa('[data-n^="2단계/"]',hold).indexOf(gp),f=null;((m[2][gi]||[])[1]||[]).forEach(function(p){if(p[0]===x&&!f)f=p[1]});return go(f)}
  var ti=t.closest('[data-n^="2단계/"]>[data-n="제목"]');if(ti){var gi2=qa('[data-n^="2단계/"]',hold).indexOf(ti.parentElement),f2=null;((m[2][gi2]||[])[1]||[]).forEach(function(p){if(p[1]&&!f2)f2=p[1]});return go(f2)}
  var sc=t.closest('[data-n^="바로가기/"]');if(sc)return go(ACT.sc[sc.getAttribute('data-n').slice(5)]);
  var bt=t.closest('[data-n^="버튼/"]');if(bt&&bt.closest('.pan'))return go(ACT.pb[bt.textContent.trim()]);
  if(t.closest('[data-n="SNS"]')&&!t.children.length&&t.textContent.trim().length>1)return go('PR-08');});
})();
// quick menu follows
(function(){var qm=q('퀵메뉴');if(!qm)return;qfix=document.createElement('div');qfix.id='qfix';document.body.appendChild(qfix);var cb=q('챗봇 버튼'),cl=q('챗봇 라벨');qfix.appendChild(qm);qm.style.right='24px';qm.style.top='-622px';if(cb){qfix.appendChild(cb);cb.style.right='30px';cb.style.top='-84px'}if(cl){qfix.appendChild(cl);cl.style.right='34px';cl.style.top='-8px'}var qpos=function(){var vh=innerHeight,base=(vh<880*S?16:32)+16*S,ft=qa(':scope>div',root).filter(function(d){return /ALL RIGHTS RESERVED/.test(d.textContent)}).pop(),b=base;if(ft){var ftop=ft.getBoundingClientRect().top;if(ftop<vh)b=Math.max(base,vh-ftop+24+16*S)}qfix.style.bottom=b+'px';var room=vh-b-622*S;qm.style.transition='opacity .2s';qm.style.opacity=room<8?'0':'1';qm.style.pointerEvents=room<8?'none':''};addEventListener('scroll',qpos,{passive:true});addEventListener('resize',qpos);addEventListener('load',qpos);setTimeout(qpos,0);
 var top=q('퀵/TOP',qm);if(top)top.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})});var go=q('퀵/등교하기',qm);if(go)go.addEventListener('click',function(){location.href='MY-02.html'});})();
// header zone: logo, utility links, search, apply button
function hdrs(){return qa('div',document).filter(function(d){return !d.children.length&&d.textContent.trim()==='환경사이버대학교'&&!d.closest('[data-n="푸터"]')&&d.getBoundingClientRect().top+scrollY<140*S+2})}
hdrs().forEach(function(d){var lg=d.parentElement.parentElement;lg.classList.add('clk');lg.setAttribute('data-logo','1')});
qa('div',document).forEach(function(d){if(d.children.length)return;var x=d.textContent.trim();if(!(x in ACT.hd)||x==='입학 지원')return;var r=d.getBoundingClientRect();if(r.top+scrollY<44*S+2&&r.height>0)d.classList.add('utl')});
document.addEventListener('click',function(e){var t=e.target;if(t.closest('a[href]'))return;
 if(t.closest('[data-logo]'))return go('index');
 var a=t.closest('[data-toast]');if(a)return toast();
 if(t.classList.contains('ltool')){var r=t.getBoundingClientRect();if(e.clientX<r.left+r.width/2)window.print();else{try{navigator.clipboard.writeText(location.href)}catch(x){}toast('페이지 주소가 복사되었습니다.')}return}
 var q=t.closest('#qfix [data-n^="퀵/"]');if(q){var qn=q.getAttribute('data-n').slice(2);if(qn in ACT.qk)return go(ACT.qk[qn]);return}
 if(t.closest('#qfix')&&t.closest('[data-n^="챗봇"]'))return toast();
 var y=t.getBoundingClientRect().top+scrollY;if(y<140*S+2&&!t.closest('.pan')){if(t.tagName==='IMG'&&t.offsetWidth>=24&&t.offsetWidth<=32&&!t.closest('[data-logo]'))return go('COM-01');for(var k=0,n=t;k<3&&n&&n!==document.body;k++,n=n.parentElement){var x=n.textContent.replace(/\s+/g,' ').trim();if(x in ACT.hd)return go(ACT.hd[x])}
  if(t.tagName==='IMG'&&t.offsetWidth<=32&&t.offsetWidth>=20&&!t.closest('[data-logo]'))return go('COM-01')}
});
fit();photos(W);
var F=D.frags;if(!F){return}
function inner(k){var e=el(F[k]);return e?e.innerHTML:''}
function swap(e,h){e.innerHTML=h;e.classList.remove('sw');void e.offsetWidth;e.classList.add('sw');photos(e)}
function label(t,labels,stop){for(var k=0;k<4&&t&&t!==stop;k++,t=t.parentElement){var x=t.textContent.replace(/\s+/g,' ').trim();if(labels.indexOf(x)>=0)return x}return null}
function dir(e){var b=e.target.closest('.sqb');return b?+b.getAttribute('data-d'):0}
// hero
(function(){var hero=q('히어로');if(!hero)return;var bg=q('이미지/히어로',hero),copy=q('히어로 문구',hero);if(!bg||!copy)return;bg.classList.add('hbg');var bgs=[bg],cps=[copy.innerHTML];for(var k=2;k<=5;k++){var b=bg.cloneNode(false);var f=el(F['hbg'+k]);b.className=bg.className;b.style.background=getComputedStyle(document.body.appendChild(f)).background;f.remove();b.classList.add('off');bg.parentElement.insertBefore(b,bgs[bgs.length-1].nextSibling);bgs.push(b);cps.push(inner('hcopy'+k));}
 var i=0,paused=false,el0=0,last=0,DUR=5000;
 function bar(){var pr=q('현재',copy);if(pr){pr.style.transition='none';pr.style.width=Math.min(100,el0/DUR*100)+'%'}}
 function mark(){var im=copy.querySelector('[data-n="슬라이드 컨트롤"]>img');if(im)im.style.opacity=paused?.5:1}
 function go(n){i=(n+5)%5;bgs.forEach(function(b,k){b.classList.toggle('off',k!==i)});copy.innerHTML=cps[i];el0=0;bar();mark();copy.classList.remove('in');void copy.offsetWidth;copy.classList.add('in')}
 function tick(t){if(!last)last=t;var d=t-last;last=t;if(!paused&&!document.hidden){el0+=Math.min(d,100);if(el0>=DUR)go(i+1);else bar()}requestAnimationFrame(tick)}
 copy.addEventListener('click',function(e){var d=dir(e);if(d){go(i+d);return}if(e.target.tagName==='IMG'&&e.target.closest('[data-n="슬라이드 컨트롤"]')){paused=!paused;mark()}});
 copy.classList.add('in');bar();requestAnimationFrame(tick);})();
// focus rolling
(function(){var f=q('Focus on ECU');if(!f)return;var row=q('카드',f);if(!row)return;var n0=row.children.length,sw=(row.firstElementChild.offsetWidth+20)*n0,k0=qa(':scope>*',row);for(var z=0;z<2;z++)k0.forEach(function(c){row.appendChild(c.cloneNode(true))});row.style.width=(sw*3)+'px';row.style.marginLeft='20px';var busy=false,t;function step(d){if(busy)return;busy=true;var w=row.firstElementChild.offsetWidth+20;if(d>0){row.style.transition='transform .6s ease';row.style.transform='translateX('+(-w)+'px)';setTimeout(function(){row.style.transition='none';row.appendChild(row.firstElementChild);row.style.transform='';busy=false},620)}else{row.style.transition='none';row.insertBefore(row.lastElementChild,row.firstElementChild);row.style.transform='translateX('+(-w)+'px)';void row.offsetWidth;row.style.transition='transform .6s ease';row.style.transform='';setTimeout(function(){busy=false},620)}}
 function arm(){clearInterval(t);t=setInterval(function(){step(1)},3000)}f.addEventListener('mouseenter',function(){clearInterval(t)});f.addEventListener('mouseleave',arm);f.addEventListener('click',function(e){var d=dir(e);if(d)step(d)});arm();})();
// tab regions
function region(sec,target,map,cycle){if(!sec||!target)return;var st={},c=0;st.__0=target.innerHTML;function html(k){return k==='__0'?st.__0:(st[k]||(st[k]=inner(k)))}var labels=Object.keys(map);
 sec.addEventListener('click',function(e){var d=dir(e,sec);if(d&&cycle){if(cycle.wrap)c=(c+d+cycle.keys.length)%cycle.keys.length;else c=Math.max(0,Math.min(cycle.keys.length-1,c+d));swap(target,html(cycle.keys[c]));return}var l=label(e.target,labels,sec);if(l){if(cycle){var ix=cycle.keys.indexOf(map[l]);c=ix>=0?ix:c}swap(target,html(map[l]))}});}
var nw=q('뉴스·공지');if(nw){var nt=q('섹션 제목',nw),nb=q('뉴스',nw);var n0=[nt.innerHTML,nb.innerHTML],NM={'ECU 뉴스':0,'학과소식':2,'언론 속 ECU':3};nw.addEventListener('click',function(e){var l=label(e.target,Object.keys(NM),nw);if(l==null||!e.target.closest('[data-n="섹션 제목"]'))return;var k=NM[l];swap(nt,k?inner('news'+k+'t'):n0[0]);swap(nb,k?inner('news'+k+'b'):n0[1])});
 var box=q('공지와 일정',nw);region(q('공지사항',box),q('공지사항',box),{'학사':'__0','입학':'notice_입학','장학':'notice_장학','일반':'notice_일반'});
 var sc=q('학사일정',box);if(sc){var keys=['sched0','__0','sched2'],ci=1,s0=sc.innerHTML;sc.addEventListener('click',function(e){var d=dir(e,sc);if(!d)return;ci=Math.max(0,Math.min(2,ci+d));swap(sc,keys[ci]==='__0'?s0:inner(keys[ci]));var bs=qa('.sqb',sc);if(bs.length>1){bs[0].classList.toggle('dis',ci===0);bs[1].classList.toggle('dis',ci===2)}})}}
var rs=q('연구·교육 성과');if(rs)region(rs,q('container',rs),{'연구·교육 성과':'__0','수상':'res5','산학협력':'res6'},{keys:['__0','res2','res3','res4'],wrap:true});
var dp=q('학부·학과');if(dp)region(dp,q('container',dp),{'학부·학과':'__0','전체':'__0','환경공학부':'dept2','기후에너지학부':'dept3','생태디자인학부':'dept4','지속가능사회학부':'dept5','대학원':'dept6','평생교육원':'dept7'});
var hs=q('ECU 역사');if(hs)region(hs,q('container',hs),{'ECU 역사':'__0','연혁':'hist2','기록관':'hist3'});
var oc=q('온라인 캠퍼스');if(oc)region(oc,q('container',oc),{'온라인 캠퍼스':'__0','학습 지원':'oc2','모바일 앱':'oc3'});
var pp=q('ECU 피플');if(pp)region(pp,pp,{'ECU 피플':'__0','동문 이야기':'ppl4'},{keys:['__0','ppl2','ppl3'],wrap:true});
// count up + timeline
(function(){if(!('IntersectionObserver' in window))return;var ns=q('숫자로 보는 대학');if(ns){var ts=qa('div',ns).filter(function(d){return !d.children.length&&/^[\d,]+$/.test(d.textContent.trim())});ts.forEach(function(d){d.style.minWidth=d.offsetWidth+'px';d.style.textAlign='right';d._v=parseInt(d.textContent.replace(/,/g,''),10);d.textContent='0'});new IntersectionObserver(function(en,o){if(!en[0].isIntersecting)return;o.disconnect();var t0=performance.now();(function tick(t){var p=Math.min(1,(t-t0)/1500),e=1-Math.pow(1-p,3);ts.forEach(function(d){d.textContent=Math.round(d._v*e).toLocaleString('en-US')});if(p<1)requestAnimationFrame(tick)})(t0)},{threshold:.5}).observe(ns)}
 var tl=q('타임라인');if(tl){tl.classList.add('tl');new IntersectionObserver(function(en,o){if(en[0].isIntersecting){tl.classList.add('go');o.disconnect()}},{threshold:.4}).observe(tl)}})();
})();

// ---- sub pages: active underline, in-page tabs, side index, footer columns
(function(){var D=window.ECU||{},W=document.getElementById('wrap');if(!W)return;var pid=document.body.getAttribute('data-pid'),root=W.firstElementChild;
function qa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function sc(){return Math.min(1,document.documentElement.clientWidth/1920)}
function ul(){var hero=root.firstElementChild;if(!hero)return;var u=qa(':scope>div',hero).filter(function(d){return d.offsetHeight<=4&&d.offsetWidth<200&&getComputedStyle(d).position==='absolute'})[0];var a=qa('a',hero).filter(function(x){return /^(대학소개|입학안내|학부·학과|학사안내|학습지원|대학생활|뉴스센터)$/.test(x.textContent.trim())})[0];if(!u||!a)return;var S=sc(),r=a.getBoundingClientRect(),o=hero.getBoundingClientRect();u.style.top=Math.round((r.bottom-o.top)/S+8)+'px'}
if(pid){ul();addEventListener('load',ul)}
(function(){var y=null;try{y=sessionStorage.getItem('ecuTabY');if(y!==null)sessionStorage.removeItem('ecuTabY')}catch(e){}
 if(y!==null){var f=function(){scrollTo(0,+y)};f();addEventListener('load',f)}
 var T=D.tabs&&D.tabs[pid];if(!T)return;
 qa('[data-n="탭"]').forEach(function(row){var ks=qa(':scope>[data-n^="탭/"]',row);if(ks.length!==T.length)return;row.setAttribute('role','tablist');
  ks.forEach(function(k,i){var cur=T[i][1]===pid;k.classList.add(cur?'tbc':'tbl');k.setAttribute('role','tab');k.setAttribute('tabindex','0');k.setAttribute('aria-selected',cur?'true':'false');if(cur)return;
   var go=function(){if(!T[i][1]){if(D.toast)D.toast();return}try{sessionStorage.setItem('ecuTabY',String(scrollY))}catch(e){}location.href=T[i][1]+'.html'};k.addEventListener('click',go);k.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})})})})();
(function(){var toc=document.querySelector('[data-n="고정 목차"]');if(!toc)return;for(var e=toc.parentElement;e&&e!==W;e=e.parentElement){if(getComputedStyle(e).overflowY!=='visible')e.style.overflow='clip'}
 var items=qa('[data-n^="목차/"]',toc),main=toc.parentElement.querySelector('[data-n="주 영역"]')||document;
 var secs=items.map(function(it){var lab=it.getAttribute('data-n').slice(3);return qa('[data-n^="제목/"]',main).filter(function(h){return h.textContent.trim()===lab})[0]});
 function top(el){return el.getBoundingClientRect().top+scrollY}
 items.forEach(function(it,i){it.setAttribute('role','link');it.setAttribute('tabindex','0');var go=function(){if(secs[i])scrollTo({top:top(secs[i])-48*sc(),behavior:'smooth'})};it.addEventListener('click',go);it.addEventListener('keydown',function(e){if(e.key==='Enter')go()})});
 function spy(){var y=scrollY+200*sc(),k=0;secs.forEach(function(s,i){if(s&&top(s)<=y)k=i});items.forEach(function(it,i){it.classList.toggle('on',i===k);it.classList.toggle('off',i!==k)})}
 addEventListener('scroll',spy,{passive:true});addEventListener('load',spy);spy()})();
(function(){var ft=qa(':scope>div',root).filter(function(d){return /ALL RIGHTS RESERVED/.test(d.textContent)}).pop();if(!ft)return;qa('div',ft).forEach(function(d){var k=d.children;if(k.length<3||getComputedStyle(d).flexDirection!=='column')return;for(var i=0;i<k.length;i++)if(k[i].children.length)return;if(parseFloat(getComputedStyle(k[0]).fontSize)>parseFloat(getComputedStyle(k[1]).fontSize))k[0].style.marginBottom='8px'})})();
})();

// ---- pagination and department buttons
(function(){var D=window.ECU||{};function qa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
qa('[data-n="페이지 번호"]').forEach(function(pg){if(pg.closest('#mwrap'))return;qa('[data-n^="번호/"]',pg).slice(5).forEach(function(x){x.remove()});var nums=qa('[data-n^="번호/"]',pg),mv={f:pg.querySelector('[data-n="이동/처음"]'),p:pg.querySelector('[data-n="이동/이전"]'),n:pg.querySelector('[data-n="이동/다음"]'),l:pg.querySelector('[data-n="이동/끝"]')};if(nums.length<2)return;var on=nums[0].className,off=nums[1].className,ont=nums[0].firstElementChild.className,offt=nums[1].firstElementChild.className,cur=1,MAX=30;
 function draw(){var base=Math.floor((cur-1)/5)*5;nums.forEach(function(b,i){var v=base+i+1;b.firstElementChild.textContent=v;var s=v===cur;b.className=s?on:off;b.firstElementChild.className=s?ont:offt;b.classList.add('pgb');b.setAttribute('aria-current',s?'page':'false');b.style.visibility=v>MAX?'hidden':''});
  [['f',cur<=5],['p',cur<=1],['n',cur>=MAX],['l',base+5>=MAX]].forEach(function(x){var e=mv[x[0]];if(!e)return;e.classList.add('pgb');e.style.opacity=x[1]?.4:1;e.style.pointerEvents=x[1]?'none':'';e.setAttribute('aria-disabled',x[1]?'true':'false')})}
 nums.forEach(function(b,i){b.setAttribute('role','button');b.setAttribute('tabindex','0');b.addEventListener('click',function(){cur=+b.firstElementChild.textContent;draw()})});
 if(mv.f){mv.f.title='이전 5페이지';mv.f.addEventListener('click',function(){cur=Math.max(1,Math.floor((cur-1)/5)*5-4);draw()})}
 if(mv.p){mv.p.title='이전 페이지';mv.p.addEventListener('click',function(){cur=Math.max(1,cur-1);draw()})}
 if(mv.n){mv.n.title='다음 페이지';mv.n.addEventListener('click',function(){cur=Math.min(MAX,cur+1);draw()})}
 if(mv.l){mv.l.title='다음 5페이지';mv.l.addEventListener('click',function(){cur=Math.min(MAX,Math.floor((cur-1)/5)*5+6);draw()})}
 draw()});
var DP=D.depts||{};qa('[data-n^="학과/"]').forEach(function(b){var n=b.getAttribute('data-n').slice(3);if(!(n in DP))return;b.classList.add('dpb');b.setAttribute('role','link');b.setAttribute('tabindex','0');b.addEventListener('click',function(){if(DP[n])location.href=DP[n]+'.html';else if(D.toast)D.toast()})});
})();

// ---- links for every button-like element, footer fixes
(function(){var D=window.ECU||{},W=document.getElementById('wrap');if(!W)return;var root=W.firstElementChild,pid=document.body.getAttribute('data-pid')||'index';
function qa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function nav(f){D._h=Date.now();if(window.__dry){D._log=(D._log||[]).concat([f||'toast']);return}if(f==='back'){history.length>1?history.back():location.href='index.html';return}if(f)location.href=f+'.html';else if(D.toast)D.toast()}
var ft=qa(':scope>div',root).filter(function(d){return /ALL RIGHTS RESERVED/.test(d.textContent)}).pop();
if(ft)qa('div',ft).forEach(function(d){if(d.children.length)return;var x=d.textContent.trim();if(/^(YouTube|Instagram|Blog|Facebook)$/.test(x)){var p=d.parentElement;[d,p].forEach(function(e){e.style.width='auto';e.style.minWidth='0';e.style.overflow='visible';e.style.whiteSpace='nowrap';e.style.flexShrink='0'});if(p.parentElement)p.parentElement.style.flexWrap='wrap'}});
var BTN={'전형 일정 보기':'ADM-04','강의실 둘러보기':'LRN-01','장학 제도 보기':'ADM-07','등록금 안내':'ADM-06','대학 역사 보기':'ABT-06','연혁 보기':'ABT-05','샘플 강의 듣기':null,'홍보 영상 보기':'PR-05','입학 지원':'APP-01','원서 접수':'APP-01','원서 접수하기':'APP-01','지원하기':'APP-01','모집요강':'ADM-03','모집요강 보기':'ADM-03','입학 상담':'ADM-08','상담 신청':'ADM-08','채팅 상담':'ADM-08','기부 참여하기':'ABT-14','회원가입':'MEM-04','아이디 찾기':'MEM-02','비밀번호 재설정':'MEM-03','강의 듣기':'MY-03','수강신청':'MY-08','팔로우':'PR-08','검색':'COM-01','사이트맵':'COM-02','메인으로':'index','홈으로':'index','메인으로 이동':'index','목록':'back','목록으로':'back','이전 화면':'back','내 강의실':'MY-02','마이페이지':'MY-01','장학 신청':'MY-10','증명서 발급':'MY-11','등록금 납부':'MY-09','1:1 문의':'MY-13','로그인하기':'MEM-01','입학 지원하기':'APP-01','홍보 영상 보기':'PR-05','홍보 영상':'PR-05','학습 환경 살펴보기':'LRN-01','이전 화면으로':'back','취소':'back','성적 증명서 발급':'ACA-08'};
var SC={'전자도서관':'LRN-05','대학원':'EDU-02','증명서 발급':'ACA-08','평생교육원':'EDU-03','입학지원센터':'APP-01','학습 플랫폼(LMS)':'LRN-01','학생 통합시스템':'MY-01'};
var FT={'총장 인사말':'ABT-03','연혁':'ABT-05','조직도':'ABT-10','캠퍼스 안내':'ABT-11','모집요강':'ADM-03','전형 일정':'ADM-04','장학 제도':'ADM-07','입학 상담':'ADM-08','환경공학부':'EDU-01','기후에너지학부':'EDU-01','생태디자인학부':'EDU-01','지속가능사회학부':'EDU-01','학사일정':'ACA-01','수강 신청':'ACA-09','성적 · 졸업':'ACA-13','증명서 발급':'ACA-08','학습 플랫폼':'LRN-01','전자도서관':'LRN-05','원격 지원':'LRN-04','학습 코칭':'LRN-06','동아리':'LIF-08','봉사단':'LIF-05','지역 학습관':'ABT-13','학생 상담':'LRN-06','개인정보처리방침':'COM-04','사이트맵':'COM-02','찾아오시는 길':'ABT-11','YouTube':'PR-08','Instagram':'PR-08','Blog':'PR-08','Facebook':'PR-08','대학소개':'ABT-01','입학안내':'ADM-01','학부·학과':'EDU-01','학사안내':'ACA-01','학습지원':'LRN-01','대학생활':'LIF-01','이용약관':null,'이메일무단수집거부':null,'영상정보처리기기 운영방침':null};
var SEC=[['ECU 뉴스','PR-02'],['연구','EDU-04'],['학부·학과','EDU-01'],['ECU 역사','ABT-05'],['온라인 캠퍼스','LRN-01'],['ECU 피플','PR-04'],['행사','ACA-01'],['ECU SNS','PR-08'],['공지','PR-07'],['Focus','PR-02']];
var m=pid.match(/^(MEM|APP)-(\d+)$/),STEP=m?{p:m[1],n:+m[2],max:m[1]==='MEM'?8:7,min:m[1]==='MEM'?4:1}:null;
if(ft)qa('div',ft).forEach(function(d){if(!d.children.length&&(d.textContent.trim() in FT))d.classList.add('ftl')});
qa('[data-n^="바로가기/"]',root).forEach(function(c){if(!c.closest('#gnb'))c.classList.add('scard')});
qa('[data-n="게시판 목록"] [data-n="행"]',root).forEach(function(r){r.classList.add('brow')});
document.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;setTimeout(function(){if(Date.now()-(D._h||0)<120)return;
 if(t.closest('a[href],.lnb,#gnb,.pgb,.pga,.tbl,.tbc,.dpb,[data-n^="목차/"],[data-n="슬라이드 컨트롤"],#toast,.allnav'))return;
 var sq=t.closest('.sqb');if(sq){if(!sq.classList.contains('add'))return;var hd=sq.closest('[data-n="섹션 제목"]')||sq.parentElement,tx=hd?hd.textContent.trim():'';for(var i=0;i<SEC.length;i++)if(tx.indexOf(SEC[i][0])===0)return nav(SEC[i][1]);return nav(null)}
 var sc=t.closest('.scard');if(sc)return nav(SC[sc.getAttribute('data-n').slice(5)]||null);
 var f=t.closest('.ftl');if(f)return nav(FT[f.textContent.trim()]);
 var b=t.closest('[data-n^="버튼/"]');if(b){var lab=b.getAttribute('data-n').slice(3).trim(),x=b.textContent.trim();
  if(STEP){if(/^(다음|다음 단계|동의하고 계속|인증 완료|가입하기|제출|결제하기|저장하고 다음|최종 제출)/.test(x)&&STEP.n<STEP.max)return nav(STEP.p+'-0'+(STEP.n+1));if(/^(이전|이전 단계)/.test(x)&&STEP.n>STEP.min)return nav(STEP.p+'-0'+(STEP.n-1))}
  if(pid==='MEM-01'&&x==='로그인')return nav('MY-01');if(x==='로그인')return nav('MEM-01');
  return nav(x in BTN?BTN[x]:(BTN[lab]||null))}
 if(t.closest('.brow'))return nav('PR-07-1');
 var c=t.closest('[data-n^="카드/"],[data-n^="포커스/"],[data-n^="뉴스/"],[data-n^="피플/"]');if(c){if(/^PR-0[1245]$/.test(pid)||pid==='index')return nav('PR-07-1');return}
 var ph=t.closest('[data-n^="사진 카드/"],[data-n^="파일/"],[data-n="질문"],[data-n^="학습관/"],[data-n^="단계/"],[data-n^="선택/"],[data-n^="체크/"],[data-n="체크박스"]');if(ph)return;
},0)});
})();

(function(){Array.prototype.forEach.call(document.querySelectorAll('[data-n^="버튼/"]'),function(b){var c=getComputedStyle(b);if(c.backgroundColor==='rgb(255, 255, 255)'&&parseFloat(c.borderTopWidth)>0&&c.borderTopColor==='rgb(11, 31, 58)')b.classList.add('bol')})})();

// ---- real behaviour for things that look clickable (state tabs, choices, checks, questions)
(function(){var D=window.ECU||{},W=document.getElementById('wrap');if(!W)return;var pid=document.body.getAttribute('data-pid')||'index';
function qa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
if(/^PR-0[1245]$/.test(pid)||pid==='index')qa('[data-n^="카드/"]').forEach(function(c){if(!c.closest('#gnb'))c.classList.add('lcard')});
function isAct(t){var c=getComputedStyle(t),bg=c.backgroundColor;if(c.borderTopColor==='rgb(0, 168, 90)'&&parseFloat(c.borderTopWidth)>0)return true;if(bg!=='rgba(0, 0, 0, 0)'&&bg!=='rgb(255, 255, 255)')return true;if(c.borderBottomColor==='rgb(16, 24, 32)'&&parseFloat(c.borderBottomWidth)>0)return true;return false}
function groups(sel){var m=[],ps=[];qa(sel,W).forEach(function(t){if(t.closest('#gnb')||t.classList.contains('tbl')||t.classList.contains('tbc'))return;var p=t.parentElement,i=ps.indexOf(p);if(i<0){ps.push(p);m.push([]);i=ps.length-1}m[i].push(t)});return m}
function wire(items){if(items.length<2)return;var cnt={};items.forEach(function(t){cnt[t.className]=(cnt[t.className]||0)+1});var act=items.filter(function(t){return cnt[t.className]===1});act=act.length===1?act[0]:items.filter(isAct)[0];if(!act)return;var norm=items.filter(function(t){return t!==act})[0];
 var inner=function(t){return t.firstElementChild};var A=[act.className,inner(act)?inner(act).className:''],N=[norm.className,inner(norm)?inner(norm).className:''];
 items.forEach(function(t){t.style.cursor='pointer';t.addEventListener('click',function(){D._h=Date.now();var x=t.textContent.trim(),GO={'아이디 찾기':'MEM-02','비밀번호 재설정':'MEM-03'};if(GO[x]&&GO[x]!==pid){if(window.__dry){D._log=(D._log||[]).concat([GO[x]]);return}location.href=GO[x]+'.html';return}
  items.forEach(function(o){o.className=N[0];if(inner(o))inner(o).className=N[1]});t.className=A[0];if(inner(t))inner(t).className=A[1]})})}
groups('[data-n^="탭/"]').forEach(wire);groups('[data-n^="선택/"]').forEach(wire);
qa('[data-n^="체크/"]',W).forEach(function(c){c.addEventListener('click',function(){D._h=Date.now();c.classList.toggle('unchk')})});
qa('[data-n="질문"]',W).forEach(function(q){var a=q.nextElementSibling,has=a&&a.getAttribute('data-n')==='답변';if(!has)q.classList.add('shut');q.addEventListener('click',function(){D._h=Date.now();if(has){a.classList.toggle('hide');q.classList.toggle('shut')}else if(D.toast)D.toast('답변을 준비하고 있습니다.')})});
qa('[data-n="연도"] .sqb',W).forEach(function(b){b.addEventListener('click',function(){if(D.toast)D.toast()})});
})();

// ---- main page (PC): the same links the mobile main page has, so both behave alike
(function(){var D=window.ECU||{},W=document.getElementById('wrap');if(!W)return;var pid=document.body.getAttribute('data-pid')||'index';if(pid!=='index')return;var root=W.firstElementChild;
function qa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function q(s,r){return (r||document).querySelector(s)}
function N(s){return (s||'').replace(/[\u2060\s]+/g,'')}
function go(f){D._h=Date.now();if(window.__dry){D._log=(D._log||[]).concat([f||'toast']);return}if(f)location.href=f+'.html';else if(D.toast)D.toast()}
function on(sel,r,fn){r.addEventListener('click',function(e){var t=e.target.closest(sel);if(!t||!r.contains(t))return;if(e.target.closest('.sqb,[data-n^="탭/"],[data-n="섹션 제목"]'))return;D._h=Date.now();fn(t,e)})}
function S(n){return q('[data-n="'+n+'"]',root)}
function cur(sel){qa(sel,root).forEach(function(e){e.style.cursor='pointer'})}
var nw=S('뉴스·공지');if(nw){on('[data-n^="공지/"]',nw,function(){go('PR-07-1')});on('[data-n^="일정/"]',nw,function(){go('ACA-01')})}
var rs=S('연구·교육 성과');if(rs)on('[data-n="대표 연구"],[data-n="성과/1"],[data-n="성과/2"]',rs,function(){go('EDU-04')});
var dp=S('학부·학과');if(dp)on('[data-n="전체 학과 보기"]',dp,function(){go('EDU-01')});
var oc=S('온라인 캠퍼스');if(oc){var st='__0',GO={'__0':['LRN-01','LRN-06','ADM-07'],'oc2':['LRN-06','LRN-04','LRN-05'],'oc3':['LRN-07','MY-04','LRN-07']},MAP={'온라인캠퍼스':'__0','학습지원':'oc2','모바일앱':'oc3'};
 oc.addEventListener('click',function(e){var t=e.target.closest('[data-n="섹션 제목"] [data-n^="탭/"],[data-n="섹션 제목"] [data-n="타이틀"],[data-n="섹션 제목"] [data-n="선택 탭"]');if(t){var l=N(t.textContent);if(l in MAP)st=MAP[l]}},true);
 on('[data-n^="특징/"]',oc,function(t){var fs=qa('[data-n^="특징/"]',oc);go((GO[st]||GO.__0)[fs.indexOf(t)]||'LRN-01')});on('[data-n="학습 현황 카드"]',oc,function(){go('MY-03')})}
on('[data-n^="행사/"]',root,function(t){go(/입학설명회/.test(N(t.textContent))?'ADM-09':'LIF-09')});
var sn=S('SNS');if(sn){(function(){var body=q('[data-n="내용"]',sn),yt=q('[data-n="유튜브"]',sn),ig=q('[data-n="인스타그램"]',sn);if(!body||!yt||!ig)return;
 var U='https://images.unsplash.com/',bg=function(e){if(!e)return '';var i=e.querySelector('.phi');var b=getComputedStyle(i||e).backgroundImage;return b&&b!=='none'?b:getComputedStyle(e).backgroundImage},IG=qa('[data-n^="이미지/인스타"]',ig).map(bg);
 var XIG=['photo-1466629437334-b4f6603563c5','photo-1497435334941-8c899ee9e8e9','photo-1562007768-d8d528ab3eb4'].map(function(p){return 'url("'+U+p+'?w=440&h=440&fit=crop&q=80&fm=jpg")'});
 var NAVY='#101820',GRAY='#6B737D',GREEN='#008545',LINE='1px solid #E5E8EB';
 function el(t,c,x){var e=document.createElement(t);if(c)e.style.cssText=c;if(x!=null)e.textContent=x;return e}
 function link(e){e.style.cursor='pointer';e.addEventListener('click',function(ev){ev.stopPropagation();go('PR-08')})}
 function show2(e){e.style.display='';e.style.transform='';e.style.opacity='';return e}
 function accRow(src,a,b2,btn){var r=show2(src.cloneNode(true));var ls=qa('div',r).filter(function(x){return !x.children.length});ls.forEach(function(x){var t=N(x.textContent);if(/^Instagram/.test(t)&&a)x.textContent=a;else if(/^게시물/.test(t)&&b2)x.textContent=b2;else if(t==='팔로우'&&btn)x.textContent=btn});var f=q('[data-n="버튼/팔로우"]',r);if(f)link(f);return r}
 var acc=q('[data-n="계정"]',ig);
 function panel(k){IG=qa('[data-n^="이미지/인스타"]',ig).map(bg);var p=el('div','display:flex;gap:24px;width:100%;align-items:flex-start');
  if(k==='유튜브'){var v=show2(yt.cloneNode(true));v.style.flex='0 0 588px';link(v);p.appendChild(v);var L=el('div','flex:1 1 auto;min-width:0;display:flex;flex-direction:column');
   [['ECU 캠퍼스 투어: 지역 학습관 5곳 한 번에 보기','조회수 6,400회 · 2주 전 · 8:21',IG[2]],['재학생 인터뷰: 퇴근 후 한 시간의 공부','조회수 9,800회 · 1개월 전 · 5:37',IG[3]],['2027학년도 입학 설명회 다시 보기','조회수 3,100회 · 1개월 전 · 42:10',IG[4]]].forEach(function(d,i){var r=el('div','display:flex;gap:20px;align-items:center;padding:'+(i?20:0)+'px 0 20px;border-top:'+(i?LINE:'0'));
    r.appendChild(el('div','flex:0 0 200px;height:112px;border-radius:8px;background:'+d[2]+' center/cover no-repeat;background-color:#E5E8EB'));var t=el('div','flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:8px');t.appendChild(el('div','font-size:18px;font-weight:700;line-height:1.45;color:'+NAVY+';letter-spacing:-0.015em;word-break:keep-all',d[0]));t.appendChild(el('div','font-size:14px;line-height:1.5;color:'+GRAY,d[1]));r.appendChild(t);link(r);L.appendChild(r)});p.appendChild(L)}
  else if(k==='인스타그램'){var g=show2(ig.cloneNode(true));g.style.flex='0 0 588px';var gr=q('[data-n="그리드"]',g),c0=gr.children[0];XIG.forEach(function(u){var c=c0.cloneNode(true);var ph=c.querySelector('.phi');if(ph)ph.style.backgroundImage=u;else c.style.backgroundImage=u;gr.appendChild(c)});qa('[data-n^="이미지/인스타"],[data-n="그리드"]>div',g).forEach(link);var ga=q('[data-n="계정"]',g);if(ga)ga.remove();p.appendChild(g);
   var sd=el('div','flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:16px;background:#fff;border-radius:12px;padding:32px');sd.appendChild(el('div','font-size:24px;font-weight:700;color:'+NAVY,'@eco_cyber_univ'));sd.appendChild(el('div','font-size:16px;line-height:1.6;color:'+GRAY+';word-break:keep-all','캠퍼스와 지역 학습관의 하루, 재학생과 교수진의 이야기를 사진으로 전합니다.'));if(acc){var ar=accRow(acc);ar.style.width='100%';sd.appendChild(ar)}p.appendChild(sd)}
  else{p.style.flexDirection='column';var gr2=el('div','display:flex;gap:24px;width:100%');
   [['학습 팁','직장인 재학생이 알려 주는 주 10시간 공부 루틴','2026.11.28',IG[1]],['캠퍼스','부산 학습관 스터디룸, 이렇게 예약하세요','2026.11.20',IG[2]],['입학','편입학 준비생이 가장 많이 묻는 질문 7가지','2026.11.12',IG[3]],['연구','도시 습지 연구팀의 현장 조사 하루','2026.11.03',IG[4]]].forEach(function(d){var c=el('div','flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:16px');c.appendChild(el('div','width:100%;aspect-ratio:282/188;border-radius:12px;background:'+d[3]+' center/cover no-repeat;background-color:#E5E8EB'));var t=el('div','display:flex;flex-direction:column;gap:8px');t.appendChild(el('div','font-size:14px;font-weight:700;color:'+GREEN,d[0]));t.appendChild(el('div','font-size:18px;font-weight:700;line-height:1.45;color:'+NAVY+';letter-spacing:-0.015em;word-break:keep-all',d[1]));t.appendChild(el('div','font-size:14px;color:'+GRAY,d[2]));c.appendChild(t);link(c);gr2.appendChild(c)});p.appendChild(gr2);
   if(acc){var ab=accRow(acc,'Blog · blog.ecu.ac.kr','게시글 316 · 이웃 5,200','블로그 가기');ab.style.justifyContent='flex-start';ab.style.gap='32px';ab.style.width='auto';p.appendChild(ab)}}
  return p}
 var tt=q('[data-n="타이틀"]',sn),tc=tt?qa('div',tt).filter(function(x){return !x.children.length&&N(x.textContent)})[0]:null,pt=tt?q('[data-n="포인트"]',tt):null,tabs=qa('[data-n="섹션 제목"] [data-n^="탭/"]',sn),ST=null;
 function lf(t){return t.firstElementChild&&!t.firstElementChild.children.length?t.firstElementChild:t}
 function tabOn(el2){if(!tc||!tabs.length)return;if(!ST){var A=getComputedStyle(tc),B=getComputedStyle(lf(tabs[0]));ST={tc:A.color,ts:A.fontSize,gc:B.color,gs:B.fontSize}}qa('.mtpt',sn).forEach(function(x){x.remove()});
  if(!el2){tc.style.color='';tc.style.fontSize='';if(pt)pt.style.visibility='';tabs.forEach(function(t){var d=lf(t);d.style.color='';d.style.fontSize=''});return}
  tc.style.color=ST.gc;tc.style.fontSize=ST.gs;if(pt)pt.style.visibility='hidden';tabs.forEach(function(t){var d=lf(t);if(t===el2){d.style.color=ST.tc;d.style.fontSize=ST.ts;if(pt){var c=pt.cloneNode(true);c.classList.add('mtpt');c.style.visibility='';t.style.display='flex';t.style.alignItems='flex-start';t.style.gap='4px';t.insertBefore(c,t.firstChild)}}else{d.style.color='';d.style.fontSize=''}})}
 var ORDER=['__0','유튜브','인스타그램','블로그'],cur='__0',P={},home=[].slice.call(body.children);body.style.overflow='hidden';
 function show(k,e2){if(k===cur)return;var dir=ORDER.indexOf(k)>ORDER.indexOf(cur)?1:-1;cur=k;[].slice.call(body.children).forEach(function(c){c.style.display='none'});var tg;
  if(k==='__0'){home.forEach(function(c){c.style.display=''});tg=home}else{var t=P[k]||(P[k]=panel(k));if(t.parentNode!==body)body.appendChild(t);t.style.display='flex';tg=[t]}
  tabOn(e2);tg.forEach(function(x){x.style.transition='';x.style.transform='';x.style.opacity='';if(x.animate)x.animate([{transform:'translateX('+(dir*60)+'px)',opacity:0},{transform:'translateX(0)',opacity:1}],{duration:400,easing:'cubic-bezier(.2,.7,.2,1)'})})}
 tabs.forEach(function(t){t.style.cursor='pointer';t.addEventListener('click',function(e){e.stopPropagation();D._h=Date.now();show(N(t.textContent),t)})});
 if(tt){tt.style.cursor='pointer';tt.addEventListener('click',function(e){e.stopPropagation();D._h=Date.now();show('__0',null)})}
 on('[data-n="유튜브"],[data-n^="이미지/인스타"]',sn,function(){go('PR-08')})})()}
cur('[data-n^="공지/"],[data-n^="일정/"],[data-n="대표 연구"],[data-n="성과/1"],[data-n="성과/2"],[data-n="전체 학과 보기"],[data-n^="특징/"],[data-n="학습 현황 카드"],[data-n^="행사/"],[data-n="유튜브"],[data-n^="이미지/인스타"]');
})();

// ---- every school logo (header and footer, PC and mobile) goes to the main page
(function(){var D=window.ECU||{};function go(){D._h=Date.now();if(window.__dry){D._log=(D._log||[]).concat(['index']);return}location.href='index.html'}
 function wire(){['wrap','mwrap'].forEach(function(id){var R=document.getElementById(id);if(!R)return;
  [].slice.call(R.querySelectorAll('div')).forEach(function(d){if(d._logo)return;var t=(d.innerText||d.textContent||'').replace(/\s+/g,'');if(!/^환경사이버대학교(ECOCYBERUNIVERSITY)?$/.test(t))return;if(d.querySelectorAll('img,svg').length!==1)return;var bb=d.getBoundingClientRect();if(bb.width>420)return;
   var p=d.parentElement;if(p&&p._logo)return;var pt=p?(p.innerText||'').replace(/\s+/g,''):'';if(p&&/^환경사이버대학교(ECOCYBERUNIVERSITY)?$/.test(pt)&&p.querySelectorAll('img,svg').length===1&&p.getBoundingClientRect().width<=420)return;
   d._logo=1;d.style.cursor='pointer';d.setAttribute('role','link');d.setAttribute('aria-label','환경사이버대학교 메인으로');d.setAttribute('tabindex','0');
   d.addEventListener('click',function(e){e.stopPropagation();go()},true);d.addEventListener('keydown',function(e){if(e.key==='Enter')go()})})})}
 wire();addEventListener('load',wire);setTimeout(wire,800)})();
