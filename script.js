const $ = id => document.getElementById(id);
const products = [
  ['Studio Black','Headphones',12500,'#37383d'],
  ['Mini Clay','Speakers',6500,'#e36c41'],
  ['Studio Sage','Headphones',12500,'#829c83'],
  ['Mini Ink','Speakers',6500,'#333744'],
  ['Studio Sand','Headphones',13500,'#ceb99e'],
  ['Mini Lilac','Speakers',7200,'#9080dd']
];
const money = value => 'Rs ' + value.toLocaleString('en-US');

// Draw the product pictures locally so the page works offline.
function picture(id, color, speaker) {
  return `<svg viewBox="0 0 320 240" aria-hidden="true">
  <defs>
    <linearGradient id="g${id}" x2="1" y2=".3">
      <stop stop-color="${color}"/><stop offset=".2" stop-color="white" stop-opacity=".32"/>
      <stop offset=".52" stop-color="${color}"/><stop offset="1" stop-color="black" stop-opacity=".57"/>
    </linearGradient>
    <pattern id="p${id}" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#111" opacity=".55"/></pattern>
  </defs>
  <g fill="${color}">${speaker ? `
    <rect x="90" y="30" width="140" height="180" rx="36"/>
    <rect x="90" y="30" width="140" height="180" rx="36" fill="url(#g${id})"/>
    <rect x="90" y="30" width="140" height="180" rx="36" fill="url(#p${id})"/>
    <rect x="137" y="100" width="46" height="40" rx="8"/><text x="160" y="127" text-anchor="middle" fill="white">◢</text>
    ` : `
    <path d="M65 149 V115 A95 95 0 0 1 255 115 V149" fill="none" stroke="${color}" stroke-width="21"/>
    <path d="M65 149 V115 A95 95 0 0 1 255 115 V149" fill="none" stroke="url(#g${id})" stroke-width="20"/>
    ${[1,-1].map(side=>`<g transform="translate(${side===1?0:320} 0) scale(${side} 1) rotate(-18 84 166)">
      <rect x="82" y="110" width="42" height="115" rx="20" fill="#232324"/>
      <rect x="82" y="110" width="42" height="115" rx="20" fill="url(#g${id})"/>
      <rect x="48" y="117" width="49" height="101" rx="24"/>
      <rect x="48" y="117" width="49" height="101" rx="24" fill="url(#g${id})"/>
      <circle cx="65" cy="167" r="4" fill="white"/>
    </g>`).join('')}`}</g></svg>`;
}
$('hero').innerHTML = picture('hero',products[0][3],false);
function catalog(){
  $('grid').innerHTML = products.map(([name,type,price,color],i)=>{
    if ($('category').selectedIndex && $('category').value !== type) return '';
    if (!(name+' '+type).toLowerCase().includes($('search').value.trim().toLowerCase())) return '';
    return `<article><figure>${picture(i,color,type==='Speakers')}</figure>
      <div class="row"><div><b>${name}</b><p>${type}</p>${money(price)}</div>
      <button onclick="change(${i},1)">+ Add</button></div></article>`;
  }).join('') || 'No matching products.';
}
$('search').oninput = $('category').onchange = catalog;
catalog();

const dialog = document.querySelector('dialog');
const cart = JSON.parse(localStorage.getItem('shopverse-v1') || '{}');
function change(i,delta){
  cart[i]=(cart[i]||0)+delta;
  if(cart[i]<=0) delete cart[i];
  localStorage.setItem('shopverse-v1',JSON.stringify(cart));
  renderCart();
}
function renderCart(){
  let count=0, total=0;
  $('items').innerHTML=Object.entries(cart).map(([i,q])=>{
    const [name,,price]=products[i];
    count+=q;
    total+=price*q;
    return `<div class="row"><div>${name}<p>${money(price*q)}</p></div>
    <button aria-label="Decrease ${name}" onclick="change(${i},-1)">−</button>${q}
    <button aria-label="Increase ${name}" onclick="change(${i},1)">+</button></div>`;
  }).join('') || 'Your cart is empty.';
  $('bag').textContent='Cart ('+count+')';
  $('total').textContent='Total '+money(total);
  $('notice').textContent='';
  $('checkout').hidden=!count;
  $('checkout').textContent='Checkout';
}
$('bag').onclick=()=>{renderCart(); dialog.showModal()};
$('checkout').onclick=()=>{
  if($('checkout').textContent==='Checkout'){
    $('notice').textContent='Review your items above. This demo takes no payment and sends no order.';
    $('checkout').textContent='Confirm demo order';
  }else{
    for(const key in cart) delete cart[key];
    localStorage.removeItem('shopverse-v1');
    renderCart();
    $('notice').textContent='Demo order complete. Thank you!';
  }
};
renderCart();
