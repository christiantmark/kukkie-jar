const PRODUCTS=[
{name:'Dark Chocolate Sea Salt',cat:'Classics',price:4,emoji:'🍫',image:'assets/dark-chocolate-sea-salt.jpeg',desc:'Rich dark chocolate chunks finished with flaky sea salt.',fav:true},
{name:'Snickerdoodle',cat:'Classics',price:4,emoji:'✨',image:'assets/snickerdoodle.jpeg',desc:'Cinnamon-sugar coated, soft and chewy.'},
{name:'Ginger Snap',cat:'Classics',price:4,emoji:'🫚',desc:'Warm spiced molasses and ginger with a crackly top.'},
{name:'Oatmeal Raisin',cat:'Classics',price:4,emoji:'🌾',image:'assets/oatmeal-raisin.png',desc:'Chewy oats, plump raisins, and cozy cinnamon.'},
{name:'Sour Cherry White Chocolate Chip',cat:'Specialty',price:4,emoji:'🍒',image:'assets/sour-cherry-white-chocolate-chip.png',desc:'Tart sour cherries with creamy white chocolate chips.',fav:true},
{name:'Matcha Raspberry White Chocolate Chip',cat:'Specialty',price:4,emoji:'🍵',image:'assets/matcha-raspberry-white-chocolate-chip.png',desc:'Ceremonial grade matcha, bright raspberry, and white chocolate.',fav:true},
{name:'Ube White Chocolate Chip',cat:'Specialty',price:4,emoji:'💜',image:'assets/ube-white-chocolate-chip.png',desc:'Purple ube dough with sweet white chocolate chips.',fav:true},
{name:'Hojicha White Chocolate Chip',cat:'Specialty',price:4,emoji:'🍂',image:'assets/hojicha-white-chocolate-chip.png',desc:'Toasty roasted Japanese tea with white chocolate chips.'},
{name:'Lemon White Chocolate Chip',cat:'Specialty',price:4,emoji:'🍋',image:'assets/lemon-white-chocolate-chip.png',desc:'Zesty lemon cookie with creamy white chocolate chips.'},
{name:'Black Sesame',cat:'Specialty',price:4,emoji:'🖤',image:'assets/black-sesame.png',desc:'Nutty, toasty black sesame with a soft, chewy center.'},
{name:'Dozen Box',cat:'Boxes',price:44,emoji:'🎁',image:'assets/dozen-cookies.png',desc:'Pick 12 of our cookies! Flavors may vary by event and availability.',fav:true}];
function cardHTML(p){const img=p.image||'assets/Kawaii%20Kukkie%20Jar%20Cookie%20Badge.png';return `<div class="card"><div class="pic"><img src="${img}" alt="${p.name}"></div><div class="body"><span class="tag">${p.cat}</span><h3>${p.name}</h3><p>${p.desc}</p><div class="row"><span class="price">$${p.price.toFixed(2)}</span><button class="btn" onclick="addToCart('${p.name}',${p.price})">Add ♥</button></div></div></div>`}
