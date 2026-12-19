(function(){
var b=document.body;requestAnimationFrame(function(){b.classList.add("ready")});
var hd=document.querySelector("header");
addEventListener("scroll",function(){hd.classList.toggle("small",scrollY>60)},{passive:true});
var bg=document.querySelector(".burger"),sh=document.querySelector(".sheet");
if(bg&&sh){bg.addEventListener("click",function(){var o=sh.classList.toggle("open");bg.classList.toggle("x",o);b.style.overflow=o?"hidden":""});}
document.querySelectorAll("a[href]").forEach(function(a){var h=a.getAttribute("href");if(!h||h[0]==="#"||h.indexOf("tel:")===0||h.indexOf("mailto:")===0||a.target==="_blank")return;
a.addEventListener("click",function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();b.classList.add("leaving");setTimeout(function(){location.href=h},320)});});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(el){io.observe(el)});
var c=document.getElementById("gl");if(!c)return;var x=c.getContext("2d"),W=0,H=0,DPR=Math.min(devicePixelRatio||1,2);
function size(){W=c.width=innerWidth*DPR;H=c.height=innerHeight*DPR;c.style.width=innerWidth+"px";c.style.height=innerHeight+"px"}size();addEventListener("resize",size);
var acc=getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()||"#E2673A";
var m=acc.match(/^#(..)(..)(..)$/);var rgb=m?[parseInt(m[1],16),parseInt(m[2],16),parseInt(m[3],16)]:[226,103,58];
var pts=[],R=1,r=.42,N=34,M=14,i,j;for(i=0;i<N;i++){for(j=0;j<M;j++){var u=i/N*Math.PI*2,v=j/M*Math.PI*2;pts.push([(R+r*Math.cos(v))*Math.cos(u),(R+r*Math.cos(v))*Math.sin(u),r*Math.sin(v)]);}}
function P(a,b){return a*M+b}var edges=[];for(i=0;i<N;i++){for(j=0;j<M;j++){edges.push([P(i,j),P((i+1)%N,j)]);edges.push([P(i,j),P(i,(j+1)%M)]);}}
var mx=0,my=0,tx=0,ty=0,rot=0,red=matchMedia("(prefers-reduced-motion: reduce)").matches;
addEventListener("mousemove",function(e){tx=(e.clientX/innerWidth-.5)*.9;ty=(e.clientY/innerHeight-.5)*.7});
function frame(t){requestAnimationFrame(frame);if(red)return;mx+=(tx-mx)*.05;my+=(ty-my)*.05;rot+=.002+Math.abs(mx)*.004;
x.clearRect(0,0,W,H);var wide=innerWidth>860;var cx=W*(wide?.7:.5),cy=H*(wide?.44:.32),sc=Math.min(W,H)*(wide?.22:.3);
var ry=rot+mx*.6,rx=-.42+my*.35,cy1=Math.cos(ry),sy1=Math.sin(ry),cx1=Math.cos(rx),sx1=Math.sin(rx),pr=[];
for(i=0;i<pts.length;i++){var p=pts[i],X=p[0],Y=p[1],Z=p[2],x1=X*cy1-Z*sy1,z1=X*sy1+Z*cy1,y1=Y*cx1-z1*sx1,z2=Y*sx1+z1*cx1,k=1200/(1200+z2*sc*1.6);pr.push([cx+x1*sc*k,cy+y1*sc*k,z2]);}
for(i=0;i<edges.length;i++){var a=pr[edges[i][0]],d=pr[edges[i][1]],dp=(a[2]+d[2])/2;var al=Math.max(.03,Math.min(.6,(1.25-dp)*.4));
x.strokeStyle="rgba("+rgb[0]+","+rgb[1]+","+rgb[2]+","+al.toFixed(3)+")";x.lineWidth=(dp<-.1?1.3:.65)*DPR;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(d[0],d[1]);x.stroke();}
var g=x.createRadialGradient(cx,cy,0,cx,cy,sc*1.6);g.addColorStop(0,"rgba("+rgb[0]+","+rgb[1]+","+rgb[2]+",.14)");g.addColorStop(1,"rgba("+rgb[0]+","+rgb[1]+","+rgb[2]+",0)");
x.fillStyle=g;x.beginPath();x.arc(cx,cy,sc*1.6,0,6.2832);x.fill();}requestAnimationFrame(frame);
})();