/* ============ سلوك الصفحة: الهيدر، البحث، القائمة، الشريط السفلي ============ */
(function(){
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var nav=$('.sm-nav');
  window.addEventListener('scroll',function(){if(nav)nav.classList.toggle('sc',window.scrollY>4)},{passive:true});

  function goTo(v,sc){
    if(typeof window.go==='function'){window.go(v||'home',sc||null);return}
    $$('.sm-page-view').forEach(function(e){e.classList.toggle('on',e.id==='v-'+(v||'home'))});
    if(sc){var t=document.getElementById(sc);if(t)t.scrollIntoView()}
  }
  window.smGo=goTo;

  /* كل روابط data-go */
  $$('[data-go]').forEach(function(a){
    a.addEventListener('click',function(e){
      e.preventDefault();
      goTo(a.dataset.go,a.dataset.scroll);
      setActive(a.dataset.go==='home'?(a.dataset.scroll==='models'?'models':'home'):'home');
    });
  });

  /* القائمة الجانبية */
  var drawer=$('#drawer'),menuBtn=$('#menuBtn');
  if(menuBtn&&drawer){
    menuBtn.addEventListener('click',function(){drawer.classList.add('on')});
    drawer.addEventListener('click',function(e){if(e.target===drawer)drawer.classList.remove('on')});
    $$('a',drawer).forEach(function(a){a.addEventListener('click',function(){drawer.classList.remove('on')})});
  }

  /* الشريط السفلي */
  var bar=$('.bottom-bar');
  function setActive(k){if(!bar)return;$$('a',bar).forEach(function(a){a.classList.toggle('on',a.dataset.k===k)})}
  if(bar){
    $$('a',bar).forEach(function(a){
      a.addEventListener('click',function(){
        var k=a.dataset.k;
        if(k==='wa'){window.open('https://wa.me/201020983644','_blank');return}
        setActive(k);
        if(k==='home'){goTo('home');window.scrollTo({top:0,behavior:'smooth'})}
        else if(k==='search'){goTo('home');var i=$('#hs');if(i){i.scrollIntoView({block:'center',behavior:'smooth'});setTimeout(function(){i.focus()},300)}}
        else if(k==='factory'){goTo('home','factory')}
        else goTo('home','models');
      });
    });
  }

  /* البحث في الموديلات */
  var hs=$('#hs'),none=$('#searchNone');
  if(hs){
    hs.addEventListener('input',function(){
      var q=this.value.trim();
      var n=0;
      $$('.card').forEach(function(c){
        var name=(c.dataset.model||'');
        var group=(c.querySelector('.card-tag')||{}).textContent||'';
        var ok=!q||name.indexOf(q)>-1||group.indexOf(q)>-1;
        c.classList.toggle('sm-off',!ok);
        if(ok)n++;
      });
      $$('.sm-lines').forEach(function(l){
        var any=$$('.card',l).some(function(c){return !c.classList.contains('sm-off')});
        l.style.display=any?'':'none';
        var p=l.previousElementSibling;
        if(p&&p.classList&&p.classList.contains('sm-gt'))p.style.display=any?'':'none';
      });
      if(none)none.style.display=(q&&!n)?'block':'none';
      if(q){goTo('home','models')}
    });
  }

  /* الأزرار العائمة بتختفي عند الفوتر عشان متغطيش آخر سطور */
  (function(){
    var fl=document.querySelector('.float'), ft=document.querySelector('.sm-foot')||document.querySelector('footer');
    if(fl&&ft&&'IntersectionObserver' in window){
      new IntersectionObserver(function(es){
        es.forEach(function(e){fl.classList.toggle('is-hidden',e.isIntersecting)});
      },{rootMargin:'0px 0px -30px 0px'}).observe(ft);
    }
  })();

  /* وضع الكمبيوتر على الموبايل */
  (function(){
    var btns=document.querySelectorAll('[data-view-toggle]');
    if(!btns.length)return;
    var isDesk=document.documentElement.getAttribute('data-view')==='desktop';
    Array.prototype.forEach.call(btns,function(b){
      b.textContent=isDesk?'وضع الموبايل':'وضع الكمبيوتر';
      b.addEventListener('click',function(ev){
        ev.preventDefault();
        try{
          if(isDesk){localStorage.removeItem('sm-view')}
          else{localStorage.setItem('sm-view','desktop')}
        }catch(e){}
        location.reload();
      });
    });
  })();

  /* زر الهيرو */
  var hm=$('#heroModels');
  if(hm)hm.addEventListener('click',function(e){e.preventDefault();goTo('home','models');setActive('models')});
})();
