/* ============================================================
   مقارنة المراتب — تختار 2 أو 3 موديلات وتشوفهم جنب بعض
   كل البيانات من data.js. أي مواصفة مش موجودة في البيانات بتطلع «—»
   ومفيش أي مواصفة بتتكتب من غير مصدر.
   ============================================================ */
(function(){
  var D=window.SM_DATA;
  if(!D||!D.groups)return;
  var SIZES=(D.sizes||[]).slice();
  var LENS=[190,195,200];
  var MAX=3, KEY='sm-cmp';
  var WA=(window.SM_CONFIG&&window.SM_CONFIG.wa)||(window.SM_SETTINGS&&window.SM_SETTINGS.wa)||'201020983644';

  /* ---------- الموديلات بنفس ترتيب الكروت ---------- */
  var CAT=[];
  [['super','سوبر ماتريس'],['master','ماستر سليب']].forEach(function(p){
    (D.groups[p[0]]||[]).forEach(function(g){
      (g.lines||[]).forEach(function(l){CAT.push({name:l.name,group:g.title,brand:p[1],line:l})});
    });
  });
  function byName(n){for(var i=0;i<CAT.length;i++){if(CAT[i].name===n)return CAT[i]}return null}

  /* ---------- الصور بنفس خريطة الكروت ---------- */
  var PHOTO={'سوست متصلة':'img/photo-mattress.jpg','سوست منفصلة (بوكيت)':'img/photo-fabric.jpg','ريبوند':'img/photo-delivery.jpg'};
  var PKEY={'سوست متصلة':'ph-mattress','سوست منفصلة (بوكيت)':'ph-fabric','ريبوند':'ph-delivery'};
  function photo(g){var P=D.photos||{};return P[PKEY[g]]||PHOTO[g]||'img/photo-mattress.jpg'}

  /* ---------- مواصفات موجودة في نصوص الموقع نفسها ----------
     مفيش موديل هنا؟ معناه إن المواصفة مش متوفرة عندنا، وبتطلع «—»  */
  var SPEC={
    'ميديك ريبوند':{layers:'من غير سوست، ريبوند وطبقات إسفنج',firm:'من المتوسطة للعالية',best:'الأوزان فوق 100 كيلو'},
    'بوكيت سوبر بالقطن':{layers:'سوست بوكيت كل واحدة في جيب لوحدها، وطبقات قطن مصري وإسفنج ناعم'}
  };

  /* ---------- أدوات ---------- */
  function heights(m){var a=[];(m.line.variants||[]).forEach(function(v){if(a.indexOf(v.h)<0)a.push(v.h)});a.sort(function(x,y){return x-y});return a}
  function range(m){
    var lo=null,hi=null;
    (m.line.variants||[]).forEach(function(v){
      (v.p||[]).forEach(function(p){
        if(typeof p!=='number')return;
        if(lo===null||p<lo)lo=p;
        if(hi===null||p>hi)hi=p;
      });
    });
    return {lo:lo,hi:hi};
  }
  function priceAt(m,w){
    var i=SIZES.indexOf(w);if(i<0)return null;
    var b=null;
    (m.line.variants||[]).forEach(function(v){var p=(v.p||[])[i];if(typeof p==='number'&&(b===null||p<b))b=p});
    return b;
  }
  function fmt(n){return Number(n).toLocaleString('en-US')}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function num(n){return '<bdi>'+n+'</bdi>'}
  function curW(){return typeof window.SM_getWidth==='function'?window.SM_getWidth():null}
  function waLink(name,w){
    var t=w?('أهلا، عايز أعرف سعر مرتبة '+name+' مقاس '+w+' سم'):('أهلا، عايز أسأل على مرتبة '+name+' من سوبر ماتريس');
    return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
  }
  var DASH='<span class="cmp-dash" title="المواصفة دي مش متوفرة عندنا للموديل ده">—</span>';

  /* ---------- الاختيار ---------- */
  var SEL=[];
  try{
    var raw=JSON.parse(localStorage.getItem(KEY)||'[]');
    if(raw&&raw.length)raw.forEach(function(n){if(byName(n)&&SEL.indexOf(n)<0&&SEL.length<MAX)SEL.push(n)});
  }catch(e){}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(SEL))}catch(e){}}
  function has(n){return SEL.indexOf(n)>-1}

  /* ---------- أزرار «أضف للمقارنة» على الكروت ---------- */
  var IC_PLUS='<svg class="cmp-ic-plus" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  var IC_OK='<svg class="cmp-ic-check" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5 11-11"/></svg>';

  function label(b,on){
    var name=b.dataset.m||'';
    var st=on?'1':'0';
    if(b.dataset.on===st)return; /* مفيش تغيير: مانلمسش الـDOM تاني */
    b.dataset.on=st;
    b.innerHTML=on?(IC_OK+'<span>متحدد للمقارنة</span>'):(IC_PLUS+'<span>أضف للمقارنة</span>');
    b.classList.toggle('on',on);
    b.setAttribute('aria-pressed',on?'true':'false');
    b.setAttribute('aria-label',(on?'شيل ':'أضف ')+name+(on?' من المقارنة':'للمقارنة'));
  }
  function syncBtns(){
    [].forEach.call(document.querySelectorAll('.cmp-add'),function(b){
      if(!byName(b.dataset.m||''))return;
      label(b,has(b.dataset.m));
    });
    paintTray();
  }
  function hookCards(){
    var added=0;
    [].forEach.call(document.querySelectorAll('.card[data-model]'),function(c){
      if(c.querySelector('.cmp-add'))return;
      var name=c.getAttribute('data-model');
      if(!byName(name))return;
      var body=c.querySelector('.card-body');
      if(!body)return;
      var b=document.createElement('button');
      b.type='button';b.className='cmp-add';b.dataset.m=name;
      var sub=body.querySelector('.card-sub');
      if(sub)sub.insertAdjacentElement('afterend',b);else body.insertBefore(b,body.firstChild);
      added++;
    });
    if(added)syncBtns();
    return added;
  }
  /* زرار على صفحة الموديل نفسها */
  function hookModelPage(){
    var v=document.getElementById('v-model');
    if(!v)return;
    var h1=v.querySelector('h1');
    if(!h1)return;
    var name=(h1.textContent||'').trim();
    var old=v.querySelector('.cmp-add-page');
    if(!byName(name)){if(old)old.remove();return}
    if(old&&old.dataset.m===name){label(old,has(name));return}
    if(old)old.remove();
    var b=document.createElement('button');
    b.type='button';b.className='cmp-add cmp-add-page';b.dataset.m=name;
    var lead=v.querySelector('.sm-lead');
    (lead||h1).insertAdjacentElement('afterend',b);
    label(b,has(name));
  }

  /* ---------- الشريط العائم ---------- */
  var tray=document.createElement('div');
  tray.className='cmp-tray';
  tray.id='cmpTray';
  tray.innerHTML='<div class="cmp-tray-in">'
    +'<span class="cmp-tray-t" id="cmpTrayT"></span>'
    +'<button type="button" class="cmp-go" id="cmpGo">قارن</button>'
    +'<button type="button" class="cmp-clear" id="cmpClear" aria-label="امسح المقارنة">×</button>'
    +'</div>';
  document.body.appendChild(tray);

  var trayT=document.getElementById('cmpTrayT'),trayGo=document.getElementById('cmpGo');
  function setText(el,txt){if(el&&el.textContent!==txt)el.textContent=txt}
  function setHtml(el,html){if(el&&el.innerHTML!==html)el.innerHTML=html}
  function paintTray(){
    var n=SEL.length;
    setText(document.getElementById('cmpN'),n+'/'+MAX);
    document.body.classList.toggle('cmp-on',n>0);
    tray.classList.toggle('on',n>0);
    if(!n)return;
    var names=SEL.join('، ');
    setHtml(trayT,'<b>'+num(n)+'</b> من '+num(MAX)+' · '+esc(names));
    trayGo.disabled=n<2;
    trayGo.setAttribute('aria-disabled',n<2?'true':'false');
  }
  function toggle(name){
    var i=SEL.indexOf(name);
    if(i>-1)SEL.splice(i,1);
    else{
      if(SEL.length>=MAX){nudge();return}
      SEL.push(name);
    }
    save();syncBtns();
    if(sheet.classList.contains('on'))paintSheet();
  }
  function nudge(){
    var old=trayT.innerHTML;
    trayT.innerHTML='<b>'+num(MAX)+'</b> مراتب كفاية للمقارنة. شيل واحدة الأول.';
    tray.classList.add('cmp-shake');
    setTimeout(function(){trayT.innerHTML=old;tray.classList.remove('cmp-shake')},2200);
  }

  /* ---------- ورقة المقارنة ---------- */
  var sheet=document.createElement('div');
  sheet.className='cmp-sheet';
  sheet.id='cmpSheet';
  sheet.setAttribute('role','dialog');
  sheet.setAttribute('aria-modal','true');
  sheet.setAttribute('aria-labelledby','cmpTitle');
  sheet.innerHTML='<div class="cmp-sheet-top"><div class="cmp-top-in">'
    +'<div><b id="cmpTitle">مقارنة المراتب</b><span id="cmpSub">مرتبتين أو 3 جنب بعض، بكل المواصفات اللي عندنا</span></div>'
    +'<button type="button" class="cmp-x" id="cmpClose" aria-label="اقفل المقارنة">×</button>'
    +'</div></div><div class="cmp-scroll" id="cmpScroll"></div><div class="cmp-sheet-foot" id="cmpFoot" hidden></div>';
  document.body.appendChild(sheet);
  var scroller=document.getElementById('cmpScroll');

  var ROWS=[
    ['نوع السوست',function(m){return esc(m.group)}],
    ['الارتفاع',function(m){var h=heights(m);return h.length?num(h.join('، '))+' سم':DASH}],
    ['العرض (سم)',function(m){return '<span class="cmp-sizes">'+SIZES.map(function(z){return num(z)}).join('، ')+' سم</span>'}],
    ['الطول (سم)',function(m){return '<span class="cmp-sizes">'+LENS.map(function(z){return num(z)}).join('، ')+' سم</span>'}],
    ['الطبقات والخامات',function(m){var s=SPEC[m.name]||{};return s.layers?esc(s.layers):DASH}],
    ['الصلابة',function(m){var s=SPEC[m.name]||{};return s.firm?esc(s.firm):DASH}],
    ['الأنسب لمين',function(m){var s=SPEC[m.name]||{};return s.best?esc(s.best):DASH}],
    ['السعر',function(m){
      var w=curW(),p=w?priceAt(m,w):null,r=range(m);
      if(w&&p!==null)return '<strong>'+num(fmt(p))+'</strong><small>جنيه · عرض '+num(w)+' سم</small>';
      if(r.lo===null)return DASH;
      if(r.lo===r.hi)return '<strong>'+num(fmt(r.lo))+'</strong><small>جنيه</small>';
      return '<strong>من '+num(fmt(r.lo))+'</strong><small>لحد '+num(fmt(r.hi))+' جنيه</small>';
    }],
    ['الضمان',function(m){return '<span class="cmp-w">10 سنين سوست<br>5 حشو · سنة قماش</span>'}]
  ];

  function tableHtml(ms){
    var n=ms.length,minw=96+145*n,h='';
    h+='<table class="cmp-t" style="min-width:'+minw+'px"><thead><tr>';
    h+='<th class="cmp-corner" scope="col"><span>الموديل</span></th>';
    ms.forEach(function(m){
      h+='<th scope="col" class="cmp-th">'
        +'<div class="cmp-ph"><img src="'+photo(m.group)+'" alt="مرتبة '+esc(m.name)+'" loading="lazy">'
        +'<button type="button" class="cmp-del" data-del="'+esc(m.name)+'" aria-label="شيل '+esc(m.name)+' من المقارنة">×</button></div>'
        +'<b class="cmp-name">'+esc(m.name)+'</b>'
        +'<span class="cmp-grp">'+esc(m.group)+'</span>'
        +'</th>';
    });
    h+='</tr></thead><tbody>';
    ROWS.forEach(function(r){
      h+='<tr><th scope="row" class="cmp-lbl">'+r[0]+'</th>';
      ms.forEach(function(m){h+='<td>'+r[1](m)+'</td>'});
      h+='</tr>';
    });
    h+='<tr><th scope="row" class="cmp-lbl">الطلب</th>';
    ms.forEach(function(m){
      h+='<td><a class="cmp-ord" target="_blank" rel="noopener" href="'+waLink(m.name,curW())+'">اطلب واتساب</a></td>';
    });
    h+='</tr></tbody></table>';
    return h;
  }
  function anyDash(ms){
    return ms.some(function(m){
      var s=SPEC[m.name]||{};
      return !s.layers||!s.firm||!s.best;
    });
  }
  function emptyHtml(){
    var n=SEL.length,one=n?byName(SEL[0]):null;
    return '<div class="cmp-empty">'
      +'<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="7" height="16" rx="1.5"/><rect x="14" y="4" width="7" height="16" rx="1.5"/></svg>'
      +'<b>'+(one?'محتاج مرتبة تانية':'لسه مختارتش مرتبة')+'</b>'
      +'<p>'+(one
          ?('اختارت «'+esc(one.name)+'». علّم على مرتبة تانية من الكروت، وهتظهر هنا جنبها على طول.')
          :'علّم على مرتبتين أو 3 من كروت الموديلات، وبعدها اضغط «قارن» وهتشوفهم في جدول واحد.')+'</p>'
      +'<button type="button" class="sm-btn sm-btn-main" id="cmpEmptyGo">'+(one?'زوّد مرتبة تانية':'شوف الموديلات')+'</button>'
      +'</div>';
  }
  function paintSheet(){
    var ms=SEL.map(byName).filter(Boolean);
    var foot=document.getElementById('cmpFoot'),sub=document.getElementById('cmpSub');
    if(ms.length<2){
      scroller.innerHTML=emptyHtml();
      foot.hidden=true;
      if(sub)sub.textContent='مرتبتين أو 3 جنب بعض، بكل المواصفات اللي عندنا';
      return;
    }
    scroller.innerHTML=tableHtml(ms);
    if(sub)sub.textContent=ms.length>2
      ?('3 مراتب · اسحب الجدول يمين وشمال عشان تشوفهم كلهم')
      :('مرتبتين جنب بعض، بكل المواصفات اللي عندنا');
    if(anyDash(ms)){
      foot.innerHTML='علامة «—» معناها إن المواصفة دي لسه مش متوفرة عندنا للموديل ده. بنعرض البيانات اللي عندنا بس، ولو محتاج تفاصيل أكتر اسألنا على واتساب.';
      foot.hidden=false;
    }else{
      foot.hidden=true;foot.innerHTML='';
    }
  }
  function open(){
    paintSheet();
    sheet.classList.add('on');
    sheet.setAttribute('aria-hidden','false');
    document.documentElement.classList.add('cmp-lock');
    var c=document.getElementById('cmpClose');
    if(c)try{c.focus({preventScroll:true})}catch(e){}
    scroller.scrollTop=0;scroller.scrollLeft=0;
  }
  function close(){
    sheet.classList.remove('on');
    sheet.setAttribute('aria-hidden','true');
    document.documentElement.classList.remove('cmp-lock');
  }
  window.SM_openCompare=open;

  /* ---------- الأحداث ---------- */
  document.addEventListener('click',function(e){
    var t=e.target;
    if(!t||!t.closest)return;
    var add=t.closest('.cmp-add');
    if(add){e.preventDefault();toggle(add.dataset.m);return}
    var del=t.closest('.cmp-del');
    if(del){e.preventDefault();toggle(del.dataset.del);return}
    if(t.closest('#cmpClose')){e.preventDefault();close();return}
    if(t.closest('#cmpEmptyGo')){
      e.preventDefault();close();
      if(typeof window.smGo==='function')window.smGo('home','models');
      else{var mm=document.getElementById('models');if(mm)mm.scrollIntoView()}
      return;
    }
    if(t.closest('#cmpGo')){e.preventDefault();if(SEL.length>=2)open();return}
    if(t.closest('#cmpClear')){e.preventDefault();SEL=[];save();syncBtns();if(sheet.classList.contains('on'))paintSheet();return}
    if(t.closest('.cmp-open')){e.preventDefault();open();return}
    if(t===sheet){close()}
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&sheet.classList.contains('on'))close()});

  /* ---------- التشغيل ---------- */
  function boot(){
    hookCards();hookModelPage();
    if('MutationObserver' in window){
      var mo=new MutationObserver(function(){
        hookCards();hookModelPage();
      });
      mo.observe(document.body,{childList:true,subtree:true});
    }
    paintTray();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
