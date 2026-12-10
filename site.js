
/* Shared behaviour: loader, mobile nav, watchlist, reveals, counters. */
(function(){
  "use strict";
  /* ---------- Loader ---------- */
  var loader=document.getElementById("loader");
  var loaderHidden=false;
  function hideLoader(){
    if(loaderHidden||!loader)return; loaderHidden=true;
    loader.classList.add("done");
    setTimeout(function(){ if(loader.parentNode)loader.parentNode.removeChild(loader); },650);
  }
  window.addEventListener("load",function(){ setTimeout(hideLoader,350); });
  setTimeout(hideLoader,2800); /* never trap the user behind the loader */
  function showLoader(){
    if(!loader||!loader.parentNode)return;
    loader.classList.remove("done");
  }

  /* ---------- Smooth page transitions for internal links ---------- */
  document.addEventListener("click",function(e){
    var a=e.target.closest("a"); if(!a)return;
    var href=a.getAttribute("href"); if(!href)return;
    if(a.target==="_blank"||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
    if(href.charAt(0)==="#"||href.indexOf("://")!==-1||href.indexOf("mailto:")===0)return;
    if(!/\.html(\?|#|$)/.test(href))return;
    e.preventDefault(); showLoader();
    setTimeout(function(){ window.location.href=href; },240);
  });

  /* ---------- Mobile nav ---------- */
  var toggle=document.getElementById("navToggle"), links=document.getElementById("navLinks");
  if(toggle&&links){
    toggle.addEventListener("click",function(){
      var open=links.classList.toggle("open");
      toggle.setAttribute("aria-expanded",open?"true":"false");
      toggle.setAttribute("aria-label",open?"Close menu":"Open menu");
    });
    links.addEventListener("click",function(e){
      if(e.target.closest("a")){ links.classList.remove("open"); toggle.setAttribute("aria-expanded","false"); }
    });
  }

  /* ---------- Active nav link ---------- */
  var path=(window.location.pathname.split("/").pop()||"index.html").split("?")[0];
  document.querySelectorAll("[data-nav]").forEach(function(a){
    var key=a.getAttribute("data-nav");
    if((path==="index.html"&&key==="index")||(path==="archive.html"&&key==="archive")||(path==="categories.html"&&key==="categories")||(path==="category.html"&&key==="categories")||(path==="film.html"&&key==="archive"))a.classList.add("active");
  });

  /* ---------- Scroll reveals (guarded) ---------- */
  function revealAll(){ document.querySelectorAll(".rv:not(.in)").forEach(function(el){ el.classList.add("in"); }); }
  if("IntersectionObserver" in window){
    var rio=new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("in"); rio.unobserve(en.target); } }); },{threshold:.12});
    document.querySelectorAll(".rv").forEach(function(el){ rio.observe(el); });
    setTimeout(revealAll,2200);
  } else { revealAll(); }

  /* ---------- Animated counters (guarded) ---------- */
  if("IntersectionObserver" in window){
    var cio=new IntersectionObserver(function(es){ es.forEach(function(en){
      if(!en.isIntersecting)return; cio.unobserve(en.target);
      var end=+en.target.dataset.count, n=0;
      var t=setInterval(function(){ n+=4; if(n>=end){ n=end; clearInterval(t); } en.target.textContent=n; },20);
    }); },{threshold:.5});
    document.querySelectorAll("[data-count]").forEach(function(el){ cio.observe(el); });
  } else {
    document.querySelectorAll("[data-count]").forEach(function(el){ el.textContent=el.dataset.count; });
  }

  /* ---------- Watchlist (persisted across pages) ---------- */
  var KEY="oscarGoldWatchlist";
  function loadFavs(){ try{ return new Set(JSON.parse(localStorage.getItem(KEY)||"[]")); }catch(err){ return new Set(); } }
  window.OGFavs={
    set:loadFavs(),
    has:function(tt){ return this.set.has(tt); },
    toggle:function(tt){ if(this.set.has(tt))this.set.delete(tt); else this.set.add(tt); try{ localStorage.setItem(KEY,JSON.stringify(Array.from(this.set))); }catch(err){} },
    count:function(){ return this.set.size; }
  };
  window.refreshFavButtons=function(){
    document.querySelectorAll("[data-fav]").forEach(function(b){
      var on=window.OGFavs.has(b.dataset.fav);
      if(b.classList.contains("heart")){ b.classList.toggle("on",on); b.textContent=on?"\u2665":"\u2661"; }
      else if(b.id==="favBtn"){ b.textContent=on?"\u2665 In your watchlist":"\u2661 Add to watchlist"; }
    });
  };
  document.addEventListener("click",function(e){
    var fav=e.target.closest("[data-fav]");
    if(!fav)return;
    e.stopPropagation();
    window.OGFavs.toggle(fav.dataset.fav);
    window.refreshFavButtons();
    if(typeof window.__archiveRender==="function")window.__archiveRender();
  });

  /* ---------- Shared film card ---------- */
  window.filmCardHTML=function(m){
    var on=window.OGFavs.has(m.tt);
    return `<article class="film" data-tt="${m.tt}" tabindex="0" role="link" aria-label="${m.title} — open film page">
    ${posterHTML(m)}
    <h4>${m.title}</h4>
    <div class="f-meta">${m.year} &middot; ${m.director}</div>
    <p class="f-note">${m.note}</p>
    <div class="f-actions">
      <a class="f-imdb" href="${imdb(m)}" target="_blank" rel="noopener"><span class="bdg">IMDb</span> IMDb &#8599;</a>
      <button class="heart${on?" on":""}" data-fav="${m.tt}" type="button" aria-label="Save ${m.title} to watchlist">${on?"\u2665":"\u2661"}</button>
    </div>
  </article>`;
  };
})();
