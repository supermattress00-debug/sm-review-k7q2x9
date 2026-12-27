/* ============================================================
   مقارنة المراتب — مقاس أولاً، بعدها اختيار 2 أو 3 موديلات،
   وبعدها جدول بسعر المقاس المختار.
   كل البيانات من data.js. أي مواصفة مش موجودة بتطلع «—»
   ومفيش أي مواصفة بتتكتب من غير مصدر.
   ============================================================ */
(function(){
  var D=window.SM_DATA;
  if(!D||!D.groups)return;
  var SIZES=(D.sizes||[]).slice();
  var LENS=[190,195,200];
  var MAX=3, KEY='sm-cmp', KEYW='sm-cmp-w';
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
  function priceAt(m,w){
    var i=SIZES.indexOf(w);if(i<0)return null;
    var b=null;
    (m.line.variants||[]).forEach(function(v){var p=(v.p||[])[i];if(typeof p==='number'&&(b===null||p<b))b=p});
    return b;
  }
  function fmt(n){return Number(n).toLocaleString('en-US')}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function num(n){return '<bdi>'+n+'</bdi>'}
  function waLink(name,w){
    var t=w?('أهلا، عايز أعرف سعر مرتبة '+name+' مقاس '+w+' سم'):('أهلا، عايز أسأل على مرتبة '+name+' من سوبر ماتريس');
    return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
  }
  var DASH='<span class="cmp-dash" title="المواصفة دي مش متوفرة عندنا للموديل ده">—</span>';

  /* ---------- الحالة ---------- */
  var SEL=[], W=null, STEP='size';
  try{
    var raw=JSON.parse(localStorage.getItem(KEY)||'[]');
    if(raw&&raw.length)raw.forEach(function(n){if(byName(n)&&SEL.indexOf(n)<0&&SEL.length<MAX)SEL.push(n)});
    var w=parseInt(localStorage.getItem(KEYW)||'',10);
    if(SIZES.indexOf(w)>-1)W=w;
  }catch(e){}
  function save(){
    try{
      localStorage.setItem(KEY,JSON.stringify(SEL));
      if(W)localStorage.setItem(KEYW,String(W));else localStorage.removeItem(KEYW);
    }catch(e){}
  }
  function has(n){return SEL.indexOf(n)>-1}

  /* ---------- أزرار «أضف للمقارنة» ---------- */
  var IC_PLUS='<svg class="cmp-ic-plus" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  var IC_OK='<svg class="cmp-ic-check" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5 11-11"/></svg>';

  function label(b,on){
    var name=b.dataset.m||'';
    var st=on?'1':'0';
    if(b.dataset.on===st)return;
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
    document.body.classList.toggle('cmp-on',n>0);
    tray.classList.toggle('on',n>0);
    if(!n)return;
    setHtml(trayT,'مقارنة <b>'+num(n)+'</b> من '+num(MAX)+(W?' · عرض '+num(W):''));
    trayGo.disabled=n<2;
    trayGo.setAttribute('aria-disabled',n<2?'true':'false');
  }
  function nudge(){
    var old=trayT.innerHTML;
    trayT.innerHTML='<b>'+num(MAX)+'</b> مراتب كفاية للمقارنة. شيل واحدة الأول.';
    tray.classList.add('cmp-shake');
    setTimeout(function(){trayT.innerHTML=old;tray.classList.remove('cmp-shake')},2200);
  }
  function toggle(name){
    var i=SEL.indexOf(name);
    if(i>-1)SEL.splice(i,1);
    else{
      if(SEL.length>=MAX){nudge();return false}
      SEL.push(name);
    }
    save();syncBtns();
    return true;
  }

  /* ---------- ورقة المقارنة ---------- */
  var sheet=document.createElement('div');
  sheet.className='cmp-sheet';
  sheet.id='cmpSheet';
  sheet.setAttribute('role','dialog');
  sheet.setAttribute('aria-modal','true');
  sheet.setAttribute('aria-labelledby','cmpTitle');
  sheet.innerHTML='<div class="cmp-sheet-top"><div class="cmp-top-in">'
    +'<div><b id="cmpTitle">مقارنة المراتب</b><span id="cmpSub"></span></div>'
    +'<button type="button" class="cmp-x" id="cmpClose" aria-label="اقفل المقارنة">×</button>'
    +'</div></div><div class="cmp-scroll" id="cmpScroll"></div><div class="cmp-sheet-foot" id="cmpFoot" hidden></div>';
  document.body.appendChild(sheet);
  var scroller=document.getElementById('cmpScroll'),subEl=document.getElementById('cmpSub'),foot=document.getElementById('cmpFoot');

  function backBtn(){return '<button type="button" class="cmp-change" data-step="size">تغيير المقاس</button>'}

  /* ---- خطوة 1: المقاس ---- */
  function paintSize(){
    var h='<div class="cmp-step"><h3>اختار المقاس اللي عايز تقارن عليه</h3>'
      +'<p>السعر بيتغيّر بالعرض. اختار العرض الأول، وبعدها اختار المراتب.</p>'
      +'<div class="cmp-sizes-grid">';
    SIZES.forEach(function(z){
      h+='<button type="button" class="cmp-sz'+(W===z?' on':'')+'" data-w="'+z+'">'+num(z)+' سم</button>';
    });
    h+='</div></div>';
    return h;
  }

  /* ---- خطوة 2: اختيار الموديلات ---- */
  function paintModels(){
    var h='<div class="cmp-bar"><b>المقاس: عرض '+num(W)+' سم</b>'+backBtn()+'</div>';
    h+='<div class="cmp-step"><h3>اختار مرتبتين أو 3</h3><p>السعر اللي جنب كل موديل على عرض '+num(W)+' سم.</p></div>';
    h+='<div class="cmp-picks">';
    CAT.forEach(function(m){
      var on=has(m.name),p=priceAt(m,W);
      h+='<button type="button" class="cmp-pick'+(on?' on':'')+'" data-pick="'+esc(m.name)+'" aria-pressed="'+(on?'true':'false')+'">'
        +'<span class="cmp-box">'+(on?'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5 11-11"/></svg>':'')+'</span>'
        +'<span class="cmp-pick-t"><b>'+esc(m.name)+'</b><small>'+esc(m.group)+'</small></span>'
        +'<span class="cmp-pick-p">'+(p===null?DASH:num(fmt(p))+' جنيه')+'</span>'
        +'</button>';
    });
    h+='</div>';
    return h;
  }

  /* ---- خطوة 3: الجدول ---- */
  var ROWS=[
    ['نوع السوست',function(m){return esc(m.group)}],
    ['الارتفاع',function(m){var h=heights(m);return h.length?num(h.join('، '))+' سم':DASH}],
    ['الطبقات والخامات',function(m){var s=SPEC[m.name]||{};return s.layers?esc(s.layers):DASH}],
    ['الصلابة',function(m){var s=SPEC[m.name]||{};return s.firm?esc(s.firm):DASH}],
    ['الأنسب لمين',function(m){var s=SPEC[m.name]||{};return s.best?esc(s.best):DASH}],
    ['السعر',function(m){
      var p=priceAt(m,W);
      return p===null?DASH:('<strong>'+num(fmt(p))+'</strong><small>جنيه · عرض '+num(W)+' سم</small>');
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
      h+='<td><a class="cmp-ord" target="_blank" rel="noopener" href="'+waLink(m.name,W)+'">اطلب واتساب</a></td>';
    });
    h+='</tr></tbody></table>';
    return h;
  }
  function anyDash(ms){
    return ms.some(function(m){var s=SPEC[m.name]||{};return !s.layers||!s.firm||!s.best});
  }
  function paintTable(){
    var ms=SEL.map(byName).filter(Boolean);
    var h='<div class="cmp-bar"><b>مقارنة على عرض '+num(W)+' سم</b>'+backBtn()+'</div>';
    h+=tableHtml(ms);
    h+='<p class="cmp-lens">كل الموديلات بتتعمل بأطوال '+LENS.join(' و')+' سم، والسعر ما بيتغيّرش بالطول.</p>';
    return h;
  }

  function paint(){
    var ms=SEL.map(byName).filter(Boolean);
    if(STEP==='size'||!W)STEP='size';
    else if(STEP!=='table'&&STEP!=='models')STEP='models';
    if(STEP==='table'&&ms.length<2)STEP='models';

    if(STEP==='size'){scroller.innerHTML=paintSize();setText(subEl,'خطوة 1 من 3 · المقاس');}
    else if(STEP==='models'){scroller.innerHTML=paintModels();setText(subEl,'خطوة 2 من 3 · اختار المراتب');}
    else {scroller.innerHTML=paintTable();setText(subEl,'خطوة 3 من 3 · المقارنة');}

    if(STEP==='models'){
      foot.className='cmp-sheet-foot cmp-foot-btn';
      foot.innerHTML='<button type="button" id="cmpGo2"'+(SEL.length<2?' disabled aria-disabled="true"':'')+'>'
        +'قارن '+(SEL.length?('('+num(SEL.length)+' من '+num(MAX)+')'):'')+'</button>';
      foot.hidden=false;
    }else if(STEP==='table'&&anyDash(ms)){
      foot.className='cmp-sheet-foot';
      foot.innerHTML='علامة «—» معناها إن المواصفة دي لسه مش متوفرة عندنا للموديل ده. بنعرض البيانات اللي عندنا بس، ولو محتاج تفاصيل أكتر اسألنا على واتساب.';
      foot.hidden=false;
    }else{foot.hidden=true;foot.innerHTML=''}
  }
  function open(){
    STEP=(W&&SEL.length>=2)?'table':(W?'models':'size');
    paint();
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
    if(add){
      e.preventDefault();
      var name=add.dataset.m;
      var changed=toggle(name);
      if(changed&&!W){STEP='size';open();}
      else if(sheet.classList.contains('on'))paint();
      return;
    }
    var sz=t.closest('.cmp-sz');
    if(sz){e.preventDefault();W=+sz.dataset.w;save();STEP='models';paint();paintTray();return}
    var pick=t.closest('.cmp-pick');
    if(pick){e.preventDefault();toggle(pick.dataset.pick);paint();return}
    var del=t.closest('.cmp-del');
    if(del){e.preventDefault();toggle(del.dataset.del);paint();return}
    var stepBtn=t.closest('[data-step]');
    if(stepBtn){e.preventDefault();STEP=stepBtn.dataset.step;paint();return}
    if(t.closest('#cmpGo2')){e.preventDefault();if(SEL.length>=2){STEP='table';paint()}return}
    if(t.closest('#cmpClose')){e.preventDefault();close();return}
    if(t.closest('#cmpEmptyGo')){
      e.preventDefault();close();
      if(typeof window.smGo==='function')window.smGo('home','models');
      else{var mm=document.getElementById('models');if(mm)mm.scrollIntoView()}
      return;
    }
    if(t.closest('#cmpGo')){e.preventDefault();open();return}
    if(t.closest('#cmpClear')){e.preventDefault();SEL=[];save();syncBtns();if(sheet.classList.contains('on'))paint();return}
    if(t.closest('.cmp-open')){e.preventDefault();open();return}
    if(t===sheet)close();
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&sheet.classList.contains('on'))close()});

  /* ---------- التشغيل ---------- */
  function firstHint(){
    var f=document.querySelector('.fl-cmp');
    if(!f)return;
    try{if(localStorage.getItem('sm-cmp-hint')==='1')return}catch(e){return}
    try{localStorage.setItem('sm-cmp-hint','1')}catch(e){}
    var d=document.createElement('div');
    d.className='cmp-hint-b';
    d.textContent='مقارنة المراتب';
    document.body.appendChild(d);
    var r=f.getBoundingClientRect();
    d.style.top=Math.round(r.top+r.height/2-14)+'px';
    d.style.left=Math.round(r.right+10)+'px';
    if(window.requestAnimationFrame)requestAnimationFrame(function(){d.classList.add('on')});else d.classList.add('on');
    setTimeout(function(){d.classList.remove('on');setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},400)},5200);
  }
  function boot(){
    hookCards();hookModelPage();firstHint();
    if('MutationObserver' in window){
      var mo=new MutationObserver(function(){hookCards();hookModelPage()});
      mo.observe(document.body,{childList:true,subtree:true});
    }
    paintTray();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
