var HERO_IMAGE="images/hero-dredger.jpg",HERO_VIDEO="";
var NS="http://www.w3.org/2000/svg";
(function(){
  var svg=document.getElementById("logo"),g=document.createElementNS(NS,"g");
  for(var i=0;i<10;i++){var r=document.createElementNS(NS,"rect");r.setAttribute("x",-4);r.setAttribute("y",-48);r.setAttribute("width",8);r.setAttribute("height",12);r.setAttribute("rx",1.5);r.setAttribute("fill","currentColor");r.setAttribute("transform","rotate("+(i*36)+")");g.appendChild(r)}
  var c=document.createElementNS(NS,"circle");c.setAttribute("r",38);c.setAttribute("fill","none");c.setAttribute("stroke","currentColor");c.setAttribute("stroke-width",9);g.appendChild(c);svg.appendChild(g);
  var items=["Valves","Pipes","Water pumps","Hazardous-area cables","UV disinfection","Security solutions","Boats"],h="";
  for(var k=0;k<7;k++)h+="<span>"+items[k]+"</span><span><b>/</b></span>";
  document.getElementById("tk").innerHTML=h+h;
  var p=document.getElementById("photo");
  if(HERO_IMAGE && !p.querySelector("img"))p.style.backgroundImage="url('"+HERO_IMAGE+"')";
  if(HERO_VIDEO){var v=document.createElement("video");v.src=HERO_VIDEO;v.autoplay=v.muted=v.loop=v.playsInline=true;p.appendChild(v)}
})();
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll(".rv").forEach(function(el){io.observe(el)});
var hd=document.querySelector("header"),ph=document.getElementById("photo"),ly=0;
addEventListener("scroll",function(){var y=scrollY;hd.classList.toggle("hide",y>ly&&y>140);ly=y;if(y<innerHeight)ph.style.translate="0 "+(y*.25)+"px"},{passive:true});
document.querySelectorAll("[data-p]").forEach(function(b){b.addEventListener("click",function(){document.querySelector("select[name=p]").value=b.dataset.p;document.getElementById("quote").scrollIntoView({behavior:"smooth"})})});
document.getElementById("qf").addEventListener("submit",function(ev){
  ev.preventDefault();var f=ev.target;
  var m="Hello, I would like a quote.\nName: "+f.n.value+"\nOrganisation: "+f.o.value+"\nProduct: "+f.p.value+"\nQuantity: "+f.q.value+"\nDetails: "+f.d.value;
  window.open("https://wa.me/2348056563798?text="+encodeURIComponent(m),"_blank");
});

addEventListener("load",function(){setTimeout(function(){document.body.classList.add("ready")},900)});
document.getElementById("lgear").innerHTML=document.getElementById("logo").innerHTML;
var RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,to=+el.dataset.to,t0=null;if(RM){el.textContent=to;return}(function step(t){t0=t0||t;var p=Math.min((t-t0)/1400,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)})(performance.now())})},{threshold:.5});
document.querySelectorAll("[data-to]").forEach(function(el){co.observe(el)});
var PD={"Valves and pipes":["Valves, valve maintenance machines and pipes for industrial lines.",["Valves from Fluidchem","Valve maintenance machines","Pipes from TBCC"]],"Pumps and water treatment":["Pumps and water treatment equipment for utilities, industry and waterways.",["Water pumps from Xylem","Ultraviolet disinfection equipment from Microtek Process Ltd","Water dredgers"]],"Hazardous-area cables and security":["Equipment for hazardous areas and site security.",["Cables rated for hazardous areas","Security solutions"]],"Boats, lighting and aerial":["Marine fabrication, lighting and aerial response equipment.",["Boat design and fabrication","Solar street lighting","Firefighting drones from Walkera"]]};
var dlg=document.getElementById("pd"),cur=null;
function openPD(k){var d=PD[k];cur=k;document.getElementById("pdt").textContent=k;document.getElementById("pdp").textContent=d[0];document.getElementById("pdl").innerHTML=d[1].map(function(x){return"<li>"+x+"</li>"}).join("");dlg.showModal()}
document.querySelectorAll(".prod").forEach(function(r){var k=r.querySelector("[data-p]").dataset.p;r.tabIndex=0;r.style.cursor="pointer";r.addEventListener("click",function(e){if(!e.target.closest("button"))openPD(k)});r.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target===r)openPD(k)})});
dlg.querySelector(".x").addEventListener("click",function(){dlg.close()});
dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()});
document.getElementById("pdq").addEventListener("click",function(){document.querySelector("select[name=p]").value=cur;dlg.close();document.getElementById("quote").scrollIntoView({behavior:"smooth"})});
if(matchMedia("(pointer:fine)").matches&&!RM){
var ring=document.createElement("div");ring.className="cur";document.body.appendChild(ring);var tx=0,ty=0,cx=0,cy=0,big=0;
addEventListener("mousemove",function(e){tx=e.clientX;ty=e.clientY;ring.style.opacity=1});
(function loop(){cx+=(tx-cx)*.18;cy+=(ty-cy)*.18;ring.style.transform="translate("+cx+"px,"+cy+"px) translate(-50%,-50%) scale("+(big?1.8:1)+")";requestAnimationFrame(loop)})();
document.querySelectorAll("a,button,.prod,.tile").forEach(function(el){el.addEventListener("mouseenter",function(){big=1});el.addEventListener("mouseleave",function(){big=0})});
document.querySelectorAll(".btn").forEach(function(b){b.addEventListener("mousemove",function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.25)+"px "+((e.clientY-r.top-r.height/2)*.35)+"px"});b.addEventListener("mouseleave",function(){b.style.translate=""})});
}
var dvid=document.getElementById("demov");
if(dvid&&!RM){new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var p=dvid.play();if(p&&p.catch)p.catch(function(){})}else dvid.pause()})},{threshold:.4}).observe(dvid)}
var nb=document.getElementById("nav-btn"),nv=document.getElementById("nav");
if(nb&&nv){
  nb.addEventListener("click",function(){
    var open=nv.classList.toggle("open");
    nb.setAttribute("aria-expanded",open);
    nb.textContent=open?"Close":"Menu";
  });
  nv.querySelectorAll("a").forEach(function(a){
    a.addEventListener("click",function(){
      nv.classList.remove("open");
      nb.setAttribute("aria-expanded","false");
      nb.textContent="Menu";
    });
  });
}

/* gallery cursor scroll: moving cursor left/right scrolls gallery, hover/touch expands */
(function(){
  var g=document.querySelector('.shots'); if(!g) return;
  var isDown=false, startX=0, startScroll=0;
  g.addEventListener('mousemove', function(e){
    if(isDown) return;
    var r=g.getBoundingClientRect();
    var x=(e.clientX-r.left)/r.width; // 0 left, 1 right
    var target=x*(g.scrollWidth-g.clientWidth);
    g.scrollLeft += (target-g.scrollLeft)*0.12;
  });
  g.addEventListener('mousedown', function(e){isDown=true;startX=e.clientX;startScroll=g.scrollLeft;});
  addEventListener('mouseup', function(){isDown=false;});
  g.addEventListener('mousemove', function(e){
    if(!isDown) return;
    g.scrollLeft=startScroll-(e.clientX-startX);
  });
  // touch / click expands the touched card
  g.querySelectorAll('.shot').forEach(function(s){
    s.addEventListener('mouseenter', function(){ s.classList.add('is-active'); });
    s.addEventListener('mouseleave', function(){ s.classList.remove('is-active'); });
    s.addEventListener('click', function(){
      g.querySelectorAll('.shot').forEach(function(o){o.classList.remove('is-active');});
      s.classList.add('is-active');
    });
  });
})();
