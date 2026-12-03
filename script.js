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
 {t:"React Front-End Developer Trainee",o:"Digital Egypt Pioneers Initiative (DEPI), remote, Aug 2026 to present",a:"DEPI"},
 {t:"Software React",o:"Rowad Misr Digital Initiative",a:"Rowad Misr"},
 {t:"CCNA: Enterprise Networking, Security and Automation",o:"National Telecommunication Institute (NTI), Cisco Networking Academy",a:"NTI x Cisco"}];
document.getElementById("certs").innerHTML=certs.map((c,i)=>`<article class="cert reveal d${i}">${c.img?`<a href="${c.img}" target="_blank" rel="noopener"><img src="${c.img}" alt="Certificate: ${c.t}" loading="lazy"></a>`:`<div class="art"><div><em>${c.a}</em><small>Certificate</small></div></div>`}<div class="ct"><h3>${c.t}</h3><p>${c.o}</p></div></article>`).join("");
document.querySelectorAll(".cert.reveal").forEach(el=>io.observe(el));

/* Chatbot: scripted answers, no external services */
const BOT=[
 {k:["skill","tech","stack","know","react","javascript","html","css","tailwind","bootstrap","language","python","java","dart","c++","tool"],a:"Amr works mainly with HTML5, CSS3, JavaScript (ES6+), React, Next.js, Bootstrap and Tailwind CSS, plus Git and GitHub. He also lists Dart, Python, Java and C++ as languages he uses. Front-end is his main focus."},
 {k:["project","work","portfolio","demo","built","build","example"],a:"Four live demo projects, all personal practice projects with fictional brands: Verdea (organic store), Ember Roasters (coffee shop landing page), Pocketwise (expense tracker) and Maison Noor (perfume quiz). See the Work section for live links and code. They are not client work."},
 {k:["contact","email","mail","reach","hire","hiring","message","linkedin","github","phone","call","whatsapp"],a:"Email: <a href='mailto:amrbahaa517@gmail.com'>amrbahaa517@gmail.com</a>. WhatsApp: <a href='https://wa.me/201032215086' target='_blank' rel='noopener'>message Amr</a>. Facebook: <a href='https://www.facebook.com/share/1Gw2gynHQd/' target='_blank' rel='noopener'>Amr on Facebook</a>. LinkedIn: <a href='https://www.linkedin.com/in/amr-bahaa-hamoudadev/' target='_blank' rel='noopener'>Amr Bahaa</a>. GitHub: <a href='https://github.com/amrbahaa517-commits' target='_blank' rel='noopener'>amrbahaa517-commits</a>."},
 {k:["freelance","service","available","availability","open","job","role","junior","opportunit"],a:"Amr is open to junior front-end roles and small freelance jobs: landing pages, design-to-code conversion, simple company websites and bug fixes. Email him with the details."},
 {k:["experience","train","depi","intern","company","worked","current"],a:"Amr is a React Front-End Developer Trainee at the Digital Egypt Pioneers Initiative (DEPI), remote, since August 2026. He has not done client or company projects yet; the projects here are personal practice work."},
 {k:["study","education","university","student","college","degree","damanhour","where","live","location","from"],a:"Amr is a second-year Computer Science student at Damanhour University (Faculty of Computers and Information) and is based in Damanhur, Egypt."},
 {k:["certificate","course","ccna","nti","itida","network","rowad","cert"],a:"Training: DEPI (React front-end), Rowad Misr (Software React), NTI with Cisco Networking Academy (CCNA: Enterprise Networking, Security and Automation), and a 120-hour NTI and ITIDA summer training in Network Infrastructure (score 90.5%). See the Certificates section."},
 {k:["english","arabic","speak"],a:"Arabic (native) and English (B1, intermediate)."},
 {k:["price","rate","cost","charge","salary","pay"],a:"Pricing depends on the job. Send Amr the details by email and he will reply with a quote."},
 {k:["hello","hi","hey","salam","hola"],a:"Hi! I can tell you about Amr's skills, projects, training and how to contact him."}];
const chips=["Skills","Projects","Training","Contact"];
const bot=document.getElementById("bot"),win=document.getElementById("botWin"),msgs=document.getElementById("botMsgs");
function say(t,w){const d=document.createElement("div");d.className="m "+w;if(w==="u")d.textContent=t;else d.innerHTML=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight}
function reply(q){const s=q.toLowerCase();let best=null,sc=0;BOT.forEach(b=>{const n=b.k.filter(k=>s.includes(k)).length;if(n>sc){sc=n;best=b}});
 setTimeout(()=>say(best?best.a:"I only know what is on this site. Try asking about skills, projects, training or contact, or email Amr at <a href='mailto:amrbahaa517@gmail.com'>amrbahaa517@gmail.com</a>.","b"),350)}
function ask(q){if(!q.trim())return;say(q,"u");reply(q)}
document.getElementById("botChips").innerHTML=chips.map(c=>`<button type="button">${c}</button>`).join("");
document.getElementById("botChips").onclick=e=>{if(e.target.tagName==="BUTTON")ask(e.target.textContent)};
document.getElementById("botForm").onsubmit=e=>{e.preventDefault();const i=document.getElementById("botIn");ask(i.value);i.value=""};
let first=true;document.getElementById("botFab").onclick=function(){const o=bot.classList.toggle("open");win.hidden=!o;this.setAttribute("aria-expanded",o);if(o&&first){first=false;say("Hi, I'm a small helper for this site. Ask me about Amr's skills, projects, training or how to reach him.","b")}};

/* extra motion */
(()=>{
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
document.querySelectorAll(".timeline").forEach(t=>io.observe(t));
if(rm||!matchMedia("(hover:hover)").matches)return;
// magnetic buttons
document.querySelectorAll(".btn,.pill,.soc a").forEach(b=>{
 b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;b.style.transform=`translate(${x*.18}px,${y*.25}px)`});
 b.addEventListener("pointerleave",()=>b.style.transform="")});
// cursor ring
const ring=document.createElement("div");ring.className="cring";document.body.appendChild(ring);
let rx=0,ry=0,tx=0,ty=0;
addEventListener("pointermove",e=>{tx=e.clientX;ty=e.clientY;ring.classList.add("on")});
document.addEventListener("pointerleave",()=>ring.classList.remove("on"));
(function f(){rx+=(tx-rx)*.18;ry+=(ty-ry)*.18;ring.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(f)})();
document.querySelectorAll("a,button,.proj,.cert").forEach(el=>{el.addEventListener("pointerenter",()=>ring.classList.add("big"));el.addEventListener("pointerleave",()=>ring.classList.remove("big"))});
// hero parallax
const h=document.querySelector(".hero");
addEventListener("scroll",()=>{if(scrollY<innerHeight)h.style.setProperty("--p",scrollY*.12+"px");h.querySelector("h1").style.transform=`translateY(${scrollY*.06}px)`},{passive:true});
})();
