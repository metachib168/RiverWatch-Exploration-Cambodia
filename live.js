/* Live sensors: shows dashboard.html inside the #live section.
   It loads when the visitor gets close to it, follows the language buttons, and is always as high as its content. */
(function(){
  var f=document.getElementById("livef"),a=document.getElementById("livea"),box=document.getElementById("live");
  if(!f)return;
  var near=false;
  function lang(){return document.documentElement.lang==="km"?"km":"en"}
  function load(){
    a.href="dashboard.html?lang="+lang();
    if(!near)return;
    var src=f.dataset.src+"?embed=1&lang="+lang();
    if(f.getAttribute("src")!==src)f.setAttribute("src",src);
  }
  addEventListener("message",function(e){
    if(e.source!==f.contentWindow||!e.data)return;
    if(e.data.riverwatch==="height"&&e.data.height>0)f.style.height=Math.min(6000,e.data.height)+"px";
    if(e.data.riverwatch==="top")box.scrollIntoView({block:"start"});
  });
  new MutationObserver(load).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){near=true;io.disconnect();load()}},{rootMargin:"800px"});
    io.observe(f);
  }else near=true;
  load();
})();
