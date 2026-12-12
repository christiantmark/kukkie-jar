const PAGES=[['index.html','Home'],['shop.html','Menu'],['about.html','Our Story'],['faq.html','FAQ'],['order.html','Order Form'],['contact.html','Contact']];
const here=location.pathname.split('/').pop()||'index.html';
const links=PAGES.map(([h,t])=>`<a href="${h}" class="${h===here?'active':''}">${t}</a>`).join('');
const cart=JSON.parse(localStorage.getItem('kj-cart')||'[]');
const save=()=>{
localStorage.setItem('kj-cart',JSON.stringify(cart));
const badge=document.getElementById('cartCount');
if(badge)badge.textContent=cart.reduce((a,c)=>a+c.qty,0);
};
function addToCart(name,price){
const i=cart.find(c=>c.name===name);
i?i.qty++:cart.push({name,price,qty:1});
save();
const t=document.getElementById('toast');
if(t){t.textContent=`${name} added ♥`;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1500)}
}
window.cart=cart;
window.save=save;
window.addToCart=addToCart;
document.body.insertAdjacentHTML('afterbegin',`<header><div class="wrap"><a class="brand" href="index.html"><img src="assets/Kawaii%20Kukkie%20Jar%20Cookie%20Badge.png" alt="Kukkie Jar logo"></a>
<nav>${links.replace(/<a href="order.html"[^>]*>Order Form<\/a>/,'')}<a class="btn" href="order.html">Checkout Request ♥ <span class="cart-badge" id="cartCount">0</span></a></nav></div></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap"><nav>${links}</nav>
<p>Follow us for new flavors &amp; behind-the-scenes · <a class="handle" href="https://instagram.com/kukkiejar">@kukkiejar</a> · <a class="handle" href="mailto:thekukkiejar@gmail.com">thekukkiejar@gmail.com</a></p>
<p>Cottage food operation · Contra Costa County · Made in a home kitchen</p><p>© 2026 The Kukkie Jar · www.kukkiejar.com</p></div></footer><div class="toast" id="toast"></div>`);
save();
