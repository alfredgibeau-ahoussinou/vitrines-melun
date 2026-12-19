(function(){
var b=document.body;requestAnimationFrame(function(){b.classList.add("ready")});
var hd=document.querySelector("header"),bar=document.getElementById("bar");
function onScroll(){var y=scrollY;hd.classList.toggle("small",y>60);var max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max>0?(y/max*100):0)+"%";}
addEventListener("scroll",onScroll,{passive:true});onScroll();
var bg=document.querySelector(".burger"),sh=document.querySelector(".sheet");
if(bg&&sh){bg.addEventListener("click",function(){var o=sh.classList.toggle("open");bg.classList.toggle("x",o);b.style.overflow=o?"hidden":""});}
document.querySelectorAll("a[href]").forEach(function(a){var h=a.getAttribute("href");if(!h||h[0]==="#"||h.indexOf("tel:")===0||h.indexOf("mailto:")===0||a.target==="_blank")return;
a.addEventListener("click",function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();b.classList.add("leaving");setTimeout(function(){location.href=h},300)});});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.1});
document.querySelectorAll(".rv").forEach(function(el){io.observe(el)});
document.querySelectorAll(".tile").forEach(function(el){el.addEventListener("mousemove",function(e){var r=el.getBoundingClientRect();var px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.style.transform="rotateY("+(px*7)+"deg) rotateX("+(-py*7)+"deg) translateZ(14px)";});
el.addEventListener("mouseleave",function(){el.style.transform="";});});
document.querySelectorAll(".btn").forEach(function(el){el.addEventListener("mousemove",function(e){var r=el.getBoundingClientRect();var px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.style.transform="translate("+(px*6)+"px,"+(py*4)+"px)";});
el.addEventListener("mouseleave",function(){el.style.transform="";});});
var demo=document.createElement("button");demo.className="demo";demo.type="button";demo.innerHTML="Maquette fictive <b>∞</b>";
var panel=document.createElement("div");panel.className="demo-panel";
panel.innerHTML="<strong>Ceci est une maquette</strong><p>Page de démonstration, créée pour montrer une direction. Les textes, les plats, les prestations et les horaires sont fictifs, rien n'est contractuel.</p><p>Le reste est personnalisable à l'infini <em>∞</em> : couleurs, typographies, textes, photos, animations, 3D, nombre de pages.</p>";
document.body.appendChild(panel);document.body.appendChild(demo);
demo.addEventListener("click",function(e){e.stopPropagation();panel.classList.toggle("open")});
document.addEventListener("click",function(){panel.classList.remove("open")});
panel.addEventListener("click",function(e){e.stopPropagation()});
var c=document.getElementById("gl");if(!c)return;var x=c.getContext("2d"),W=0,H=0,DPR=Math.min(devicePixelRatio||1,2);
function size(){W=c.width=innerWidth*DPR;H=c.height=innerHeight*DPR;c.style.width=innerWidth+"px";c.style.height=innerHeight+"px"}size();addEventListener("resize",size);
var acc=getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()||"#B4502F";
var m=acc.match(/^#(..)(..)(..)$/);var rgb=m?[parseInt(m[1],16),parseInt(m[2],16),parseInt(m[3],16)]:[180,80,47];
var N=30,M=13,R=1,r=.45,i,j,pts=[];for(i=0;i<N;i++){for(j=0;j<M;j++){var u=i/N*6.2832,v=j/M*6.2832;pts.push([(R+r*Math.cos(v))*Math.cos(u),(R+r*Math.cos(v))*Math.sin(u),r*Math.sin(v)]);}}
function P(a,d){return a*M+d}var quads=[];for(i=0;i<N;i++){for(j=0;j<M;j++){quads.push([P(i,j),P((i+1)%N,j),P((i+1)%N,(j+1)%M),P(i,(j+1)%M)]);}}
var mx=0,my=0,tx=0,ty=0,rot=0,prog=0,tp=0,red=matchMedia("(prefers-reduced-motion: reduce)").matches;
addEventListener("mousemove",function(e){tx=(e.clientX/innerWidth-.5)*.9;ty=(e.clientY/innerHeight-.5)*.7});
function frame(){requestAnimationFrame(frame);if(red)return;
var max=document.documentElement.scrollHeight-innerHeight;tp=max>0?Math.min(1,scrollY/max):0;prog+=(tp-prog)*.07;
mx+=(tx-mx)*.05;my+=(ty-my)*.05;rot+=.0024+Math.abs(mx)*.004;
x.clearRect(0,0,W,H);var wide=innerWidth>860;
var cx=W*(wide?(.7+prog*.16):.5),cy=H*(wide?(.4+prog*.1):.34),sc=Math.min(W,H)*(wide?(.26-prog*.05):(.32-prog*.06));
var ry=rot+prog*1.9+mx*.6,rx=-.5+my*.32+prog*.4,cy1=Math.cos(ry),sy1=Math.sin(ry),cx1=Math.cos(rx),sx1=Math.sin(rx),pr=[];
for(i=0;i<pts.length;i++){var p=pts[i],X=p[0],Y=p[1],Z=p[2],x1=X*cy1-Z*sy1,z1=X*sy1+Z*cy1,y1=Y*cx1-z1*sx1,z2=Y*sx1+z1*cx1,k=1200/(1200+z2*sc*1.4);pr.push([cx+x1*sc*k,cy+y1*sc*k,z2]);}
var list=[];for(i=0;i<quads.length;i++){var q=quads[i],a=pr[q[0]],d=pr[q[1]],e=pr[q[2]],f=pr[q[3]];list.push([((a[2]+d[2]+e[2]+f[2])/4),a,d,e,f]);}
list.sort(function(p1,p2){return p2[0]-p1[0]});
var fade=1-prog*.25;
for(i=0;i<list.length;i++){var t=list[i],z=t[0];var al=Math.max(.02,Math.min(.26,(1.35-z)*.16))*fade;
x.fillStyle="rgba("+rgb[0]+","+rgb[1]+","+rgb[2]+","+al.toFixed(3)+")";
x.beginPath();x.moveTo(t[1][0],t[1][1]);x.lineTo(t[2][0],t[2][1]);x.lineTo(t[3][0],t[3][1]);x.lineTo(t[4][0],t[4][1]);x.closePath();x.fill();}
x.lineWidth=.55*DPR;
for(i=0;i<list.length;i++){var s=list[i];var al2=Math.max(.03,Math.min(.5,(1.3-s[0])*.3))*fade;
x.strokeStyle="rgba("+rgb[0]+","+rgb[1]+","+rgb[2]+","+al2.toFixed(3)+")";
x.beginPath();x.moveTo(s[1][0],s[1][1]);x.lineTo(s[2][0],s[2][1]);x.lineTo(s[3][0],s[3][1]);x.lineTo(s[4][0],s[4][1]);x.closePath();x.stroke();}
}requestAnimationFrame(frame);
})();