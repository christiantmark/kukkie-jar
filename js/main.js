const PAGES=[['index.html','Home'],['shop.html','Shop'],['about.html','Our Story'],['faq.html','FAQ'],['order.html','Order'],['contact.html','Contact']];
const here=location.pathname.split('/').pop()||'index.html';
const links=PAGES.map(([h,t])=>`<a href="${h}" class="${h===here?'active':''}">${t}</a>`).join('');
document.body.insertAdjacentHTML('afterbegin',`<div class="promo">🍪 New here? Sign up &amp; get <b>15% off</b> your first order ♥ <a href="#" onclick="openSignup();return false" style="text-decoration:underline;margin-left:6px">Claim it</a></div>
<header><div class="wrap"><a class="brand" href="index.html"><img src="assets/Kawaii%20Kukkie%20Jar%20Cookie%20Badge.png" alt="Kukkie Jar logo"></a>
<nav>${links.replace(/<a href="order.html"[^>]*>Order<\/a>/,'')}<a class="btn" href="order.html">Order Now ♥ <span class="cart-badge" id="cartCount">0</span></a></nav></div></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap"><nav>${links}</nav>
<p>Follow us for new flavors &amp; behind-the-scenes · <a class="handle" href="https://instagram.com/kukkiejar">@kukkiejar</a> · <a class="handle" href="mailto:thekukkiejar@gmail.com">thekukkiejar@gmail.com</a></p>
<p>Cottage food operation · Contra Costa County · Made in a home kitchen</p><p>© 2026 The Kukkie Jar · www.kukkiejar.com</p></div></footer><div class="toast" id="toast"></div>`);
const cart=JSON.parse(localStorage.getItem('kj-cart')||'[]');
const save=()=>{localStorage.setItem('kj-cart',JSON.stringify(cart));document.getElementById('cartCount').textContent=cart.reduce((a,c)=>a+c.qty,0)};
function addToCart(name,price){const i=cart.find(c=>c.name===name);i?i.qty++:cart.push({name,price,qty:1});save();const t=document.getElementById('toast');t.textContent=`${name} added ♥`;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1500)}
save();
document.body.insertAdjacentHTML('beforeend',`<div class="modal" id="signup"><div class="modal-box"><button class="x" onclick="closeSignup()">×</button>
<div class="script" style="font-size:1.6rem">Welcome to the jar!</div><h2>Get 15% off your first order ♥</h2>
<form id="sf"><input required type="email" placeholder="Your email"><button class="btn">Get My 15% Off</button></form>
<p id="sm" style="font-size:.8rem;color:var(--muted);margin-top:10px">One-time use. Unsubscribe anytime.</p></div></div>`);
function openSignup(){document.getElementById('signup').classList.add('show')}
function closeSignup(){document.getElementById('signup').classList.remove('show');localStorage.setItem('kj-seen','1')}
document.getElementById('sf').onsubmit=e=>{e.preventDefault();localStorage.setItem('kj-code','KUKKIE15');localStorage.setItem('kj-seen','1');e.target.style.display='none';document.getElementById('sm').innerHTML='<b style="font-size:1.1rem;color:var(--pink)">Your code: KUKKIE15</b><br>It will be applied automatically at checkout!'};
if(!localStorage.getItem('kj-seen'))setTimeout(openSignup,3000);
