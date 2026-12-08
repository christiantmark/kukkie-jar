const PRODUCTS=[
{name:'Dark Chocolate Sea Salt',cat:'Classics',price:4.5,emoji:'🍫',desc:'Rich dark chocolate chunks finished with flaky sea salt.',fav:true},
{name:'Snickerdoodle',cat:'Classics',price:4,emoji:'✨',desc:'Cinnamon-sugar coated, soft and chewy.'},
{name:'Ginger Snap',cat:'Classics',price:4,emoji:'🫚',desc:'Warm spiced molasses and ginger with a crackly top.'},
{name:'Oatmeal Raisin',cat:'Classics',price:4,emoji:'🌾',desc:'Chewy oats, plump raisins, and cozy cinnamon.'},
{name:'Sour Cherry White Chocolate Chip',cat:'Specialty',price:5,emoji:'🍒',desc:'Tart sour cherries with creamy white chocolate chips.',fav:true},
{name:'Matcha Raspberry White Chocolate Chip',cat:'Specialty',price:5,emoji:'🍵',desc:'Earthy matcha, bright raspberry, and white chocolate.',fav:true},
{name:'Ube White Chocolate Chip',cat:'Specialty',price:5,emoji:'💜',desc:'Purple ube dough with sweet white chocolate chips.',fav:true},
{name:'Hojicha White Chocolate Chip',cat:'Specialty',price:5,emoji:'🍂',desc:'Toasty roasted Japanese tea with white chocolate chips.'},
{name:'Lemon White Chocolate Chip',cat:'Specialty',price:5,emoji:'🍋',desc:'Zesty lemon cookie with creamy white chocolate chips.'},
{name:'Black Sesame',cat:'Specialty',price:5,emoji:'🖤',desc:'Nutty, toasty black sesame with a soft, chewy center.'},
{name:'Half Dozen Box',cat:'Boxes',price:25,emoji:'🎀',desc:'Pick any 6 cookies. Gift-ready pink box.'},
{name:'Dozen Box',cat:'Boxes',price:46,emoji:'🎁',desc:'Any 12 cookies, tied with a bow.',fav:true}];
function cardHTML(p){return `<div class="card"><div class="pic">${p.emoji}</div><div class="body"><span class="tag">${p.cat}</span><h3>${p.name}</h3><p>${p.desc}</p><div class="row"><span class="price">$${p.price.toFixed(2)}</span><button class="btn" onclick="addToCart('${p.name}',${p.price})">Add ♥</button></div></div></div>`}
