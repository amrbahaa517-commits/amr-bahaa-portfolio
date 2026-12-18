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
 {t:"React Front-End Developer Trainee",o:"Digital Egypt Pioneers Initiative (DEPI), remote, Aug 2026 to present. In progress, certificate not issued yet.",a:"DEPI · in progress"},
 {t:"Software React",o:"Rowad Misr Digital Initiative",a:"Rowad Misr"},
 {t:"CCNA: Enterprise Networking, Security and Automation",o:"National Telecommunication Institute (NTI), Cisco Networking Academy. Completed 22 Aug 2026"}];
let certsInit=false;
window.renderCerts=(l)=>{const tr=window.I18N?s=>I18N.tr(s,l||I18N.lang):s=>s;document.getElementById("certs").innerHTML=certs.map((c,i)=>`<article class="cert${c.img?"":" txt"} reveal${certsInit?" in":""} d${i}">${c.img?`<a href="${c.img}" target="_blank" rel="noopener"><img src="${c.img}" alt="${tr("Certificate")}: ${c.t}" loading="lazy"></a>`:""}<div class="ct"><h3>${tr(c.t)}</h3><p>${tr(c.o)}</p></div></article>`).join("");document.querySelectorAll(".cert.reveal:not(.in)").forEach(el=>io.observe(el));certsInit=true};
window.renderCerts("en");

/* Chatbot: AI answers via a free keyless endpoint, scripted answers below as fallback */
const BOT=[
 {k:["skill","tech","stack","know","react","javascript","html","css","tailwind","bootstrap","language","python","java","dart","c++","tool"],a:"Amr works mainly with HTML5, CSS3, JavaScript (ES6+), React, Next.js, Bootstrap and Tailwind CSS, plus Git and GitHub. He also lists Dart, Flutter, Python, Java, C++ and PHP (basic) as languages he uses. Front-end is his main focus."},
 {k:["project","work","portfolio","demo","built","build","example"],a:"Two real apps Amr builds and ships, both live: WASEL, an accessibility-first platform that bridges sign language, live captions and speech with ATS-ready CVs and job matching, and PortfolioGenie, a full-stack portfolio builder (React, TypeScript, Express, MongoDB). Plus six live demo projects, all personal practice projects with fictional brands or data: Verdea (organic store), Ember Roasters (coffee shop landing page), Pocketwise (expense tracker), Maison Noor (perfume quiz), Orbit (React sales dashboard) and Flowboard (React task board). See the Work section for live links and code. They are not client work."},
 {k:["contact","email","mail","reach","hire","hiring","message","linkedin","github","phone","call","whatsapp"],a:"Email: <a href='mailto:amrbahaa517@gmail.com'>amrbahaa517@gmail.com</a>. WhatsApp: <a href='https://wa.me/201062351364' target='_blank' rel='noopener'>message Amr</a>. Facebook: <a href='https://www.facebook.com/share/1Gw2gynHQd/' target='_blank' rel='noopener'>Amr on Facebook</a>. LinkedIn: <a href='https://www.linkedin.com/in/amr-bahaa-hamoudadev/' target='_blank' rel='noopener'>Amr Bahaa</a>. GitHub: <a href='https://github.com/amrbahaa517-commits' target='_blank' rel='noopener'>amrbahaa517-commits</a>."},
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
const FACTS=`Facts about Amr Bahaa (use ONLY these when talking about Amr):
- Junior front-end developer and second-year Computer Science student at Damanhour University (Faculty of Computers and Information, 2025 to 2029), based in Damanhur, Egypt.
- Skills: HTML5, CSS3, JavaScript (ES6+), React, Next.js, Bootstrap, Tailwind CSS, Git and GitHub, responsive design, Figma-to-code, deploying to GitHub Pages and Netlify. Angular from coursework. Code languages he says he uses: JavaScript, CSS, Dart, Flutter, Python, Java, C++, PHP (basic).
- Current: React Front-End Developer Trainee at the Digital Egypt Pioneers Initiative (DEPI), remote, since August 2026.
- Training: Rowad Misr (Software React); CCNA Enterprise Networking, Security and Automation (NTI with Cisco Networking Academy); 120-hour Network Infrastructure summer training by ITIDA and NTI, 26 July to 20 August 2026, score 90.5%.
- Languages spoken: Arabic (native), English (B1).
- Projects: three real projects, WASEL (accessibility-first communication and career platform, React, live), PortfolioGenie (full-stack portfolio builder, React, TypeScript, Express, MongoDB, live) and Organic Store Frontend (October 2026, HTML and CSS). Six demo projects, which are personal practice projects with fictional brands or sample data and NOT client work: Verdea (organic store), Ember Roasters (coffee shop landing page), Pocketwise (expense tracker), Maison Noor (perfume quiz), Orbit (sales dashboard, React) and Flowboard (task board, React). He has no client or company work yet.
- Open to junior front-end roles and small freelance jobs: landing pages, design-to-code, simple company websites, bug fixes.
- Contact: email amrbahaa517@gmail.com, WhatsApp via the link in the Contact section, LinkedIn linkedin.com/in/amr-bahaa-hamoudadev, GitHub amrbahaa517-commits, Facebook link in the Contact section.`;
const SYS=`You are the AI assistant on Amr Bahaa's portfolio website. You can answer any question, about Amr or about anything else (web development, general knowledge, advice). Reply in the same language the user writes in (Arabic or English), briefly and clearly, in plain text. When asked about Amr, use only the facts below. If something about Amr is not in the facts, say you don't know and suggest emailing him. Never invent experience, clients, prices, dates or contact details. Do not give out phone numbers. You are an assistant, not Amr.\n\n`+FACTS;
const hist=[];let busy=false;
async function askAI(q){
 const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),20000);
 try{
  const r=await fetch("https://text.pollinations.ai/openai",{method:"POST",headers:{"Content-Type":"application/json"},signal:ctl.signal,body:JSON.stringify({model:"openai-fast",messages:[{role:"system",content:SYS},...hist.slice(-8),{role:"user",content:q}]})});
  if(!r.ok)throw new Error("http "+r.status);
  const j=await r.json();const a=(j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content||"").trim();
  if(!a)throw new Error("empty");return a;
 }finally{clearTimeout(t)}
}
function ask(q){if(!q.trim()||busy)return;q=q.trim().slice(0,500);say(q,"u");busy=true;
 const th=document.createElement("div");th.className="m b think";th.textContent=I18N.tr("Thinking");msgs.appendChild(th);msgs.scrollTop=msgs.scrollHeight;
 askAI(q).then(a=>{th.remove();const d=document.createElement("div");d.className="m b";d.textContent=a;d.dir="auto";msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;hist.push({role:"user",content:q},{role:"assistant",content:a})})
 .catch(()=>{th.remove();if(I18N.lang==="en"){say("The AI service is not answering right now, so here is my built-in answer (it only covers Amr and this site).","b");reply(q)}else say(I18N.tr("The AI service is not answering right now. Email Amr at amrbahaa517@gmail.com, or see the Work, Skills and Certificates sections."),"b")})
 .finally(()=>{busy=false})}
window.renderChips=()=>{document.getElementById("botChips").innerHTML=chips.map(c=>`<button type="button">${I18N.tr(c)}</button>`).join("")};renderChips();
document.getElementById("botChips").onclick=e=>{if(e.target.tagName==="BUTTON")ask(e.target.textContent)};
document.getElementById("botForm").onsubmit=e=>{e.preventDefault();const i=document.getElementById("botIn");ask(i.value);i.value=""};
let first=true;document.getElementById("botFab").onclick=function(){const o=bot.classList.toggle("open");win.hidden=!o;this.setAttribute("aria-expanded",o);if(o&&first){first=false;say(I18N.tr("Hi! I'm an AI assistant. Ask me about Amr's skills, projects, training or contact, or any other question."),"b")}};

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


/* welcome intro, then release the page animations; particles */
(()=>{
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches,intro=document.getElementById("intro");
const go=()=>{document.body.classList.add("ready");document.body.classList.remove("intro-on");if(intro)setTimeout(()=>intro.classList.add("gone"),200)};
if(rm||!intro){go()}else{document.body.classList.add("intro-on");setTimeout(go,2700);intro.addEventListener("click",()=>{intro.style.animationDelay="0s";intro.style.animationDuration=".5s";go()})}
const P=document.getElementById("parts");if(P&&!rm){const n=innerWidth<700?14:26;for(let i=0;i<n;i++){const e=document.createElement("i"),z=4+Math.random()*9;e.style.cssText=`left:${Math.random()*100}%;width:${z}px;height:${z}px;--dx:${(Math.random()*160-80)|0}px;animation-duration:${9+Math.random()*10}s;animation-delay:${-Math.random()*18}s`;P.appendChild(e)}}
})();

/* language + theme switchers */
(()=>{
const menu=document.getElementById("langMenu"),btn=document.getElementById("langBtn");
menu.innerHTML=I18N.LANGS.map(x=>`<li><button type="button" data-l="${x[0]}" lang="${x[0]}">${x[1]}</button></li>`).join("");
const close=()=>{menu.hidden=true;btn.setAttribute("aria-expanded","false")};
btn.onclick=e=>{e.stopPropagation();menu.hidden=!menu.hidden;btn.setAttribute("aria-expanded",String(!menu.hidden))};
menu.onclick=e=>{const b=e.target.closest("button");if(b){I18N.apply(b.dataset.l);close()}};
document.addEventListener("click",close);document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
const tb=document.getElementById("themeBtn");
tb.onclick=()=>{const d=document.documentElement,dark=d.dataset.theme!=="dark";if(dark)d.dataset.theme="dark";else delete d.dataset.theme;try{localStorage.setItem("theme",dark?"dark":"light")}catch(e){}tb.setAttribute("aria-label",I18N.tr(dark?"Light mode":"Dark mode"))};
let l="en";try{l=localStorage.getItem("lang")||"en"}catch(e){}
const q=new URLSearchParams(location.search).get("lang");if(q&&I18N.LANGS.some(x=>x[0]===q))l=q;
if(!I18N.LANGS.some(x=>x[0]===l))l="en";
I18N.apply(l);
})();

/* Skills strip: under reduced motion it is a static row; this button lets the visitor start the scroll */
(()=>{const m=document.querySelector(".marquee"),b=m&&m.querySelector(".mq-toggle");if(!b)return;b.addEventListener("click",()=>{const on=m.classList.toggle("play");b.setAttribute("aria-pressed",on);b.textContent=on?"Pause animation":"Play animation"})})();
