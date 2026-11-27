const WHATSAPP = "918532873090";
const products = [
  {id:1,name:"Everyday Classic Tote",category:"Fashion",price:899,desc:"A versatile carry-all for workdays and weekends.",symbol:"✧",tag:"STYLE EDIT"},
  {id:2,name:"Minimal Style Watch",category:"Fashion",price:1299,desc:"A clean, timeless accessory for daily wear.",symbol:"◷",tag:"NEW FIND"},
  {id:3,name:"Signature Home Décor",category:"Lifestyle",price:749,desc:"A thoughtful accent to refresh your space.",symbol:"❋",tag:"HOME EDIT"},
  {id:4,name:"Travel Companion Bottle",category:"Daily Use",price:399,desc:"A handy everyday essential for life on the go.",symbol:"◒",tag:"DAILY ESSENTIAL"},
  {id:5,name:"Soft Comfort Cushion",category:"Lifestyle",price:599,desc:"Add a little comfort and warmth to your corner.",symbol:"◇",tag:"LIFESTYLE"},
  {id:6,name:"Daily Utility Organiser",category:"Daily Use",price:449,desc:"Keep small essentials neat and easy to find.",symbol:"▤",tag:"SMART PICK"}
];
let cart=[];
const grid=document.getElementById("productGrid");
function renderProducts(category="All"){
  grid.innerHTML=products.filter(p=>category==="All"||p.category===category).map(p=>`
    <article class="product-card"><div class="product-art">${p.symbol}<small>${p.tag}</small></div>
    <div class="product-info"><span class="category">${p.category}</span><h3>${p.name}</h3><p>${p.desc}</p>
    <div class="product-bottom"><span class="price">₹${p.price.toLocaleString("en-IN")}</span><button class="add-button" data-add="${p.id}">ADD TO BAG +</button></div></div></article>`).join("");
}
function updateCart(){
  document.getElementById("cartCount").textContent=cart.length;
  document.getElementById("cartItems").innerHTML=cart.length?cart.map((p,i)=>`<div class="cart-row"><span>${p.name}<br><small>₹${p.price.toLocaleString("en-IN")}</small></span><button data-remove="${i}">REMOVE</button></div>`).join(""):'<p class="empty">Your bag is waiting for a find.</p>';
  document.getElementById("cartTotal").textContent="₹"+cart.reduce((s,p)=>s+p.price,0).toLocaleString("en-IN");
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("backdrop").classList.add("show")}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("backdrop").classList.remove("show")}
function sendWhatsApp(message){window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,"_blank","noopener")}
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.category)});
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;cart.push(products.find(p=>p.id===Number(b.dataset.add)));updateCart();b.textContent="ADDED ✓";setTimeout(()=>b.textContent="ADD TO BAG +",900)});
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(!b)return;cart.splice(Number(b.dataset.remove),1);updateCart()});
document.getElementById("cartToggle").addEventListener("click",openCart);document.getElementById("closeCart").addEventListener("click",closeCart);document.getElementById("backdrop").addEventListener("click",closeCart);
document.getElementById("checkout").addEventListener("click",()=>{if(!cart.length){sendWhatsApp("Hello Rana Skyfind, I would like to enquire about your products.");return;}const lines=cart.map(p=>`• ${p.name} — ₹${p.price}`).join("\n");sendWhatsApp(`Hello Rana Skyfind, I would like to enquire about these items:\n${lines}\nEstimated total: ₹${cart.reduce((s,p)=>s+p.price,0)}\nPlease confirm availability, final price and delivery.`)});
document.getElementById("enquiryForm").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.target);sendWhatsApp(`Hello Rana Skyfind,\nName: ${d.get("name")}\nPhone: ${d.get("phone")}\nRequirement: ${d.get("message")}`);e.target.reset()});
document.getElementById("year").textContent=new Date().getFullYear();renderProducts();updateCart();
