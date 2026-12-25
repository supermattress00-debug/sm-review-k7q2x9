/* ============================================================
   موديلات سوبر ماتريس: كروت المتجر + كارت تفاصيل الموديل
   البيانات كلها من data.js (بتتعدل من لوحة التحكم)
   ============================================================ */
(function(){
  if(typeof SM_DATA==='undefined'||!SM_DATA.groups)return;
  var SIZES=(SM_DATA.sizes||[]).slice();
  var LENS=[190,195,200];
  var WA=(window.SM_SETTINGS&&SM_SETTINGS.wa)||'201020983644';
  var fmt=function(n){return Number(n).toLocaleString('en-US')};
  var PHOTO={'سوست متصلة':'img/photo-mattress.jpg','سوست منفصلة (بوكيت)':'img/photo-fabric.jpg','ريبوند':'img/photo-delivery.jpg'};
  var PKEY={'سوست متصلة':'ph-mattress','سوست منفصلة (بوكيت)':'ph-fabric','ريبوند':'ph-delivery'};
  var cards=[];
  var CURW=null;

  function photo(g){var P=(SM_DATA&&SM_DATA.photos)||{};return P[PKEY[g]]||PHOTO[g]||'img/photo-mattress.jpg'}
  function heights(l){return (l.variants||[]).map(function(v){return v.h})}
  function hLabel(l){var h=heights(l);return h.length>1?('ارتفاعات '+h.join('، ')+' سم'):('ارتفاع '+h[0]+' سم')}
  function priceAt(l,w){
    var idx=w===null?null:SIZES.indexOf(w),best=null;
    (l.variants||[]).forEach(function(v){
      (v.p||[]).forEach(function(p,i){
        if(idx!==null&&i!==idx)return;
        if(typeof p!=='number')return;
        if(best===null||p<best)best=p;
      });
    });
    return best;
  }
  function waLink(name){
    var t=CURW?('أهلا، عايز أعرف سعر مرتبة '+name+' مقاس '+CURW+' سم'):('أهلا، عايز أسأل على مرتبة '+name+' من سوبر ماتريس');
    return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
  }

  function gridCard(line,group,brand,idx){
    var el=document.createElement('article');
    el.className='sm-card card';
    el.setAttribute('data-model',line.name);
    el.innerHTML=
      '<a class="card-media" href="#/model/'+idx+'" aria-label="'+line.name+'">'
      +'<img src="'+photo(group)+'" alt="مرتبة '+line.name+' من '+brand+'" loading="lazy">'
      +'<span class="card-tag">'+group+'</span></a>'
      +'<div class="card-body">'
      +'<h3><a href="#/model/'+idx+'">'+line.name+'</a></h3>'
      +'<p class="card-sub">'+hLabel(line)+' · عرض '+SIZES[0]+'–'+SIZES[SIZES.length-1]+' سم</p>'
      +'<div class="card-price"></div>'
      +'<a class="btn btn-wa" data-wa target="_blank" rel="noopener" href="'+waLink(line.name)+'">اطلب واتساب</a>'
      +'<a class="card-link sm-more" href="#/model/'+idx+'">اختار المقاس والطول</a>'
      +'</div>';
    cards.push({el:el,line:line,name:line.name});
    paintOne(cards[cards.length-1]);
    return el;
  }
  function paintOne(c){
    var p=priceAt(c.line,CURW);
    var box=c.el.querySelector('.card-price');
    if(p===null){box.innerHTML='<strong>—</strong>';return}
    box.innerHTML=CURW
      ?('<strong><bdi>'+fmt(p)+'</bdi></strong><span>جنيه · عرض <bdi>'+CURW+'</bdi> سم</span>')
      :('<span>يبدأ من</span><strong><bdi>'+fmt(p)+'</bdi></strong><span>جنيه</span>');
    var wa=c.el.querySelector('[data-wa]');
    if(wa)wa.href=waLink(c.name);
  }
  function paint(){cards.forEach(paintOne)}
  window.SM_setWidth=function(w){CURW=(w===null||w===undefined)?null:+w;paint()};
  window.SM_getWidth=function(){return CURW};

  function render(host,groups,brand,startIdx){
    if(!host)return startIdx;
    var idx=startIdx;
    groups.forEach(function(g){
      var t=document.createElement('h3');t.className='sm-gt';t.textContent=g.title;host.appendChild(t);
      var d=document.createElement('div');d.className='sm-lines grid';
      (g.lines||[]).forEach(function(l){d.appendChild(gridCard(l,g.title,brand,idx));idx++});
      host.appendChild(d);
    });
    return idx;
  }
  var next=render(document.getElementById('cat-super'),SM_DATA.groups.super,'سوبر ماتريس',0);
  render(document.getElementById('cat-master'),SM_DATA.groups.master,'ماستر سليب',next);

  /* ---- كارت تفاصيل الموديل (صفحة الموديل) ---- */
  function chipsHtml(label,vals,on,attr){
    return '<p class="sm-small">'+label+'</p><div class="sm-chips">'+vals.map(function(z,k){
      return '<button type="button" class="sm-chip'+(k===on?' is-on':'')+'" data-'+attr+'="'+k+'"><bdi>'+z+'</bdi></button>';
    }).join('')+'</div>';
  }
  window.card=function(line){
    var st={h:0,w:0,l:0};
    var el=document.createElement('div');el.className='sm-card';
    function draw(){
      var v=line.variants[st.h],p=v.p[st.w];
      var msg=encodeURIComponent('أهلا، عايز أطلب مرتبة '+line.name+' ارتفاع '+v.h+' سم، مقاس '+SIZES[st.w]+' طول '+LENS[st.l]);
      var h='<h3>'+line.name+'</h3>';
      if(line.variants.length>1)h+=chipsHtml('الارتفاع (سم)',line.variants.map(function(x){return x.h}),st.h,'h');
      h+=chipsHtml('العرض',SIZES,st.w,'w')+chipsHtml('الطول',LENS,st.l,'l');
      h+='<div class="sm-pr"><strong><bdi>'+fmt(p)+'</bdi> جنيه</strong>'
        +'<span>السعر يبدأ من <bdi>'+fmt(v.p[0])+'</bdi> لحد <bdi>'+fmt(v.p[v.p.length-1])+'</bdi> جنيه (عرض <bdi>100</bdi> لحد <bdi>200</bdi>)</span>'
        +'<span>السعر ما بيتغيرش بالطول.</span></div>'
        +'<a class="sm-btn sm-ordb" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+msg+'">اطلب واتساب</a>'
        +'<div class="sm-terms">'
        +'<div class="sm-term"><b>التقسيط</b><i>مكان محجوز: تفاصيل التقسيط بعد الاعتماد</i></div>'
        +'<div class="sm-term"><b>الشحن</b><span>شحن مجاني من خلال شركة شحن</span></div>'
        +'<div class="sm-term"><b>الضمان</b><span>ضمان 10 سنين سوست · 5 حشو · سنة قماش، وتسجله أونلاين</span></div>'
        +'</div><div class="sm-trial">عيب صناعة؟ بنستبدلها أو نرجّع فلوسك — واستبدال موديل أو مقاس خلال ٣٠ يوم.</div>';
      el.innerHTML=h;
      ['h','w','l'].forEach(function(k){
        Array.prototype.forEach.call(el.querySelectorAll('[data-'+k+']'),function(b){
          b.onclick=function(){st[k]=+b.dataset[k];draw()};
        });
      });
    }
    draw();return el;
  };
})();
