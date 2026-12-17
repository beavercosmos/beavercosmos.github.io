// Shared sample data for the Beaver product screens (sample brand: Amperra)
const BRAND = "Amperra";
const SITE = "https://beavercosmos.github.io/products/";
const rs = n => "Rs " + n.toLocaleString("en-PK");

const PRODUCTS = [
  {id:"AMP-EB1", name:"Buds Air", spec:"Noise-cancelling earbuds · 30h battery", ur:"بڈز ایئر", price:4499, dealer:3650, stock:420, sold:1184, img:"eb"},
  {id:"AMP-SW2", name:"Watch S2", spec:"AMOLED smartwatch · 7-day battery", ur:"واچ ایس 2", price:8999, dealer:7350, stock:160, sold:512, img:"sw"},
  {id:"AMP-GC30", name:"GaN Charger 30W", spec:"USB-C · fits in a pocket", ur:"گین چارجر 30 واٹ", price:3299, dealer:2600, stock:610, sold:1630, img:"ch"},
  {id:"AMP-GC65", name:"GaN Charger 65W", spec:"2 × USB-C + USB-A · laptop ready", ur:"گین چارجر 65 واٹ", price:5999, dealer:4850, stock:230, sold:604, img:"ch2"},
  {id:"AMP-HB7", name:"USB-C Hub 7-in-1", spec:"4K HDMI · SD · 100W pass-through", ur:"یو ایس بی سی ہب", price:6499, dealer:5200, stock:95, sold:318, img:"hb"},
  {id:"AMP-CB2", name:"Braided Cable 2m", spec:"USB-C to USB-C · 100W", ur:"بریڈڈ کیبل", price:999, dealer:720, stock:1800, sold:3920, img:"cb"}
];

const DEALERS = [
  {id:"D-LHR-014", name:"Al-Madina Mobiles", area:"Hall Road, Lahore", city:"Lahore", phone:"0300-1234567", due:184500, last:"12 Dec"},
  {id:"D-LHR-022", name:"Hafeez Tech Point", area:"Hafeez Centre, Lahore", city:"Lahore", phone:"0321-7654321", due:0, last:"14 Dec"},
  {id:"D-KHI-007", name:"Star City Electronics", area:"Star City Mall, Karachi", city:"Karachi", phone:"0333-2223344", due:96200, last:"11 Dec"},
  {id:"D-KHI-019", name:"Saddar Gadget House", area:"Saddar, Karachi", city:"Karachi", phone:"0345-5556677", due:41800, last:"13 Dec"},
  {id:"D-ISB-003", name:"Blue Area Digital", area:"Blue Area, Islamabad", city:"Islamabad", phone:"0312-8889900", due:0, last:"14 Dec"},
  {id:"D-FSD-002", name:"Clock Tower Mobiles", area:"Clock Tower, Faisalabad", city:"Faisalabad", phone:"0301-4445566", due:22750, last:"10 Dec"}
];

// Serial codes printed on boxes (QR -> verify.html?c=CODE)
const SERIALS = {
  "AMP-7Q4K-9X2M": {p:"AMP-EB1", batch:"B2611", made:"Nov 2026", dealer:"D-LHR-014", scans:1, warranty:null},
  "AMP-3H8R-T6WE": {p:"AMP-GC65", batch:"B2610", made:"Oct 2026", dealer:"D-KHI-007", scans:2, warranty:{name:"Ahmed R.", phone:"0300-•••-4521", date:"02 Dec 2026"}},
  "AMP-5N2P-8LKC": {p:"AMP-SW2", batch:"B2611", made:"Nov 2026", dealer:"D-ISB-003", scans:1, warranty:null},
  "AMP-9D4F-2ZQA": {p:"AMP-EB1", batch:"B2609", made:"Sep 2026", dealer:"D-LHR-022", scans:63, warranty:null, copied:["Lahore","Karachi","Peshawar","Multan"]}
};

function shell(active){
  const links=[["verify.html","Verify"],["store.html","Store"],["dealer.html","Dealer"],["assist.html","Assist"],["command.html","Command"]];
  const h=document.createElement("header");
  h.innerHTML=`<div class="w nav"><a class="logo" href="../index.html"><i>B</i>BEAVER</a><nav>${links.map(([u,t])=>`<a href="${u}" class="${u===active?"on":""}${u==="index.html"?" hide-m":""}">${t}</a>`).join("")}<a class="btn sm" href="mailto:cosmosbeaver@gmail.com?subject=Brand%20launch%20in%20Pakistan">Talk to us</a></nav></div>`;
  document.body.prepend(h);
  const f=document.createElement("footer");
  f.innerHTML=`<div class="w"><span>© 2026 Beaver · Brand launch and operations in Pakistan</span><span><a href="../index.html">Beaver</a> · <a href="mailto:cosmosbeaver@gmail.com">cosmosbeaver@gmail.com</a></span></div>`;
  document.body.append(f);
}
function toast(msg){let t=document.querySelector(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.append(t)}t.textContent=msg;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("on"),2400)}
function prodImg(kind,size=64){
  if(kind==="eb")return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"><rect x="14" y="22" width="36" height="26" rx="13" fill="#2b3134"/><rect x="14" y="22" width="36" height="9" rx="4" fill="#3a4246"/><circle cx="32" cy="41" r="1.6" fill="#7fb59f"/><ellipse cx="24" cy="16" rx="5" ry="6" fill="#e8e6e1"/><ellipse cx="40" cy="16" rx="5" ry="6" fill="#e8e6e1"/></svg>`;
  if(kind==="sw")return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"><rect x="24" y="4" width="16" height="12" rx="3" fill="#3a4246"/><rect x="24" y="48" width="16" height="12" rx="3" fill="#3a4246"/><rect x="16" y="14" width="32" height="36" rx="9" fill="#2b3134"/><rect x="20" y="18" width="24" height="28" rx="6" fill="#11191a"/><text x="32" y="35" font-size="8" font-weight="700" text-anchor="middle" fill="#cfe3d9" font-family="Arial">10:08</text></svg>`;
  const c={pb:"#3a3f47",pb2:"#2d3239",ch:"#e9e6e1",ch2:"#cfcac3",hb:"#4a4f57",cb:"#25282d"}[kind]||"#444";
  const light=kind==="ch"||kind==="ch2";
  if(kind==="cb")return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"><path d="M14 46c0-14 36-6 36-24" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M14 46c0-14 36-6 36-24" fill="none" stroke="#f58214" stroke-width="1.5" stroke-dasharray="3 4"/><rect x="8" y="44" width="12" height="14" rx="3" fill="#6b6f76"/><rect x="44" y="8" width="12" height="14" rx="3" fill="#6b6f76"/></svg>`;
  if(kind==="hb")return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"><rect x="10" y="20" width="44" height="24" rx="7" fill="${c}"/><rect x="15" y="29" width="6" height="6" rx="1.5" fill="#111"/><rect x="24" y="29" width="6" height="6" rx="1.5" fill="#111"/><rect x="33" y="29" width="9" height="6" rx="1.5" fill="#111"/><circle cx="48" cy="32" r="2" fill="#f58214"/></svg>`;
  if(light)return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"><rect x="16" y="12" width="32" height="40" rx="8" fill="${c}"/><rect x="26" y="4" width="3" height="10" rx="1" fill="#999"/><rect x="35" y="4" width="3" height="10" rx="1" fill="#999"/><rect x="24" y="40" width="7" height="3" rx="1.5" fill="#333"/><rect x="33" y="40" width="7" height="3" rx="1.5" fill="#333"/><text x="32" y="31" font-size="8" font-weight="800" text-anchor="middle" fill="#f58214" font-family="Inter">${kind==="ch"?"30W":"65W"}</text></svg>`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"><rect x="12" y="10" width="40" height="46" rx="10" fill="${c}"/><rect x="12" y="10" width="40" height="46" rx="10" fill="url(#gl${kind})" opacity=".5"/><defs><linearGradient id="gl${kind}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><text x="32" y="30" font-size="7" font-weight="800" text-anchor="middle" fill="#fff" font-family="Inter" letter-spacing=".5">AMPERRA</text><text x="32" y="40" font-size="6" text-anchor="middle" fill="#ffb83c" font-family="Inter">${kind==="pb"?"10000mAh":"20000mAh"}</text><circle cx="26" cy="49" r="1.5" fill="#3ecf8e"/><circle cx="30" cy="49" r="1.5" fill="#3ecf8e"/><circle cx="34" cy="49" r="1.5" fill="#3ecf8e"/><circle cx="38" cy="49" r="1.5" fill="#555"/></svg>`;
}
