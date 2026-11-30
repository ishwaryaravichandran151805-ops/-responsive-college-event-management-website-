const events = [
 {title:"Tech Innovators Summit",category:"Technical",date:"12 Dec 2026",time:"10:00 AM",place:"Main Auditorium",icon:"💡",desc:"Explore emerging technology and meet creative minds."},
 {title:"Cultural Fest – Utsav",category:"Cultural",date:"18 Dec 2026",time:"4:00 PM",place:"Open Air Theatre",icon:"🎭",desc:"A vibrant evening of music, dance, and campus talent."},
 {title:"Inter-College Sports Meet",category:"Sports",date:"08 Jan 2027",time:"8:30 AM",place:"College Sports Ground",icon:"🏆",desc:"Bring your team spirit and cheer for your college."},
 {title:"Web Development Workshop",category:"Workshop",date:"15 Jan 2027",time:"9:30 AM",place:"Computer Lab 2",icon:"💻",desc:"Build responsive websites with hands-on activities."},
 {title:"CodeSprint Hackathon",category:"Technical",date:"22 Jan 2027",time:"9:00 AM",place:"Innovation Hub",icon:"🚀",desc:"Team up, solve challenges, and turn ideas into projects."},
 {title:"Acoustic Evening",category:"Cultural",date:"30 Jan 2027",time:"5:30 PM",place:"Student Lounge",icon:"🎸",desc:"Unwind with live music and performances."}
];
const grid=document.getElementById("eventGrid"), search=document.getElementById("search"), category=document.getElementById("category");
function renderEvents(){const q=search.value.toLowerCase(), c=category.value;const filtered=events.filter(e=>(e.title+" "+e.desc+" "+e.place).toLowerCase().includes(q)&&(c==="all"||e.category===c));grid.innerHTML=filtered.length?filtered.map((e,i)=>`<article class="event-card"><div class="event-art" aria-hidden="true">${e.icon}</div><div class="event-info"><span class="tag">${e.category}</span><h3>${e.title}</h3><p>📅 ${e.date} · ${e.time}<br>📍 ${e.place}</p><p>${e.desc}</p><button class="button register" data-title="${e.title}">Register</button></div></article>`).join(""):'<p class="empty">No events match your search.</p>';document.querySelectorAll(".register").forEach(b=>b.addEventListener("click",()=>openModal(b.dataset.title)));}
search.addEventListener("input",renderEvents);category.addEventListener("change",renderEvents);renderEvents();
const modal=document.getElementById("modal"),modalTitle=document.getElementById("modalTitle");
function openModal(title){modalTitle.textContent=title;modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.getElementById("registerMessage").textContent="";}
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");}
document.querySelector(".close").addEventListener("click",closeModal);modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
document.getElementById("registerForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("registerMessage").textContent="Registration received! (Demo only)";e.target.reset();});
document.getElementById("contactForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("formMessage").textContent="Thanks! Your message has been received. (Demo only)";e.target.reset();});
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");toggle.addEventListener("click",()=>{const open=nav.classList.toggle("show");toggle.setAttribute("aria-expanded",String(open));});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("show")));
