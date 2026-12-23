const products={
  serein:{name:"Serein",price:4900,notes:"Bergamot · White tea · Cedarwood",index:"01 — 04",origin:"A quiet morning, the first light through an open window. Serein begins with a feeling of clarity — then searches for the ingredients that can hold it.",ingredients:"Bright bergamot meets the gentle calm of white tea, grounded by the warmth of sustainably sourced cedarwood.",craft:"Fresh citrus is lifted over a soft tea accord, then anchored with dry woods. The balance is light, intimate and quietly lasting.",finish:"A clear, close-to-skin fragrance for the moments that feel entirely your own.",story:"A fresh beginning, softened by warm woods."},
  solenne:{name:"Solenne",price:5200,notes:"Neroli · Jasmine · Sandalwood",index:"02 — 04",origin:"A sunlit afternoon held still. Solenne takes its inspiration from warmth, grace and the quiet confidence of a room filled with light.",ingredients:"Neroli brings a luminous citrus-floral opening. Jasmine adds a velvety heart, while sandalwood lends a creamy, enveloping finish.",craft:"The floral heart is built slowly, allowing each petal-like note to breathe. A smooth sandalwood base gives the composition its poise.",finish:"A soft, radiant floral made for unhurried evenings and beautiful everyday rituals.",story:"A luminous floral, warm at its heart."},
  nocturne:{name:"Nocturne",price:5500,notes:"Black pepper · Labdanum · Vanilla",index:"03 — 04",origin:"The city after dark. Nocturne is inspired by the hush between midnight and morning — mysterious, magnetic and impossible to hurry.",ingredients:"Cracked black pepper sparks the opening. Labdanum brings resinous depth, softened by a measured trace of warm vanilla.",craft:"Spice and resin are layered over a slow, amber-rich base. The result is deep without heaviness, bold without excess.",finish:"A lingering amber composition for those who find their clearest expression after dark.",story:"A deep amber, with a little mystery."},
  figue:{name:"Figue",price:4700,notes:"Fig leaf · Green tea · Vetiver",index:"04 — 04",origin:"A garden just after rain. Figue captures the green stillness of leaves, damp earth and the first cool breath of the day.",ingredients:"Green fig leaf gives a milky freshness, green tea adds a gentle clarity, and vetiver brings an earthy, elegant finish.",craft:"The green notes are kept vivid and natural, balanced with a creamy fig accord and a fine, dry vetiver base.",finish:"An understated green fragrance that feels like stepping outside and taking a deeper breath.",story:"A green, creamy escape into nature."}
};
let selected="serein";const CART_STORAGE_KEY="elora-bag-v2";let cart={};try{const saved=JSON.parse(localStorage.getItem(CART_STORAGE_KEY)||"{}");if(saved&&typeof saved==="object")cart=Object.fromEntries(Object.entries(saved).filter(([id,q])=>products[id]&&Number.isInteger(q)&&q>0));}catch(_){cart={};}
const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
const cabinet=$(".cabinet"),cabinetToggle=$("#cabinetToggle"),cabinetHint=$("#cabinetHint");
let cabinetOpen=false;let toastTimer;
function money(n){return "₹"+n.toLocaleString("en-IN")}
function openCabinet(){cabinetOpen=true;cabinet.classList.add("open");cabinetToggle.setAttribute("aria-expanded","true");cabinetToggle.innerHTML='CLOSE CABINET <span class="toggle-mark">×</span>';cabinetHint.textContent="THE COLLECTION IS YOURS TO EXPLORE"}
function closeCabinet(){cabinetOpen=false;cabinet.classList.remove("open");cabinetToggle.setAttribute("aria-expanded","false");cabinetToggle.innerHTML='OPEN CABINET <span class="toggle-mark">+</span>';cabinetHint.textContent="A WORLD OF FRAGRANCE, BEHIND CLOSED DOORS"}
cabinetToggle.addEventListener("click",()=>cabinetOpen?closeCabinet():openCabinet());
function setProduct(id,scrollToStory=false){if(!products[id])return;selected=id;const p=products[id];document.querySelector(".journey-visuals")?.setAttribute("data-scent",id);$("#selectedName").textContent=p.name;$("#selectedNotes").textContent=p.notes;$("#selectedPrice").innerHTML=money(p.price)+' <span> / 50 ML</span>';$("#storyProductIndex").textContent=p.index;
  $$("[data-product]").forEach(el=>el.classList.toggle("selected",el.dataset.product===id));$$(".cabinet-bottle").forEach(el=>el.classList.toggle("active",el.dataset.product===id));
  if(typeof renderJourneyStep==="function"){activeJourneyStep=-1;renderCart();renderJourneyStep(0);}
  if(scrollToStory){openCabinet();$("#creationJourney").scrollIntoView({behavior:"smooth",block:"start"});}
}
$$(".cabinet-bottle").forEach(b=>b.addEventListener("click",()=>setProduct(b.dataset.product,true)));
$$(".product-card").forEach(b=>b.addEventListener("click",()=>{setProduct(b.dataset.product,true);}));
function persistCart(){try{localStorage.setItem(CART_STORAGE_KEY,JSON.stringify(cart));}catch(_){/* storage unavailable */}}
function addToBag(id=selected){cart[id]=(cart[id]||0)+1;renderCart();showToast(products[id].name+" added to your bag.");}
function renderCart(){const entries=Object.entries(cart),count=entries.reduce((n,[,q])=>n+q,0);$("#cartCount").textContent=count;$("#drawerCount").textContent=count;$("#cartTotal").textContent=money(entries.reduce((n,[id,q])=>n+products[id].price*q,0));$("#cartItems").innerHTML=entries.length?entries.map(([id,q])=>{const p=products[id];return '<div class="cart-row"><div class="cart-thumb"><span class="product-bottle"><i></i></span></div><div class="cart-row-info"><h3>'+p.name+'</h3><p>EAU DE PARFUM · 50 ML</p><div class="quantity-control" aria-label="Quantity for '+p.name+'"><button type="button" data-quantity="-1" data-id="'+id+'" aria-label="Remove one '+p.name+'">−</button><span>'+q+'</span><button type="button" data-quantity="1" data-id="'+id+'" aria-label="Add one '+p.name+'">+</button></div><button class="remove-item" data-remove="'+id+'">REMOVE</button></div><strong>'+money(p.price*q)+'</strong></div>'}).join(""):'<div class="empty-bag"><span class="empty-bag-mark">✧</span><p>Your bag is waiting for something memorable.</p><a href="#collection" id="continueBrowsing">DISCOVER THE COLLECTION ↗</a></div>';$$("[data-remove]").forEach(el=>el.addEventListener("click",()=>{delete cart[el.dataset.remove];persistCart();renderCart();}));$$("[data-quantity]").forEach(el=>el.addEventListener("click",()=>{const id=el.dataset.id;cart[id]=(cart[id]||0)+Number(el.dataset.quantity);if(cart[id]<=0)delete cart[id];persistCart();renderCart();}));const browse=$("#continueBrowsing");if(browse)browse.addEventListener("click",hideCart);persistCart();}
let previousFocus=null;function showCart(){previousFocus=document.activeElement;$("#cartOverlay").classList.add("visible");$("#cartOverlay").setAttribute("aria-hidden","false");document.body.classList.add("locked");$("#cartClose").focus();}
function hideCart(){const wasOpen=$("#cartOverlay").classList.contains("visible");$("#cartOverlay").classList.remove("visible");$("#cartOverlay").setAttribute("aria-hidden","true");document.body.classList.remove("locked");if(wasOpen&&previousFocus?.focus)previousFocus.focus();}
$("#cartOpen").addEventListener("click",showCart);$("#cartClose").addEventListener("click",hideCart);$("#cartDismiss").addEventListener("click",hideCart);
$("#checkoutButton").addEventListener("click",()=>showToast("This is a storefront preview — checkout will be connected next."));
function showToast(message){const t=$("#toast");t.textContent=message;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2600)}
document.addEventListener("keydown",e=>{if(e.key==="Escape"){hideCart();return;}if(e.key==="Tab"&&$("#cartOverlay").classList.contains("visible")){const f=$("#cartOverlay button:not([disabled]),#cartOverlay a[href]");if(!f.length)return;const first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("in-view");observer.unobserve(entry.target)}}),{threshold:.14});$(".collection-top,.product-card,.story-heading,.purchase-strip").forEach(el=>observer.observe(el));}else{$(".collection-top,.product-card,.story-heading,.purchase-strip").forEach(el=>el.classList.add("in-view"));}
if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){setTimeout(()=>{openCabinet();cabinetHint.classList.add("hint-ready")},1050);}else{cabinetHint.classList.add("hint-ready");}
const intro=$("#introScreen");if(intro){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)intro.remove();else{intro.addEventListener("animationend",()=>intro.remove(),{once:true});setTimeout(()=>intro.remove(),3400);}}

const journeyChapters=[
 {eyebrow:"CHAPTER 01 — ORIGIN",title:"It begins<br>with a <em>feeling.</em>",key:"origin",foot:"THE FIRST IMPRESSION"},
 {eyebrow:"CHAPTER 02 — INGREDIENTS",title:"Nature,<br>in its <em>purest form.</em>",key:"ingredients",foot:"THE HEART OF THE SCENT"},
 {eyebrow:"CHAPTER 03 — CRAFT",title:"Balanced<br>by <em>hand.</em>",key:"craft",foot:"THE ART OF COMPOSITION"},
 {eyebrow:"CHAPTER 04 — THE FINISH",title:"Made to<br>be <em>yours.</em>",key:"finish",foot:"THE MEMORY THAT REMAINS"}
];
let activeJourneyStep=-1,journeyTick=false;
function renderJourneyStep(index){
 index=Math.max(0,Math.min(3,index));if(index===activeJourneyStep)return;activeJourneyStep=index;
 const p=products[selected],chapter=journeyChapters[index];document.querySelector(".journey-visuals")?.setAttribute("data-scent",selected);
 $("#journeyEyebrow").textContent=chapter.eyebrow;
 $("#journeyTitle").innerHTML=chapter.title;
 $("#journeyDescription").textContent=p[chapter.key];
 $("#journeyFoot").textContent=chapter.foot;
 $("#journeyProductName").textContent=p.name.toUpperCase();
 $("#journeyCounter").innerHTML=String(index+1).padStart(2,"0")+' <i>/</i> 04';
 $("#journeyProgress").style.width=((index+1)*25)+"%";
 $$(".journey-image").forEach((el,i)=>el.classList.toggle("active",i===index));
 $$(".journey-step").forEach((el,i)=>{el.classList.toggle("active",i===index);el.setAttribute("aria-current",i===index?"step":"false")});
}
function journeyIndexFromScroll(){
 const section=$("#creationJourney");if(!section)return;
 const rect=section.getBoundingClientRect(),travel=section.offsetHeight-window.innerHeight;
 const progress=Math.max(0,Math.min(0.999,( -rect.top)/Math.max(1,travel)));
 renderJourneyStep(Math.floor(progress*4));
}
window.addEventListener("scroll",()=>{if(!journeyTick){journeyTick=true;requestAnimationFrame(()=>{journeyIndexFromScroll();journeyTick=false})}},{passive:true});
window.addEventListener("resize",journeyIndexFromScroll);
$$(".journey-step").forEach(btn=>btn.addEventListener("click",()=>{
 const section=$("#creationJourney"),index=Number(btn.dataset.step);
 const target=section.getBoundingClientRect().top+window.scrollY+(section.offsetHeight-window.innerHeight)*(index/3);renderJourneyStep(index);window.scrollTo({top:target,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
}));

renderJourneyStep(0);
