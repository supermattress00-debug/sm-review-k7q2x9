(function(){
var CFG=window.SM_CONFIG||{};
var WA=CFG.wa||'201020983644',PHONE=CFG.tel||'01020983644';
var SWA=(CFG.service&&CFG.service.wa)||WA,STEL=(CFG.service&&CFG.service.tel)||PHONE;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var main=$('main');
// ---- model list (same data as catalog) ----
var MODELS=[];
function collect(gs,brand){gs.forEach(function(g){g.lines.forEach(function(l){MODELS.push({n:l.name,g:g.title,b:brand,l:l})})})}
collect(superGroups,'سوبر ماتريس');collect(masterGroups,'ماستر سليب');
function typeKey(g){return g.indexOf('منفصلة')>-1?'pocket':g.indexOf('ريبوند')>-1?'rebound':'bonnell'}
var TYPES=[['bonnell','سوست متصلة'],['pocket','سوست منفصلة (بوكيت)'],['rebound','ريبوند'],['any','مش متأكد']];
function wa(t){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function heights(m){return m.l.variants.map(function(v){return v.h})}
function chipsHtml(name,vals,labels){return '<div class="sm-chips" data-q="'+name+'">'+vals.map(function(v,i){return '<button type="button" class="sm-chip" data-v="'+esc(v)+'">'+esc(labels?labels[i]:v)+'</button>'}).join('')+'</div>'}
// ---- extra css ----
var st=document.createElement('style');st.textContent='.sm-more{display:inline-block;margin:2px 0 8px;color:#c25f00!important;font-weight:700;font-size:14px;text-decoration:underline!important}.ex-crumb{font-size:14px;margin-bottom:8px}.ex-crumb a{color:#c25f00;text-decoration:underline}.ex-q{margin:18px 0}.ex-q h3{font-size:17px;margin:0 0 6px}.ex-res{display:grid;gap:12px;margin-top:14px}.ex-res .sm-card{padding:14px}.ex-res h3{margin:0 0 4px}.ex-pr{font-weight:800;color:#c25f00}.ex-acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.ex-links{display:flex;gap:6px 14px;flex-wrap:wrap;margin:10px 0 0;font-size:14px}.ex-links a{color:#c25f00;text-decoration:underline}.ex-list{padding-inline-start:20px}.ex-list li{margin:6px 0}.sm-field select,.sm-field textarea{min-height:48px;padding:10px 14px;border-radius:10px;border:1px solid #d9cdbd;background:#fff;color:#1a1a1a;font-size:16px;font-family:inherit;width:100%}.sm-field textarea{min-height:90px}.ex-err{display:none;color:#b00020;font-weight:700;margin:8px 0}.sm-chip.is-on{background:#f58a07;color:#111;border-color:#f58a07}.ex-small{font-size:13px;color:#5f574d}';document.head.appendChild(st);
// ---- views ----
function view(id,html){var d=document.createElement('div');d.id='v-'+id;d.className='sm-page-view';d.innerHTML='<section class="sm-section sm-page">'+html+'</section>';main.appendChild(d);return d}
var waBtn=function(t,label){return '<a class="sm-btn sm-btn-main" target="_blank" rel="noopener" href="'+wa(t)+'">'+label+'</a>'};
view('model','');
// contact
view('contact','<h1>اتصل بنا</h1><p class="sm-lead">كلمنا على واتساب أو بالتليفون، وهنرد عليك.</p><div class="sm-card"><div class="sm-row"><div><b>الموبايل / واتساب</b><span><bdi>'+PHONE+'</bdi></span></div></div><div class="sm-row"><div><b>مواعيد العمل</b><span>من 9 الصبح لـ 5 العصر</span></div></div><div class="sm-row"><div><b>مكان الشركة</b><span>ماستر سليب للمراتب الجاهزة، القليوبية</span></div></div></div><div class="ex-acts">'+waBtn('أهلا، عندي استفسار','اكتب لنا على واتساب')+'<a class="sm-btn sm-btn-ghost" href="tel:+2'+PHONE+'">اتصل</a><a class="sm-btn sm-btn-ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=%D9%85%D8%B5%D9%86%D8%B9%20%D9%85%D8%A7%D8%B3%D8%AA%D8%B1%20%D8%B3%D9%84%D9%8A%D8%A8%20%D9%88%D8%B3%D9%88%D8%A8%D8%B1%20%D9%85%D8%A7%D8%AA%D8%B1%D8%B3">موقع الشركة على الخريطة</a></div><p class="ex-small"><a href="#/quote" style="text-decoration:underline">أو اطلب عرض سعر</a></p>');
// privacy
view('privacy','<h1>سياسة الخصوصية</h1><div class="sm-note">دي سياسة الخصوصية بتاعة سوبر ماتريس نفسها، وبتوصف اللي الموقع بيعمله فعلاً.</div><p class="sm-lead">الموقع مش بيعمل حسابات، ومش بيحفظ بياناتك عنده.</p><ul class="ex-list"><li><b>نماذج الموقع</b> (طلب عرض سعر، تسجيل التجار، تفعيل الضمان) مش بتحفظ أي حاجة على الموقع. النموذج بيجهّز رسالة فيها اللي كتبته، وبيفتح واتساب، وإنت اللي بتبعتها بنفسك.</li><li><b>صورة الفاتورة</b> في تفعيل الضمان بتتبعت في محادثة واتساب نفسها، مش بتترفع على الموقع.</li><li>مفيش حساب عميل ولا تسجيل دخول على الموقع.</li><li>مفيش أدوات تحليلات ولا تتبع ولا إعلانات على الموقع.</li><li>الموقع مش بيحط كوكيز خاصة بيه.</li><li>خط الكتابة (Cairo) بيتحمّل من Google Fonts، والطلب ده بيروح لسيرفرات جوجل.</li><li>الموقع ينفع يتثبت على الموبايل كتطبيق. وبعد أول زيارة المتصفح بيحفظ نسخة من صفحات الموقع على جهازك عشان يفتح من غير نت، ودي حاجة على جهازك إنت مش على الموقع.</li></ul><div class="sm-card"><div class="sm-row"><div><b>سؤال عن بياناتك</b><span>كلمنا على <bdi>'+PHONE+'</bdi></span></div><a class="sm-btn sm-btn-ghost" href="tel:+2'+PHONE+'">اتصل</a></div></div><div class="ex-acts">'+waBtn('أهلا، عندي سؤال عن الخصوصية وبياناتي','اسأل على واتساب')+'</div>');
// guarantee
view('guarantee','<h1>ضمان سوبر ماتريس</h1><ul class="ex-list"><li>10 سنين على السوست (الشاسية) ضد عيوب الصناعة.</li><li>5 سنين على الحشو الداخلي ضد عيوب الصناعة.</li><li>سنة واحدة على القماش ضد عيوب الصناعة.</li><li>الضمان بيبدأ من تاريخ الاستلام أو تاريخ الفاتورة، الأحدث فيهم.</li><li>الضمان ساري بأصل الفاتورة وتفعيل الضمان من الكود اللي على ليبل المرتبة.</li><li>الضمان بيغطي عيوب الصناعة بس، ومش بيغطي الاستهلاك العادي ولا سوء الاستخدام.</li></ul><div class="ex-acts"><a class="sm-btn sm-btn-main" href="warranty.html">تفعيل الضمان</a><a class="sm-btn sm-btn-ghost" href="#/service">خدمة ما بعد البيع</a>'+waBtn('أهلا، عندي استفسار عن الضمان','اسأل عن الضمان على واتساب')+'</div><p class="ex-small">ولو المرتبة فيها عيب صناعة، بنستبدلها في حدود الضمان ومن غير خصم — التفاصيل في <a href="#/returns" style="color:#c25f00;font-weight:700;text-decoration:underline;white-space:nowrap">صفحة الاستبدال والاسترجاع</a>.</p>');
// returns
view('returns','<h1>الاستبدال والاسترجاع</h1>'
+'<p>الاسترجاع بالفلوس متاح في أول ٣٠ يوم من يوم الاستلام بس. بعد الـ٣٠ يوم مفيش استرجاع بالفلوس.</p>'
+'<p>ولو حابب تبدّل الموديل أو المقاس في أول ٣٠ يوم من الاستلام: النقل علينا، وبنخصم ٢٥٪ من تمن المرتبة القديمة، وتدفع الفرق. ولو بدّلت بأرخص، الباقي بعد الخصم يبقى رصيد لك عندنا ٦ شهور، مش كاش.</p>'
+'<p>مثال: مرتبة بـ٥٠٠٠ جنيه، وبعد ٢٠ يوم عايز تبدّلها بـ٧٠٠٠. بنخصم ٢٥٪ من الـ٥٠٠٠ = ١٢٥٠، فيبقى لك ٣٧٥٠، وتدفع فرق ٣٢٥٠، والنقل علينا.</p>'
+'<p>ولو العكس، جبت مرتبة بـ٧٠٠٠ وبدّلتها بـ٥٠٠٠: يبقى لك ٥٢٥٠، والفرق ٢٥٠ يبقى رصيد عندك ٦ شهور.</p>'
+'<p>ولو فيها عيب تصنيع، الاستبدال بيبقى في حدود الضمان ومن غير خصم الـ٢٥٪.</p>'
+'<ul class="ex-list"><li>شرط الاستبدال: المرتبة ترجع نضيفة وبالغلاف، ومن غير بقع ولا تلف.</li><li>الاستبدال مرة واحدة للعميل، ومش على المقاسات الخاصة اللي بتتعمل بمقاس العميل.</li></ul>'
+'<p>للرجوع أو الاستبدال كلمنا على <bdi>'+PHONE+'</bdi>.</p>');
// quote
var mOpts=MODELS.map(function(m,i){return '<option value="'+i+'">'+esc(m.n)+'</option>'}).join('');
var SIZES_=SIZES;
view('quote','<h1>اطلب عرض سعر</h1><p class="sm-lead">اكتب اللي محتاجه وهيتفتح واتساب برسالة جاهزة. إنت اللي بتبعتها، ومفيش حاجة بتتحفظ على الموقع.</p><div class="sm-form"><label class="sm-field"><span>الاسم</span><input type="text" id="qt-name"></label><label class="sm-field"><span>رقم الموبايل</span><input type="tel" id="qt-phone" placeholder="01xxxxxxxxx"></label><label class="sm-field"><span>الموديل</span><select id="qt-model"><option value="">مش محدد</option>'+mOpts+'</select></label><label class="sm-field"><span>العرض (سم)</span><select id="qt-size">'+SIZES_.map(function(z){return '<option>'+z+'</option>'}).join('')+'</select></label><label class="sm-field"><span>الارتفاع (سم)</span><select id="qt-h"><option value="">مش محدد</option></select></label><label class="sm-field"><span>الطول (سم)</span><select id="qt-len"><option>190</option><option>195</option><option>200</option></select></label><label class="sm-field"><span>الكمية</span><input type="number" min="1" value="1" id="qt-qty"></label><label class="sm-field"><span>ملاحظات (اختياري)</span><textarea id="qt-note"></textarea></label><div class="ex-err" id="qt-err">اكتب الاسم ورقم الموبايل.</div><button type="button" class="sm-btn sm-btn-main" id="qt-send">افتح واتساب بالرسالة</button></div>');
function qtH(){var i=$('#qt-model').value,s=$('#qt-h');s.innerHTML='<option value="">مش محدد</option>'+(i===''?'':heights(MODELS[+i]).map(function(h){return '<option>'+h+'</option>'}).join(''))}
$('#qt-model').onchange=qtH;
$('#qt-send').onclick=function(){var v=function(id){return $('#'+id).value.trim()},n=v('qt-name'),p=v('qt-phone');if(!n||!p){$('#qt-err').style.display='block';return}$('#qt-err').style.display='none';
var i=v('qt-model'),L=['طلب عرض سعر من موقع سوبر ماتريس','الاسم: '+n,'الموبايل: '+p,'الموديل: '+(i===''?'مش محدد':MODELS[+i].n),'العرض: '+v('qt-size'),'الطول: '+v('qt-len')];if(v('qt-h'))L.push('الارتفاع: '+v('qt-h'));L.push('الكمية: '+(v('qt-qty')||'1'));if(v('qt-note'))L.push('ملاحظات: '+v('qt-note'));window.open(wa(L.join('\n')),'_blank')};
// quiz
var BUD=[[4000,'لحد 4,000 جنيه'],[6000,'لحد 6,000 جنيه'],[8000,'لحد 8,000 جنيه'],[10000,'لحد 10,000 جنيه'],[0,'مش مهم']];
var allH=[];MODELS.forEach(function(m){heights(m).forEach(function(h){if(allH.indexOf(h)<0)allH.push(h)})});allH.sort(function(a,b){return a-b});
view('pick','<h1>اختار مرتبتك</h1><p class="sm-lead">جاوب على كام سؤال وهنعرض الموديلات اللي بتناسب النوع والمقاس والارتفاع والميزانية، من قايمة الأسعار الحالية.</p><div class="ex-q"><h3>1. نوع المرتبة</h3>'+chipsHtml('type',TYPES.map(function(t){return t[0]}),TYPES.map(function(t){return t[1]}))+'</div><div class="ex-q"><h3>2. العرض (سم)</h3>'+chipsHtml('size',SIZES)+'</div><div class="ex-q"><h3>3. الارتفاع (سم)</h3>'+chipsHtml('h',['any'].concat(allH),['أي ارتفاع'].concat(allH))+'</div><div class="ex-q"><h3>4. الميزانية</h3>'+chipsHtml('bud',BUD.map(function(b){return b[0]}),BUD.map(function(b){return b[1]}))+'</div><div class="ex-q"><h3>5. الراحة</h3>'+chipsHtml('comf',['ناعمة','متوسطة','صلبة','مش متأكد'])+'<p class="ex-small">اختيارك هنا بيتبعت مع رسالتك على واتساب بس. مش بيغير النتايج، لأن درجة الراحة لكل موديل لسه ماتحددتش.</p></div><button type="button" class="sm-btn sm-btn-main" id="pk-go">اعرض النتايج</button><div class="ex-err" id="pk-err">اختار النوع والمقاس والميزانية الأول.</div><div id="pk-res" class="ex-res"></div>');
var A={};
$$('#v-pick .sm-chips').forEach(function(c){$$('.sm-chip',c).forEach(function(b){b.onclick=function(){$$('.sm-chip',c).forEach(function(x){x.classList.remove('is-on')});b.classList.add('is-on');A[c.dataset.q]=b.dataset.v}})});
function fmtn(n){return n.toLocaleString('en-US')}
$('#pk-go').onclick=function(){
 var err=$('#pk-err');if(!A.type||A.size===undefined||A.bud===undefined){err.style.display='block';return}err.style.display='none';
 var si=SIZES.indexOf(+A.size),bud=+A.bud,hh=(A.h&&A.h!=='any')?+A.h:0,res=[];
 MODELS.forEach(function(m,i){if(A.type!=='any'&&typeKey(m.g)!==A.type)return;
  var vs=m.l.variants.filter(function(v){return !hh||v.h===hh});if(!vs.length)return;
  var ps=vs.map(function(v){return v.p[si]}),lo=Math.min.apply(null,ps),hi=Math.max.apply(null,ps);
  if(bud&&lo>bud)return;res.push({i:i,m:m,lo:lo,hi:hi,hs:vs.map(function(v){return v.h})})});
 res.sort(function(a,b){return a.lo-b.lo});
 var tl=(TYPES.filter(function(t){return t[0]===A.type})[0]||[])[1];
 var msg='أهلا، جاوبت أداة اختيار المرتبة في الموقع:\nالنوع: '+tl+'\nالعرض: '+A.size+'\nالارتفاع: '+(hh||'أي ارتفاع')+'\nالميزانية: '+(bud?'لحد '+fmtn(bud):'مش مهم')+'\nالراحة: '+(A.comf||'مش محدد')+'\nعايز أعرف الموديلات المناسبة.';
 var out=res.length?res.map(function(r){return '<div class="sm-card"><h3>'+esc(r.m.n)+'</h3><div class="ex-small">'+esc(r.m.b)+' · '+esc(r.m.g)+'</div><div>الارتفاع المتاح: <bdi>'+r.hs.join('، ')+'</bdi> سم</div><div class="ex-pr">عرض <bdi>'+A.size+'</bdi>: '+(r.lo===r.hi?'<bdi>'+fmtn(r.lo)+'</bdi>':'من <bdi>'+fmtn(r.lo)+'</bdi> لحد <bdi>'+fmtn(r.hi)+'</bdi>')+' جنيه</div><div class="ex-acts"><a class="sm-btn sm-btn-ghost" href="#/model/'+r.i+'">صفحة الموديل</a></div></div>'}).join(''):'<div class="sm-note">مفيش موديل بالمواصفات دي في القايمة الحالية. جرّب ميزانية أعلى أو ارتفاع تاني، أو كلمنا.</div>';
 $('#pk-res').innerHTML='<h2>النتايج ('+res.length+')</h2>'+out+'<div class="ex-acts">'+waBtn(msg,'ابعت اختياراتك على واتساب')+'</div>';
 $('#pk-res').scrollIntoView();
};
// model page
function renderModel(i){var m=MODELS[i],v=$('#v-model');
 if(!m){v.innerHTML='<section class="sm-section sm-page"><h1>الموديل مش موجود</h1><p><a class="sm-btn sm-btn-main" href="#/">الرئيسية</a></p></section>';return}
 v.innerHTML='<section class="sm-section sm-page"><div class="ex-crumb"><a href="#/">الرئيسية</a> › <a data-go-models href="#/">الموديلات</a> › '+esc(m.n)+'</div><h1>'+esc(m.n)+'</h1><p class="sm-lead">'+esc(m.b)+' · '+esc(m.g)+'</p><div id="mc"></div><div class="ex-acts"><a class="sm-btn sm-btn-ghost" href="#/quote">اطلب عرض سعر</a><a class="sm-btn sm-btn-ghost" href="#/pick">اختار مرتبتك</a></div></section>';
 $('#mc',v).appendChild(card(m.l));
 $('[data-go-models]',v).onclick=function(e){e.preventDefault();go('home','models')};
 document.title=m.n+' | سوبر ماتريس';}
// links on catalog cards
function addLinks(){['models','master'].forEach(function(id){var s=document.getElementById(id);if(!s)return;$$('.sm-card',s).forEach(function(c){var h=$('h3',c);if(!h||$('.sm-more',c))return;var idx=-1;MODELS.forEach(function(m,k){if(idx<0&&m.n===h.textContent.trim()&&((id==='models')===(m.b==='سوبر ماتريس')))idx=k});if(idx<0)return;var a=document.createElement('a');a.className='sm-more';a.href='#/model/'+idx;a.textContent='صفحة الموديل';h.insertAdjacentElement('afterend',a)})})}
// ---- wholesale (أسعار الجملة) ----
var WS_KEY='sm-ws';
function wsPrices(){return (window.SM_WHOLESALE&&window.SM_WHOLESALE.prices)||{}}
function wsRowPrice(name,h,w){
  var arr=wsPrices()[name]||[];
  for(var i=0;i<arr.length;i++){if(String(arr[i].h)===String(h)){var v=(arr[i].p||[])[SM_DATA.sizes.indexOf(w)];return (v&&+v>0)?+v:0}}
  return 0;
}
function wsTable(){
  var out='<div class="ws-wrap"><table class="ws-table"><thead><tr><th>الموديل</th><th>الارتفاع</th>'
    +SM_DATA.sizes.map(function(w){return '<th>'+w+'</th>'}).join('')+'</tr></thead><tbody>';
  MODELS.forEach(function(m){
    m.l.variants.forEach(function(v,vi){
      out+='<tr><td class="ws-name">'+(vi===0?'<b>'+esc(m.n)+'</b>':'')+'</td><td>'+v.h+' سم</td>'
        +SM_DATA.sizes.map(function(w){var p=wsRowPrice(m.n,v.h,w);return '<td>'+(p?fmtn(p):'—')+'</td>'}).join('')+'</tr>';
    });
  });
  return out+'</tbody></table></div>';
}
function wsUnlocked(){try{return localStorage.getItem(WS_KEY)==='1'}catch(e){return false}}
function wsOpen(){
  var g=$('#wsGate'),b=$('#wsBody');
  if(!g||!b)return;
  var tb=$('#wsTable');if(tb&&!tb.firstChild)tb.innerHTML=wsTable();
  g.style.display='none';b.style.display='block';
  var n=$('#wsNote');
  if(n)n.textContent=(window.SM_WHOLESALE&&window.SM_WHOLESALE.note)||('الأسعار بتتحدّث — كلمنا على '+PHONE);
}
view('wholesale','<h1>أسعار الجملة</h1>'
 +'<p class="sm-lead">قسم للتجار والموزعين وأصحاب المعارض. الأسعار هنا للجملة، وبتظهر بعد ما تدخل كود التاجر.</p>'
 +'<div class="ws-gate" id="wsGate">'
 +'<label class="sm-field"><span>كود التاجر</span><input type="text" id="wsCode" autocomplete="off" autocapitalize="characters" placeholder="اكتب الكود اللي وصلك مننا"></label>'
 +'<button type="button" class="sm-btn sm-btn-main" id="wsGo">اعرض الأسعار</button>'
 +'<div class="ex-err" id="wsErr">الكود مش صح. لو محتاج الكود كلمنا على <bdi>'+PHONE+'</bdi>.</div>'
 +'</div>'
 +'<div class="ws-body" id="wsBody" style="display:none">'
 +'<p class="ws-note" id="wsNote"></p>'
 +'<div id="wsTable"></div>'
 +'<p class="ex-small ws-hint">اسحب الجدول يمين وشمال عشان تشوف باقي المقاسات.</p>'
 +'<div class="ex-acts">'+waBtn('أهلا، عايز أستفسر عن أسعار الجملة','كلمنا على واتساب')+'<a class="sm-btn sm-btn-ghost" href="tel:'+PHONE+'">اتصل</a></div>'
 +'<p class="ex-small">الأسعار دي للتجار والموزعين، وبتتحدّث باستمرار. أكد السعر النهائي مع قسم المبيعات قبل الطلب.</p>'
 +'</div>');
(function(){
  var v=$('#v-wholesale'); if(!v)return;
  var go=$('#wsGo',v),inp=$('#wsCode',v),err=$('#wsErr',v);
  function check(){
    var want=(window.SM_WHOLESALE&&String(window.SM_WHOLESALE.code||''))||'';
    if(inp.value.trim().toLowerCase()===want.trim().toLowerCase()){
      try{localStorage.setItem(WS_KEY,'1')}catch(e){}
      err.style.display='none';wsOpen();
    }else{err.style.display='block'}
  }
  if(go)go.onclick=check;
  if(inp)inp.onkeydown=function(ev){if(ev.key==='Enter'){ev.preventDefault();check()}};
  if(wsUnlocked())wsOpen();
})();

// after-sales service
view('service','<h1>خدمة ما بعد البيع</h1>'
 +'<p class="sm-lead">لو عندك طلب صيانة أو شكوى أو متابعة طلب ضمان، اكتب البيانات هنا. هنطلعلك رقم طلب، وهتفتح واتساب برسالة جاهزة فيها كل التفاصيل — إنت اللي بتبعتها.</p>'
 +'<p class="ex-small sv-note">تفعيل الضمان نفسه بيتم من <a href="warranty.html" style="color:#c25f00;font-weight:700;text-decoration:underline">صفحة تفعيل الضمان</a> — الصفحة دي للطلبات اللي بعد الشراء.</p>'
 +'<div class="sm-form" id="svForm">'
 +'<label class="sm-field"><span>نوع الطلب</span><select id="sv-type"><option>صيانة</option><option>شكوى</option><option>متابعة طلب ضمان</option></select></label>'
 +'<label class="sm-field"><span>الاسم</span><input type="text" id="sv-name" autocomplete="name"></label>'
 +'<label class="sm-field"><span>رقم الموبايل</span><input type="tel" id="sv-phone" placeholder="01xxxxxxxxx" autocomplete="tel" inputmode="tel"></label>'
 +'<label class="sm-field"><span>الموديل أو رقم الفاتورة</span><input type="text" id="sv-model" placeholder="مثال: جولد 160×195 أو رقم الفاتورة"></label>'
 +'<label class="sm-field"><span>تاريخ الشراء</span><input type="date" id="sv-date"></label>'
 +'<label class="sm-field"><span>وصف المشكلة</span><textarea id="sv-desc" rows="4" placeholder="اكتب المشكلة بالتفصيل"></textarea></label>'
 +'<div class="ex-err" id="svErr">اكتب الاسم ورقم الموبايل ووصف المشكلة.</div>'
 +'<button type="button" class="sm-btn sm-btn-main" id="svGo">ابعت الطلب</button>'
 +'<p class="ex-small">الصور تتبعت على نفس رقم الواتساب بعد ما تفتح المحادثة. مفيش بيانات بتتحفظ على الموقع.</p>'
 +'</div>'
 +'<div class="sv-out" id="svOut" style="display:none">'
 +'<div class="sv-num"><span>رقم طلبك</span><b id="svNo"></b></div>'
 +'<p class="ex-small">احتفظ بالرقم ده، واذكره لو كلمتنا عن نفس الطلب.</p>'
 +'<h3>رسالة الواتساب الجاهزة</h3>'
 +'<pre class="sv-msg" id="svMsg"></pre>'
 +'<div class="ex-acts"><a class="sm-btn sm-btn-main" id="svWa" href="#" target="_blank" rel="noopener">افتح واتساب بالرسالة</a><button type="button" class="sm-btn sm-btn-ghost" id="svNew">طلب جديد</button></div>'
 +'<p class="ex-small">الصور تبعتها على نفس رقم الواتساب.</p>'
 +'</div>');
(function(){
  var v=$('#v-service'); if(!v)return;
  var form=$('#svForm',v),out=$('#svOut',v),no=$('#svNo',v),msg=$('#svMsg',v),wa=$('#svWa',v),err=$('#svErr',v);
  function two(n){return (n<10?'0':'')+n}
  function reqNo(){
    var d=new Date();
    var ymd=String(d.getFullYear()).slice(2)+two(d.getMonth()+1)+two(d.getDate());
    var r=('0000'+Math.floor(Math.random()*10000)).slice(-4);
    return 'SM-'+ymd+'-'+r;
  }
  function val(id){var el=document.getElementById(id);return el?String(el.value||'').trim():''}
  function build(){
    var t=val('sv-type'),nm=val('sv-name'),ph=val('sv-phone'),md=val('sv-model'),dt=val('sv-date'),ds=val('sv-desc');
    if(!nm||!ph||!ds){if(err)err.style.display='block';return null}
    if(err)err.style.display='none';
    var num=reqNo();
    var lines=['طلب خدمة ما بعد البيع - سوبر ماتريس','رقم الطلب: '+num,'النوع: '+t,'الاسم: '+nm,'الموبايل: '+ph];
    if(md)lines.push('الموديل / رقم الفاتورة: '+md);
    if(dt){var a=dt.split('-');if(a.length===3)lines.push('تاريخ الشراء: '+a[2]+'/'+a[1]+'/'+a[0])}
    lines.push('وصف المشكلة: '+ds);
    return {num:num,text:lines.join('\n')};
  }
  function openWa(text){
    var url='https://wa.me/'+SWA+'?text='+encodeURIComponent(text);
    if(wa)wa.href=url;
    window.open(url,'_blank');
  }
  var go=$('#svGo',v);
  if(go)go.onclick=function(){
    var r=build(); if(!r)return;
    if(no)no.textContent=r.num;
    if(msg)msg.textContent=r.text;
    if(form)form.style.display='none';
    if(out)out.style.display='block';
    window.scrollTo(0,0);
    openWa(r.text);
  };
  var nw=$('#svNew',v);
  if(nw)nw.onclick=function(){
    ['sv-name','sv-phone','sv-model','sv-date','sv-desc'].forEach(function(id){var el=document.getElementById(id);if(el)el.value=''});
    var t=document.getElementById('sv-type'); if(t)t.value='صيانة';
    if(err)err.style.display='none';
    if(out)out.style.display='none';
    if(form)form.style.display='block';
    window.scrollTo(0,0);
  };
})();

// routing
var VIEWS=['home','about','dealers','warranty','contact','privacy','guarantee','returns','quote','pick','model','wholesale','service'];
var TITLES={home:'سوبر ماتريس | شركة مراتب في القليوبية',about:'من نحن | سوبر ماتريس',dealers:'للتجار والموزعين | سوبر ماتريس',warranty:'تفعيل الضمان | سوبر ماتريس',contact:'اتصل بنا | سوبر ماتريس',privacy:'سياسة الخصوصية | سوبر ماتريس',guarantee:'الضمان وخدمة ما بعد البيع | سوبر ماتريس',returns:'الاستبدال والاسترجاع | سوبر ماتريس',wholesale:'أسعار الجملة | سوبر ماتريس',service:'خدمة ما بعد البيع | سوبر ماتريس',quote:'اطلب عرض سعر | سوبر ماتريس',pick:'اختار مرتبتك | سوبر ماتريس'};
function show(v){$$('.sm-page-view').forEach(function(e){e.classList.toggle('on',e.id==='v-'+v)});if(TITLES[v])document.title=TITLES[v]}
function hashFor(v){return v==='home'?'#/':'#/'+v}
window.go=function(v,sc){show(v);var h=hashFor(v);if(location.hash!==h&&!(v==='home'&&(location.hash===''||location.hash==='#')))history.pushState(null,'',h);if(sc){var t=document.getElementById(sc);t&&t.scrollIntoView()}else window.scrollTo(0,0)};
function route(){var h=location.hash.replace(/^#\/?/,''),m=h.match(/^model\/(\d+)$/);
 if(m){renderModel(+m[1]);show('model');if(MODELS[+m[1]])document.title=MODELS[+m[1]].n+' | سوبر ماتريس';window.scrollTo(0,0);return}
 if(VIEWS.indexOf(h)>-1&&h!=='model'){show(h)}else{show('home')}window.scrollTo(0,0)}
window.addEventListener('hashchange',route);window.addEventListener('popstate',route);
try{$$('a[href*="wa.me/"]').forEach(function(a){a.href=a.href.replace(/wa\.me\/\d+/,'wa.me/'+WA)})}catch(e){}
// menu + footer links
var extra=[['خدمة ما بعد البيع','service'],['اختار مرتبتك','pick'],['اطلب عرض سعر','quote'],['الضمان وخدمة ما بعد البيع','guarantee'],['الاستبدال والاسترجاع','returns'],['اتصل بنا','contact'],['سياسة الخصوصية','privacy']];
var hp=$('.hm-p');if(hp)extra.forEach(function(x){var a=document.createElement('a');a.textContent=x[0];a.href='#/'+x[1];a.onclick=function(){$('.hm-o').classList.remove('on')};hp.appendChild(a)});
/* الفوتر بقى بأعمدة في index.html، مفيش روابط زيادة */
// home entry points
var tw=$('.ht-w');if(tw){var e=document.createElement('div');e.className='ex-acts';e.style.padding='10px 0';e.innerHTML='<a class="sm-btn sm-btn-main" href="#/pick">اختار مرتبتك</a><a class="sm-btn sm-btn-ghost" href="#/quote">اطلب عرض سعر</a>';tw.appendChild(e)}
addLinks();new MutationObserver(addLinks).observe(main,{childList:true,subtree:true});
route();
})();

/* ============================================================
   شرايط المقاسات (مفرد / مزدوج / كينج / سوبر كينج)
   وفلاتر الموديلات (العرض، الطول، الارتفاع، السعر)
   ============================================================ */
(function(){
  if(typeof SM_DATA==='undefined'||!SM_DATA.groups)return;
  function boot(){
    var catS=document.getElementById('cat-super'),catM=document.getElementById('cat-master');
    if(!catS||!catM||!catS.parentNode)return;
    if(document.getElementById('fxWrap'))return;
    var SIZES=(SM_DATA.sizes||[]).slice();
    var LENS=[190,195,200];
    var LINE={},HEIGHTS=[],P0=null,P1=null;
    ['super','master'].forEach(function(k){
      (SM_DATA.groups[k]||[]).forEach(function(g){
        (g.lines||[]).forEach(function(l){
          LINE[l.name]=l;
          (l.variants||[]).forEach(function(v){
            if(HEIGHTS.indexOf(v.h)<0)HEIGHTS.push(v.h);
            (v.p||[]).forEach(function(p){
              if(typeof p!=='number')return;
              if(P0===null||p<P0)P0=p;
              if(P1===null||p>P1)P1=p;
            });
          });
        });
      });
    });
    if(P0===null||P0>=P1)return;
    HEIGHTS.sort(function(a,b){return a-b});
    var BANDS=[
      {t:'مفرد',w:[100,120]},
      {t:'مزدوج',w:[140,150,160]},
      {t:'كينج',w:[170,180]},
      {t:'سوبر كينج',w:[190,200]}
    ];
    var S={ws:null,h:null,len:null,lo:P0,hi:P1};
    var fmtn=function(n){return Number(n).toLocaleString('en-US')};
    var clamp=function(v){v=Math.round(v/100)*100;if(v<P0)v=P0;if(v>P1)v=P1;return v};

    var css=''
    +'.sm-fx{max-width:100%;margin:0;padding:0}'
    +'.sm-fx-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:4px 0 6px}'
    +'.fx-toggle{min-height:44px;padding:0 16px;border-radius:999px;border:1.5px solid #e6d3bb;background:#fff6ec;color:var(--ot);font-family:inherit;font-size:14.5px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:6px;margin-bottom:6px}'
    +'.fx-badge{min-width:20px;height:20px;border-radius:999px;background:var(--o);color:#111;font-size:12px;font-weight:800;display:none;align-items:center;justify-content:center;padding:0 5px}'
    +'.fx-badge.on{display:inline-flex}'
    +'.sm-fx-body{display:block}'
    +'.sm-fx-main{min-width:0}'
    +'.sm-fx-side{display:none;background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px;margin:4px 0 10px;scroll-margin-top:150px}'
    +'.sm-fx-side.open{display:block}'
    +'.fx-h{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px}'
    +'.fx-h b{font-size:16px}'
    +'.fx-clear{border:0;background:none;color:var(--ot);font-family:inherit;font-size:13.5px;font-weight:800;cursor:pointer;text-decoration:underline;padding:6px 2px}'
    +'.fx-g{padding:10px 0 6px;border-top:1px solid #f0e6d9}'
    +'.fx-g:first-of-type{border-top:0}'
    +'.fx-l{margin:0 0 6px;font-size:13.5px;font-weight:800;color:var(--ink)}'
    +'.fx-w{display:flex;flex-wrap:wrap;gap:6px}'
    +'.fx-b{min-height:38px;min-width:44px;padding:0 10px;border-radius:10px;border:1px solid #d9cdbd;background:#fff;color:var(--ink);font-family:inherit;font-size:14px;font-weight:700;cursor:pointer}'
    +'.fx-b.on{background:var(--o);border-color:var(--o);color:#111}'
    +'.fx-note{margin:6px 0 0;font-size:12px;line-height:1.5;color:var(--mut)}'
    +'.fx-price label{display:block;font-size:12.5px;font-weight:700;color:var(--mut);margin:8px 0 2px}'
    +'.fx-price bdi{color:var(--ot);font-weight:800}'
    +'.fx-price input{width:100%;accent-color:#f58a07;height:30px}'
    +'.fx-sum{margin:6px 0 0;font-size:13.5px;color:var(--mut);line-height:1.6}'
    +'.fx-sum b{color:var(--ink)}'
    +'.fx-empty{display:none;background:#fff6ec;border:1px solid var(--line);border-inline-start:4px solid #f58a07;border-radius:12px;padding:12px 14px;margin:10px 0 0;font-size:14px;line-height:1.7}'
    +'.fx-empty.on{display:block}'
    +'.fx-empty a{color:var(--ot);font-weight:800;text-decoration:underline}'
    +'.fx-off{display:none!important}'
    +'@media (min-width:900px){'
    +'.sm-fx-bar{padding:4px 0 6px}'
    +'.sm-fx-body{display:flex;gap:20px;align-items:flex-start}'
    +'.sm-fx-main{flex:1 1 auto;order:0}'
    +'.sm-fx-side{display:block!important;order:1;flex:0 0 226px;position:sticky;top:132px;margin:0;scroll-margin-top:130px}'
    +'.fx-toggle{display:none}'
    +'.sm-fx-side .sm-fx-side-in{display:block}'
    +'}';
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

    var wrap=document.createElement('div');wrap.className='sm-fx';wrap.id='fxWrap';
    var chips=BANDS.map(function(b,i){
      return '<button type="button" class="fx-chip" data-band="'+i+'" aria-pressed="false"><span>'+b.t+'</span><small>'+b.w[0]+'–'+b.w[b.w.length-1]+'</small></button>';
    }).join('');
    var wBtns='<button type="button" class="fx-b" data-w="all">الكل</button>'+SIZES.map(function(z){
      return '<button type="button" class="fx-b" data-wv="'+z+'">'+z+'</button>';
    }).join('');
    var lBtns='<button type="button" class="fx-b" data-l="all">الكل</button>'+LENS.map(function(z){
      return '<button type="button" class="fx-b" data-l="'+z+'">'+z+'</button>';
    }).join('');
    var hBtns='<button type="button" class="fx-b" data-h="all">الكل</button>'+HEIGHTS.map(function(z){
      return '<button type="button" class="fx-b" data-h="'+z+'">'+z+'</button>';
    }).join('');
    wrap.innerHTML=''
      +'<div class="sm-fx-bar">'
      +'<button type="button" class="fx-toggle" id="fxToggle" aria-expanded="false" aria-controls="fxSide">الفلاتر <span class="fx-badge" id="fxBadge">0</span></button>'
      +'</div>'
      +'<div class="sm-fx-body">'
      +'<aside class="sm-fx-side" id="fxSide">'
      +'<div class="sm-fx-side-in">'
      +'<div class="fx-h"><b>الفلاتر</b><button type="button" class="fx-clear" id="fxClear">مسح الفلاتر</button></div>'
      +'<div class="fx-g"><p class="fx-l">العرض (سم)</p><div class="fx-w" id="fxW">'+wBtns+'</div></div>'
      +'<div class="fx-g"><p class="fx-l">الطول (سم)</p><div class="fx-w" id="fxL">'+lBtns+'</div><p class="fx-note">كل الموديلات بتتعمل بطول 190 و195 و200 سم، والسعر ما بيتغيرش بالطول.</p></div>'
      +'<div class="fx-g"><p class="fx-l">الارتفاع (سم)</p><div class="fx-w" id="fxH">'+hBtns+'</div></div>'
      +'<div class="fx-g"><p class="fx-l">السعر — بيبدأ من</p><div class="fx-price">'
      +'<label>من <bdi id="fxLoV">'+fmtn(P0)+'</bdi> جنيه<input type="range" id="fxLo" min="'+P0+'" max="'+P1+'" step="100" value="'+P0+'"></label>'
      +'<label>لحد <bdi id="fxHiV">'+fmtn(P1)+'</bdi> جنيه<input type="range" id="fxHi" min="'+P0+'" max="'+P1+'" step="100" value="'+P1+'"></label>'
      +'</div></div>'
      +'<p class="fx-note">السعر اللي بيتفلتر عليه هو أقل سعر للموديل بالمقاس اللي مختاره.</p>'
      +'</div>'
      +'</aside>'
      +'<div class="sm-fx-main" id="fxMain">'
      +'<p class="fx-sum" id="fxSum"></p>'
      +'<div class="fx-empty" id="fxEmpty">مفيش موديل بالمواصفات دي. جرّب فلتر تاني، أو <a href="https://wa.me/201020983644" target="_blank" rel="noopener">اسألنا على واتساب</a> وإحنا نرشحلك.</div>'
      +'</div>'
      +'</div>';
    catS.parentNode.insertBefore(wrap,catS);
    var main=document.getElementById('fxMain');
    main.appendChild(catS);main.appendChild(catM);
    // الأقسام اللي اتغير مكانها بتحتاج تتشاف من جديد عشان تظهر (.rv -> .in)
    if('IntersectionObserver' in window){
      var io2=new IntersectionObserver(function(es){
        es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io2.unobserve(e.target)}})
      },{threshold:0.02});
      main.querySelectorAll('.rv').forEach(function(e){io2.observe(e)});
    }else{
      main.querySelectorAll('.rv').forEach(function(e){e.classList.add('in')});
    }
    var sum=document.getElementById('fxSum'),empty=document.getElementById('fxEmpty');
    var side=document.getElementById('fxSide'),tog=document.getElementById('fxToggle'),badge=document.getElementById('fxBadge');
    var cards=[].slice.call(main.querySelectorAll('.sm-card')).map(function(el){
      var h=el.querySelector('h3');
      var name=h?h.textContent.trim():'';
      return {el:el,line:LINE[name]||null};
    });
    if(!cards.length)return;

    function priceFor(line){
      if(!line||!line.variants||!line.variants.length)return null;
      var idx=[];
      if(S.ws){S.ws.forEach(function(w){var i=SIZES.indexOf(w);if(i>-1)idx.push(i)})}else{SIZES.forEach(function(z,i){idx.push(i)})}
      var best=null;
      line.variants.forEach(function(v){
        if(S.h&&v.h!==S.h)return;
        idx.forEach(function(i){
          var p=(v.p||[])[i];
          if(typeof p==='number'&&(best===null||p<best))best=p;
        });
      });
      return best;
    }
    function hasHeight(line){
      if(!S.h)return true;
      return !!(line&&line.variants&&line.variants.some(function(v){return v.h===S.h}));
    }
    function bandOn(i){
      if(!S.ws)return false;
      var b=BANDS[i].w;
      if(S.ws.length!==b.length)return false;
      return b.every(function(w){return S.ws.indexOf(w)>-1});
    }
    function paint(){
      [].slice.call(document.querySelectorAll('[data-band]')).forEach(function(c){
        var on=bandOn(+c.dataset.band);
        c.classList.toggle('on',on);c.setAttribute('aria-pressed',on?'true':'false');
      });
      [].slice.call(wrap.querySelectorAll('#fxW .fx-b')).forEach(function(b){
        var v=b.dataset.wv;
        b.classList.toggle('on',v===undefined?(!S.ws):(!!S.ws&&S.ws.indexOf(+v)>-1));
      });
      [].slice.call(wrap.querySelectorAll('#fxL .fx-b')).forEach(function(b){
        b.classList.toggle('on',b.dataset.l==='all'?(!S.len):(+b.dataset.l===S.len));
      });
      [].slice.call(wrap.querySelectorAll('#fxH .fx-b')).forEach(function(b){
        b.classList.toggle('on',b.dataset.h==='all'?(!S.h):(+b.dataset.h===S.h));
      });
      document.getElementById('fxLo').value=S.lo;document.getElementById('fxHi').value=S.hi;
      document.getElementById('fxLoV').textContent=fmtn(S.lo);
      document.getElementById('fxHiV').textContent=fmtn(S.hi);
      var n=0;
      if(S.ws)n++;if(S.len)n++;if(S.h)n++;if(S.lo>P0||S.hi<P1)n++;
      badge.textContent=n;badge.classList.toggle('on',n>0);
    }
    function apply(){
      var wIdx=(S.ws&&S.ws.length)?SIZES.indexOf(S.ws[0]):null;
      cards.forEach(function(o){
        var ok=hasHeight(o.line);
        if(ok){
          var p=priceFor(o.line);
          ok=(p!==null&&p>=S.lo&&p<=S.hi);
        }
        o.el.classList.toggle('fx-off',!ok);
      });
      if(typeof window.SM_setWidth==='function')window.SM_setWidth(wIdx===null?null:SIZES[wIdx]);
      var shown=cards.filter(function(o){return !o.el.classList.contains('fx-off')}).length;
      main.querySelectorAll('.sm-lines').forEach(function(l){
        var any=[].slice.call(l.children).some(function(c){return !c.classList.contains('fx-off')});
        l.classList.toggle('fx-off',!any);
        var p=l.previousElementSibling;
        if(p&&p.classList&&p.classList.contains('sm-gt'))p.classList.toggle('fx-off',!any);
      });
      var total=cards.length;
      var head='<b>الموديلات المطابقة: <bdi>'+shown+'</bdi> من <bdi>'+total+'</bdi></b>';
      var extra='';
      if(S.ws){
        var lbl=S.ws.length===1?('عرض <bdi>'+S.ws[0]+'</bdi> سم'):('عرض <bdi>'+S.ws[0]+'</bdi> لحد <bdi>'+S.ws[S.ws.length-1]+'</bdi> سم');
        extra=' · السعر المعروض لكل موديل بقى على '+lbl;
      }
      if(S.h)extra+=' · ارتفاع <bdi>'+S.h+'</bdi> سم';
      sum.innerHTML=head+extra+'<br><span>كل الموديلات بتتعمل بكل العروض من <bdi>'+SIZES[0]+'</bdi> لـ<bdi>'+SIZES[SIZES.length-1]+'</bdi> سم، فاختيار العرض بيغيّر السعر المعروض مش عدد الموديلات.</span>';
      empty.classList.toggle('on',shown===0);
      paint();
    }
    wrap.addEventListener('click',function(e){
      var t=e.target.closest?e.target.closest('button'):null;
      if(!t)return;
      if(t.classList.contains('fx-chip')){
        var i=+t.dataset.band;
        S.ws=bandOn(i)?null:BANDS[i].w.slice();
        apply();return;
      }
      if(t.dataset.wv!==undefined){
        var w=+t.dataset.wv;
        S.ws=(S.ws&&S.ws.length===1&&S.ws[0]===w)?null:[w];
        apply();return;
      }
      if(t.dataset.w==='all'){S.ws=null;apply();return}
      if(t.dataset.l!==undefined){S.len=(t.dataset.l==='all'||S.len===+t.dataset.l)?null:+t.dataset.l;apply();return}
      if(t.dataset.h!==undefined){S.h=(t.dataset.h==='all'||S.h===+t.dataset.h)?null:+t.dataset.h;apply();return}
      if(t.id==='fxClear'){S.ws=null;S.len=null;S.h=null;S.lo=P0;S.hi=P1;apply();return}
      if(t.id==='fxToggle'){
        var open=side.classList.toggle('open');
        t.setAttribute('aria-expanded',open?'true':'false');
        if(open)setTimeout(function(){side.scrollIntoView({block:'start',behavior:'smooth'})},60);
        return;
      }
    });
    document.getElementById('fxLo').addEventListener('input',function(){
      S.lo=clamp(+this.value);
      if(S.lo>S.hi)S.hi=S.lo;
      apply();
    });
    document.getElementById('fxHi').addEventListener('input',function(){
      S.hi=clamp(+this.value);
      if(S.hi<S.lo)S.lo=S.hi;
      apply();
    });
    document.addEventListener('click',function(e){
      var c=e.target.closest?e.target.closest('[data-band]'):null;
      if(!c)return;
      var i=+c.dataset.band;
      S.ws=bandOn(i)?null:BANDS[i].w.slice();
      apply();
    });
    apply();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
