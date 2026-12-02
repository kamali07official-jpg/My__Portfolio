(function(){
var c=document.getElementById("net"),x=c.getContext("2d"),P=[],W,H,rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function rs(){W=c.width=c.offsetWidth;H=c.height=c.offsetHeight;P=[];var n=Math.min(70,Math.floor(W/16));for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4})}
function dr(){var col=getComputedStyle(document.documentElement).getPropertyValue("--mint").trim()||"#3DF2C0";x.clearRect(0,0,W,H);x.fillStyle=col;x.strokeStyle=col;
for(var i=0;i<P.length;i++){var a=P[i];if(!rm){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1}
x.globalAlpha=.7;x.beginPath();x.arc(a.x,a.y,2,0,6.3);x.fill();
for(var j=i+1;j<P.length;j++){var b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<130){x.globalAlpha=(1-d/130)*.35;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}}
if(!rm)requestAnimationFrame(dr)}
rs();dr();addEventListener("resize",function(){rs();if(rm)dr()});
var R=["Aspiring Software Developer","AI & Data Enthusiast"],ri=0,ci=0,del=false,t=document.getElementById("t");
function ty(){var s=R[ri];if(rm){t.textContent=s;return}
t.textContent=s.slice(0,ci);if(!del&&ci<s.length){ci++;setTimeout(ty,70)}else if(!del){del=true;setTimeout(ty,1400)}else if(ci>0){ci--;setTimeout(ty,35)}else{del=false;ri=(ri+1)%R.length;setTimeout(ty,300)}}
ty();
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("on");e.target.querySelectorAll("[data-n]").forEach(function(el){var n=parseFloat(el.dataset.n),f=n%1!==0,k=0;var iv=setInterval(function(){k++;var v=n*k/30;el.textContent=f?v.toFixed(2):Math.round(v);if(k>=30){clearInterval(iv);el.textContent=f?n.toFixed(2):n}},30)});io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll(".rv").forEach(function(e){io.observe(e)});
})();
