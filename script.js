const $=s=>document.querySelector(s);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
const nav=$("#nav"),bar=$("#progress");
addEventListener("scroll",()=>{nav.classList.toggle("solid",scrollY>30);const h=document.documentElement;bar.style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+"%"},{passive:true});
const links=$("#links");$("#burger").onclick=()=>links.classList.toggle("open");links.onclick=()=>links.classList.remove("open");
const secs=[...document.querySelectorAll("main section[id]")];
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll("#links a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});secs.forEach(s=>so.observe(s));
const g=$("#glow");addEventListener("pointermove",e=>{g.style.left=e.clientX+"px";g.style.top=e.clientY+"px"});
if(matchMedia("(hover:hover)").matches)document.querySelectorAll("[data-tilt]").forEach(c=>{c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateY(${x*5}deg) rotateX(${-y*5}deg) translateY(-4px)`});c.addEventListener("pointerleave",()=>c.style.transform="")});

const certs=[
 {t:"Network Infrastructure, summer training",o:"ITIDA and NTI. 26 July to 20 August 2026, 120 hours, score 90.5%",img:"cert-network-infrastructure.jpg"},
 {t:"React Front-End Development",o:"Digital Egypt Pioneers Initiative (DEPI)",a:"DEPI"},
 {t:"Software React",o:"Rowad Misr Digital Initiative",a:"Rowad Misr"},
 {t:"CCNA: Enterprise Networking, Security and Automation",o:"National Telecommunication Institute (NTI), Cisco Networking Academy",a:"NTI x Cisco"}];
document.getElementById("certs").innerHTML=certs.map((c,i)=>`<article class="cert reveal d${i}">${c.img?`<a href="${c.img}" target="_blank" rel="noopener"><img src="${c.img}" alt="Certificate: ${c.t}" loading="lazy"></a>`:`<div class="art"><div><em>${c.a}</em><small>Certificate</small></div></div>`}<div class="ct"><h3>${c.t}</h3><p>${c.o}</p></div></article>`).join("");
document.querySelectorAll(".cert.reveal").forEach(el=>io.observe(el));
