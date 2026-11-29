(function(){
var css=`
.sm-splash,.sm-hero,.sm-float,.sm-nav nav{display:none!important}
.sm .sm-nav{flex-wrap:wrap;row-gap:8px;padding:8px 12px 10px;transition:box-shadow .3s}
.sm .sm-nav.sc{box-shadow:0 4px 18px rgba(0,0,0,.10)}
.sm .sm-nav .sm-brand img{height:34px!important;width:auto!important}
.sm .sm-brand-name{font-size:17px}
.hd-sp{flex:1}
.hd-b{width:42px;height:42px;border-radius:50%;border:0;background:#fff4e3;color:#c25f00;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:transform .15s,background .2s;flex:none}
.hd-b:active{transform:scale(.9)}
.hd-s{flex-basis:100%;order:5;position:relative}
.hd-s input{width:100%;height:44px;border-radius:999px;border:1.5px solid #e6d3bb;background:#fff;padding:0 46px 0 16px;font-family:inherit;font-size:15px;color:#1a1a1a;transition:border-color .2s,box-shadow .2s}
.hd-s input:focus{outline:0;border-color:#f58a07;box-shadow:0 0 0 3px rgba(245,138,7,.18)}
.hd-s svg{position:absolute;right:14px;top:11px;color:#c25f00;pointer-events:none}
.hb{position:relative;margin:12px 12px 0;height:190px;border-radius:18px;overflow:hidden;background:#fff6ec;touch-action:pan-y}
.hb-s{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .7s ease,visibility .7s}
.hb-s.on{opacity:1;visibility:visible}
.hb-s img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.08);transition:transform 6s ease-out}
.hb-s.on img{transform:scale(1)}
.hb-s::after{content:"";position:absolute;inset:0;background:linear-gradient(270deg,rgba(194,95,0,.92) 0%,rgba(245,138,7,.6) 55%,rgba(245,138,7,0) 100%)}
.hb-t{position:absolute;z-index:2;right:18px;top:0;bottom:0;width:62%;display:flex;flex-direction:column;justify-content:center;gap:4px;color:#fff;opacity:0;transform:translateX(24px);transition:all .7s .25s}
.hb-s.on .hb-t{opacity:1;transform:none}
.hb-t b{font-size:25px;line-height:1.25;font-weight:800}
.hb-t span{font-size:14px;opacity:.95}
.hb-t a{margin-top:8px;align-self:flex-start;background:#fff;color:#c25f00!important;font-weight:800;font-size:13px;padding:7px 16px;border-radius:999px}
.hb-d{position:absolute;z-index:3;bottom:8px;left:0;right:0;display:flex;justify-content:center;gap:6px}
.hb-d i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.6);transition:all .3s;cursor:pointer}
.hb-d i.on{width:20px;border-radius:4px;background:#fff}
.hb-a{position:absolute;z-index:3;top:50%;margin-top:-17px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.85);color:#c25f00;font-size:18px;cursor:pointer}
.hb-a{display:none}@media (min-width:768px){.hb-a{display:block}}.hb-a.p{right:8px}.hb-a.n{left:8px}
.hc{display:flex;gap:14px;overflow-x:auto;padding:16px 14px 6px;scrollbar-width:none}
.hc::-webkit-scrollbar{display:none}
.hc a{flex:none;width:76px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:13px;font-weight:600;line-height:1.3;cursor:pointer;opacity:0;animation:hup .5s ease forwards}
.hc a i,.ht i{width:64px;height:64px;border-radius:50%;background:#fff4e3;border:1.5px solid #f3d3a6;display:flex;align-items:center;justify-content:center;color:#c25f00;transition:transform .2s,background .2s}
.hc a:active i{transform:scale(.92);background:#ffe6c4}
@keyframes hup{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.ht-w{padding:16px 14px 4px}
var css=`
.sm-splash,.sm-hero,.sm-float,.sm-nav nav{display:none!important}
.sm .sm-nav{flex-wrap:wrap;row-gap:8px;padding:8px 12px 10px;transition:box-shadow .3s}
.sm .sm-nav.sc{box-shadow:0 4px 18px rgba(0,0,0,.10)}
.sm .sm-nav .sm-brand img{height:34px!important;width:auto!important}
.sm .sm-brand-name{font-size:17px}
.hd-sp{flex:1}
.hd-b{width:42px;height:42px;border-radius:50%;border:0;background:#fff4e3;color:#c25f00;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:transform .15s,background .2s;flex:none}
.hd-b:active{transform:scale(.9)}
.hd-s{flex-basis:100%;order:5;position:relative}
.hd-s input{width:100%;height:44px;border-radius:999px;border:1.5px solid #e6d3bb;background:#fff;padding:0 46px 0 16px;font-family:inherit;font-size:15px;color:#1a1a1a;transition:border-color .2s,box-shadow .2s}
.hd-s input:focus{outline:0;border-color:#f58a07;box-shadow:0 0 0 3px rgba(245,138,7,.18)}
.hd-s svg{position:absolute;right:14px;top:11px;color:#c25f00;pointer-events:none}
.hb{position:relative;margin:12px 12px 0;height:190px;border-radius:18px;overflow:hidden;background:#fff6ec;touch-action:pan-y}
.hb-s{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .7s ease,visibility .7s}
.hb-s.on{opacity:1;visibility:visible}
.hb-s img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.08);transition:transform 6s ease-out}
.hb-s.on img{transform:scale(1)}
.hb-s::after{content:"";position:absolute;inset:0;background:linear-gradient(270deg,rgba(194,95,0,.92) 0%,rgba(245,138,7,.6) 55%,rgba(245,138,7,0) 100%)}
.hb-t{position:absolute;z-index:2;right:18px;top:0;bottom:0;width:62%;display:flex;flex-direction:column;justify-content:center;gap:4px;color:#fff;opacity:0;transform:translateX(24px);transition:all .7s .25s}
.hb-s.on .hb-t{opacity:1;transform:none}
.hb-t b{font-size:25px;line-height:1.25;font-weight:800}
.hb-t span{font-size:14px;opacity:.95}
.hb-t a{margin-top:8px;align-self:flex-start;background:#fff;color:#c25f00!important;font-weight:800;font-size:13px;padding:7px 16px;border-radius:999px}
.hb-d{position:absolute;z-index:3;bottom:8px;left:0;right:0;display:flex;justify-content:center;gap:6px}
.hb-d i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.6);transition:all .3s;cursor:pointer}
.hb-d i.on{width:20px;border-radius:4px;background:#fff}
.hb-a{position:absolute;z-index:3;top:50%;margin-top:-17px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.85);color:#c25f00;font-size:18px;cursor:pointer}
.hb-a{display:none}@media (min-width:768px){.hb-a{display:block}}.hb-a.p{right:8px}.hb-a.n{left:8px}
.hc{display:flex;gap:14px;overflow-x:auto;padding:16px 14px 6px;scrollbar-width:none}
.hc::-webkit-scrollbar{display:none}
.hc a{flex:none;width:76px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:13px;font-weight:600;line-height:1.3;cursor:pointer;opacity:0;animation:hup .5s ease forwards}
.hc a i,.ht i{width:64px;height:64px;border-radius:50%;background:#fff4e3;border:1.5px solid #f3d3a6;display:flex;align-items:center;justify-content:center;color:#c25f00;transition:transform .2s,background .2s}
.hc a:active i{transform:scale(.92);background:#ffe6c4}
@keyframes hup{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.ht-w{padding:16px 14px 4px}
.ht-w h2{font-size:20px;margin:0 0 10px}
.ht-g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.ht{background:#fff;border:1px solid #eee3d6;border-radius:14px;padding:12px 6px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;transition:transform .2s,box-shadow .2s,border-color .2s}
.ht:active{transform:scale(.95)}
.ht:hover{border-color:#f58a07;box-shadow:0 6px 18px rgba(245,138,7,.18)}
.ht i{width:50px;height:50px;border-radius:12px}
.ht b{font-size:13px;line-height:1.3}
.ht span{font-size:11.5px;color:#5f574d}
.hn{position:fixed;z-index:60;left:0;right:0;bottom:0;background:#fff;border-top:1px solid #eee3d6;display:flex;box-shadow:0 -4px 18px rgba(0,0,0,.08);padding-bottom:env(safe-area-inset-bottom)}
.hn a{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 0 7px;font-size:12px;font-weight:600;color:#5f574d;cursor:pointer;position:relative;transition:color .2s}
.hn a.on{color:#c25f00}
.hn a.on::before{content:"";position:absolute;top:0;width:28px;height:3px;border-radius:0 0 3px 3px;background:#f58a07}
.hn a:active svg{transform:scale(.85)}
.hn svg{transition:transform .15s}
.sm{padding-bottom:70px}
.sm-card,.sm-visit,.sm-section[id],.sm-gt{scroll-margin-top:116px}
.hm-o{position:fixed;inset:0;z-index:80;background:rgba(0,0,0,.4);opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s}
.hm-o.on{opacity:1;visibility:visible}
.hm-p{position:absolute;top:0;bottom:0;left:0;width:78%;max-width:320px;background:#fff;padding:18px;display:flex;flex-direction:column;gap:4px;transform:translateX(-100%);transition:transform .32s ease}
.hm-o.on .hm-p{transform:none}
.hm-p b{font-size:18px;margin-bottom:8px;color:#c25f00}
.hm-p a{padding:13px 8px;border-bottom:1px solid #f0e6d9;font-weight:600;cursor:pointer}
.hs-none{display:none;text-align:center;color:#5f574d;padding:20px}
@media (min-width:768px){.hb{height:300px;max-width:1060px;margin-inline:auto}.hb-t b{font-size:38px}.hc,.ht-w{max-width:1060px;margin-inline:auto}.ht-g{grid-template-columns:repeat(5,1fr)}}
@media (prefers-reduced-motion:reduce){.hb-s,.hb-s img,.hb-t,.hc a,.hm-p{transition:none!important;animation:none!important;opacity:1}.hb-s:not(.on){opacity:0}}
`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var ic={
 search:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
 menu:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
 call:'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.250.2 2.450.6 3.600a1 1 0 0 1-.25 1z"/></svg>',
 home:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
 bed:'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/></svg>',
 fac:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 21V10l6 4V10l6 4V6h3v15z"/></svg>',
 wa:'<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.200 14.100c-.2.600-1.300 1.200-1.800 1.200-.5.100-1 .2-3.300-.7-2.800-1.100-4.600-4-4.700-4.200-.1-.2-1.100-1.500-1.100-2.800s.7-2 1-2.300c.3-.2.600-.2.800-.2h.5c.2 0 .4 0 .6.500l.9 2.100c.1.200.1.400 0 .5l-.4.600c-.1.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.100 1 2.100 1.300 2.400 1.500.3.100.5.100.6-.1l.8-1c.2-.3.400-.2.600-.1l2 1c.3.100.5.200.5.300.1.100.1.600-.1 1.200z"/></svg>'
};
var main=$('main'),nav=$('.sm-nav');
var photos=[];
['.sm-hero-photo img','.sm-gallery img'].forEach(function(s){$$(s).forEach(function(i){photos.push(i.src)})});
var logoSrc=$('.sm-brand img').src;
// header
var brand=$('.sm-brand');
var bar=document.createElement('div');bar.className='hd-sp';
var call=document.createElement('a');call.className='hd-b';call.href='tel:+201020983644';call.setAttribute('aria-label','اتصل');call.innerHTML=ic.call;
var mb=document.createElement('button');mb.className='hd-b';mb.setAttribute('aria-label','القائمة');mb.innerHTML=ic.menu;
var sw=document.createElement('div');sw.className='hd-s';sw.innerHTML='<input type="search" id="hs" placeholder="ما الذي تبحث عنه؟ مثلا: بوكيت، ريبوند" autocomplete="off">'+ic.search;
nav.appendChild(bar);nav.appendChild(call);nav.appendChild(mb);nav.appendChild(sw);
window.addEventListener('scroll',function(){nav.classList.toggle('sc',window.scrollY>4)},{passive:true});
// banner
var S=[
 {t:'مصنع سوبر ماتريس',s:'مراتب من مصنعنا في القليوبية',b:'شوف الموديلات',img:photos[0],go:'models'},
 {t:'شحن مجاني',s:'من خلال شركة شحن',b:'اطلب على واتساب',img:photos[2]||photos[1],wa:1},
 {t:'ضمان 10 سنوات',s:'وتسجله أونلاين',b:'تفعيل الضمان',img:photos[1],view:'warranty'}
];
var hb=document.createElement('section');hb.className='hb';
hb.innerHTML=S.map(function(x,i){return '<div class="hb-s'+(i?'':' on')+'"><img src="'+x.img+'" alt=""><div class="hb-t"><b>'+x.t+'</b><span>'+x.s+'</span><a data-i="'+i+'">'+x.b+'</a></div></div>'}).join('')+'<button class="hb-a p" aria-label="السابق">›</button><button class="hb-a n" aria-label="التالي">‹</button><div class="hb-d">'+S.map(function(_,i){return '<i data-d="'+i+'"'+(i?'':' class="on"')+'></i>'}).join('')+'</div>';
// categories
function gt(sec,txt){var s=document.getElementById(sec);return s&&$$('.sm-gt',s).filter(function(h){return h.textContent.trim()===txt})[0]}
var cats=[['المراتب','models',null,'models'],['مستلزمات الراحة','comfort',null],['سوست متصلة','models','سوست متصلة'],['سوست منفصلة (بوكيت)','models','سوست منفصلة (بوكيت)'],['ريبوند','models','ريبوند'],['ماستر سليب','master',null]];
var hc=document.createElement('div');hc.className='hc';
hc.innerHTML=cats.map(function(c,i){return '<a data-c="'+i+'" style="animation-delay:'+(.1+i*.08)+'s"><i>'+ic.bed+'</i>'+c[0]+'</a>'}).join('');
// tiles
var all=[];
function collect(gs,sec){gs.forEach(function(g){g.lines.forEach(function(l){var m=Math.min.apply(null,l.variants.map(function(v){return v.p[0]}));all.push({n:l.name,p:m})})})}
collect(superGroups);collect(masterGroups);
var tw=document.createElement('section');tw.className='ht-w';
tw.innerHTML='<h2>كل الموديلات</h2><div class="ht-g">'+all.map(function(x,i){return '<a class="ht" data-m="'+x.n+'"><i>'+ic.bed+'</i><b>'+x.n+'</b><span>تبدأ من <bdi>'+fmt(x.p)+'</bdi> جنيه</span></a>'}).join('')+'</div>';
var home=$('#v-home');home.insertBefore(tw,home.firstChild);home.insertBefore(hc,home.firstChild);home.insertBefore(hb,home.firstChild);
var strip=$('.sm-strip');if(strip)tw.insertAdjacentElement('beforebegin',strip);
var vis=$('.sm-visit');if(vis)vis.id='factory';

var cm=document.createElement('section');cm.className='sm-section';cm.id='comfort';
cm.innerHTML='<h2>مستلزمات الراحة</h2><p class="sm-lead">كل اللي محتاجه مع المرتبة.</p><div class="ht-g">'+['مخدات فايبر','ميموري فوم','مراتب تطرية','كفرات','ملايات'].map(function(n){return '<div class="ht" style="cursor:default"><i>'+ic.bed+'</i><b>'+n+'</b><span class="cm-ph">مكان محجوز: التفاصيل والسعر</span></div>'}).join('')+'</div>';
var cmst=document.createElement('style');cmst.textContent='.cm-ph{border:1px dashed #f0b45c;background:#fff4e3;color:#7a4a00!important;border-radius:8px;padding:2px 6px;font-size:11px!important}';document.head.appendChild(cmst);
var cmm=document.getElementById('cat-master');cmm.insertAdjacentElement('afterend',cm);
// slider logic
var cur=0,slides=$$('.hb-s'),dots=$$('.hb-d i'),tm;
function show(n){cur=(n+S.length)%S.length;slides.forEach(function(s,i){s.classList.toggle('on',i===cur)});dots.forEach(function(d,i){d.classList.toggle('on',i===cur)})}
function auto(){clearInterval(tm);tm=setInterval(function(){show(cur+1)},4500)}
$('.hb-a.n').onclick=function(){show(cur+1);auto()};$('.hb-a.p').onclick=function(){show(cur-1);auto()};
dots.forEach(function(d){d.onclick=function(){show(+d.dataset.d);auto()}});
var x0=null;hb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
hb.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40){show(cur+(d>0?-1:1));auto()}x0=null});
auto();
$$('.hb-t a').forEach(function(a){a.onclick=function(){var x=S[+a.dataset.i];if(x.wa)window.open('https://wa.me/201020983644','_blank');else if(x.view)go(x.view);else scrollTo2('models')}});
function scrollTo2(id){go('home',id)}
// bottom nav
var hn=document.createElement('nav');hn.className='hn';
hn.innerHTML='<a data-k="home" class="on">'+ic.home+'الرئيسية</a><a data-k="models"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>الموديلات</a><a data-k="search">'+ic.search+'بحث</a><a data-k="factory">'+ic.fac+'المصنع</a><a data-k="wa" style="color:#16a34a">'+ic.wa+'واتساب</a>';
$('.sm').appendChild(hn);
function act(k){$$('a',hn).forEach(function(a){a.classList.toggle('on',a.dataset.k===k)})}
$$('a',hn).forEach(function(a){a.onclick=function(){var k=a.dataset.k;
 if(k==='wa'){window.open('https://wa.me/201020983644','_blank');return}
 act(k);
 if(k==='home'){go('home');window.scrollTo({top:0,behavior:'smooth'})}
 else if(k==='search'){go('home');window.scrollTo({top:0,behavior:'smooth'});setTimeout(function(){$('#hs').focus()},350)}
 else go('home',k)}});
// categories + tiles actions
$$('.hc a').forEach(function(a){a.onclick=function(){var c=cats[+a.dataset.c];var el=c[2]?gt(c[1],c[2]):document.getElementById(c[1]);go('home');(el||document.getElementById('models')).scrollIntoView({behavior:'smooth'});act('models')}});
$$('.ht').forEach(function(t){t.onclick=function(){var h=$$('.sm-card h3').filter(function(h){return h.textContent.trim()===t.dataset.m})[0];go('home');if(h){h.closest('.sm-card').scrollIntoView({behavior:'smooth'});act('models')}}});
// menu
var mo=document.createElement('div');mo.className='hm-o';
var items=[['المراتب','home','models'],['مستلزمات الراحة','home','comfort'],['أسئلة','home','faq'],['من نحن','about'],['آراء العملاء','home','reviews'],['للتجار','dealers'],['تفعيل الضمان','warranty'],['موقع المصنع','home','factory']];
mo.innerHTML='<div class="hm-p"><b>سوبر ماتريس</b>'+items.map(function(x,i){return '<a data-x="'+i+'">'+x[0]+'</a>'}).join('')+'</div>';
$('.sm').appendChild(mo);
mb.onclick=function(){mo.classList.add('on')};
mo.onclick=function(e){if(e.target===mo)mo.classList.remove('on')};
$$('.hm-p a').forEach(function(a){a.onclick=function(){var x=items[+a.dataset.x];mo.classList.remove('on');go(x[1]==='home'?'home':x[1],x[2])}});
// search
var none=document.createElement('p');none.className='hs-none';none.textContent='مفيش موديل بالاسم ده. جرّب كلمة تانية.';
var ms=document.getElementById('models');ms.insertBefore(none,ms.children[2]||null);
$('#hs').addEventListener('input',function(){
 var q=this.value.trim(),n=0;
 $$('.sm-card').forEach(function(c){var ok=!q||c.querySelector('h3').textContent.indexOf(q)>-1||(c.closest('.sm-lines').previousSibling&&c.closest('.sm-lines').previousSibling.textContent.indexOf(q)>-1);c.style.display=ok?'':'none';if(ok)n++});
 $$('.sm-lines').forEach(function(l){var v=$$('.sm-card',l).some(function(c){return c.style.display!=='none'});l.style.display=v?'':'none';if(l.previousSibling&&l.previousSibling.classList)l.previousSibling.style.display=v?'':'none'});
 none.style.display=(q&&!n)?'block':'none';
 if(q){go('home');var t=document.getElementById('models');window.scrollTo({top:t.getBoundingClientRect().top+scrollY-112,behavior:'smooth'})}
});
})();
