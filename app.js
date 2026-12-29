const $=id=>document.getElementById(id),main=$('main'),panel=$('panel')
const paths={heart:'M12 21 3 12C-2 5 7-1 12 6 17-1 26 5 21 12Z',bag:'M4 7h16l1 14H3Z M8 9V6a4 4 0 0 1 8 0v3',search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',sliders:'M3 7h5m4 0h9M3 17h9m4 0h5M8 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0',arrow:'M3 12h18m-7-7 7 7-7 7',right:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6',close:'M5 5l14 14M5 19 19 5',plus:'M4 12h16M12 4v16'}
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
document.querySelectorAll('[data-icon]').forEach(e=>e.insertAdjacentHTML('afterbegin',icon(e.dataset.icon)))
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const read=(k,d)=>JSON.parse(localStorage.getItem('dk-'+k)||'null')??d, save=(k,v)=>localStorage.setItem('dk-'+k,JSON.stringify(v))
let cart=read('cart',{}),likes=read('likes',[]),changes=read('changes',{}),orders=read('orders',[]),slide=0,style=0,budget=1000,selected=[...sets[0]],timer
products.forEach(p=>Object.assign(p,changes[p.id]))
const money=n=>n.toLocaleString('fr-FR')+' DH',sum=ids=>ids.reduce((a,i)=>a+products[i].price,0),total=()=>Object.entries(cart).reduce((n,[i,q])=>n+products[i].price*q,0)
function sync(){save('cart',cart);$('count').textContent=Object.values(cart).reduce((a,b)=>a+b,0)}
function toast(t){$('toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2400)}
const photo=(i,n=0)=>`<span class="photo" role="img" aria-label="${esc(products[i].name)}" style="background-image:url('${products[i].images?.[n]||i+'.webp'}')"></span>`
const btn=(act,label,cls='',aria='')=>`<button data-act="${act}" class="${cls}" ${aria?'aria-label="'+aria+'"':''}>${label}</button>`
const link=(url,label,cls='')=>`<a href="#${url}" class="${cls}">${label}</a>`
const page=s=>`<section class="wrap page">${s}</section>`
const note='<p class="muted">Aperçu de la boutique · Visuels illustratifs et tarifs indicatifs. Disponibilité et livraison à confirmer.</p>'
const title=(t,url='shop',more='Tout voir')=>`<div class="title"><h2>${t}</h2>${url?link(url,more+icon('arrow')):''}</div>`
function card(i){let p=products[i];return `<article class="card">${link('item/'+i,'<div class="tile">'+photo(i)+'</div><h3>'+esc(p.name)+'</h3>')}${btn('like:'+i,icon('heart'),'like '+(likes.includes(i)?'liked':''),'Favori '+esc(p.name))}<div class="row"><b>${money(p.price)}</b>${p.stock==='out'?'Épuisé':btn('add:'+i,icon('plus'),'square','Ajouter au panier')}</div></article>`}
const grid=ids=>ids.length?'<div class="grid">'+ids.map(card).join('')+'</div>':'<p>Aucun produit à afficher. '+link('shop','Voir la boutique','accent')+'</p>'
const slides=[['Design your space','Ton bureau.','Ton style.','Des accessoires pensés pour ton espace de travail.','shop','Explorer la boutique'],['Packs DESKORA','Un pack.','Ton univers.','Cinq sélections pour équiper ton bureau.','packs','Voir les packs'],['Organisation','Moins de fils.','Plus de place.','Donne une place à chaque accessoire.','shop/2','Voir la sélection']]
function hero(){let [tag,a,b,c,u,l]=slides[slide];return `<div class="wrap"><div class="eyebrow">${tag}</div><h1>${a}<br><em>${b}</em></h1><p>${c}</p><div class="row">${link(u,l+icon('arrow'),'btn')}${link('setup',icon('sliders')+'Créer mon setup','btn outline')}</div><div class="controls">${slides.map((_,i)=>btn('slide:'+i,'','dot '+(i===slide?'active':''),'Bannière '+(i+1))).join('')}${btn('slide:'+(slide+2)%3,icon('left'),'circle push','Précédent')}${btn('slide:'+(slide+1)%3,icon('right'),'circle','Suivant')}</div></div>`}
const featured=[6,18,0,14,7,9,19,22],fresh=[16,24,21,23]
function home(){return `<section class="hero" id="hero">${hero()}</section><div class="wrap"><section class="section">${title('Explorer par catégorie','shop','Tout voir')}<div class="cats">${categories.map((c,i)=>link('shop/'+i,photo([0,6,9,14,19,22][i])+c)).join('')}</div></section><section class="section stack">${title('La sélection DESKORA')}${note}${grid(featured)}</section><div class="row banner"><h2>Un setup complet en un clic.</h2>${link('packs','Découvrir les packs'+icon('arrow'),'btn')}</div><section class="section">${title('Nouveautés','new')}${grid(fresh)}</section>${link('faq','Livraison, disponibilités et retours '+icon('arrow'))}</div>`}
const options=(arr,value)=>arr.map((x,i)=>`<option value="${i}" ${i==value?'selected':''}>${esc(x)}</option>`).join('')
const norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[- ]/g,'')
function shop(cat,q=''){
$('query').value=q
const attr=k=>[...new Set(products.map(p=>p[k]).filter(Boolean))]
main.innerHTML=page(`<h1>${q?'Résultats pour « '+esc(q)+' »':categories[cat]||'Tous les produits'}</h1>${note}<div class="row filters" id="filters"><select aria-label="Catégorie" id="cat"><option value="">Toutes les catégories</option>${options(categories,cat??-1)}</select><input type="number" min="0" placeholder="Prix max (DH)" id="max" aria-label="Prix maximum"><select id="style" aria-label="Style"><option value="">Tous les styles</option>${options(styles,-1)}</select>${['material','color'].map((k,i)=>'<select id="'+k+'" aria-label="'+['Matière','Couleur'][i]+'"><option value="">'+['Matière','Couleur'][i]+'</option>'+attr(k).map(x=>'<option>'+esc(x)+'</option>').join('')+'</select>').join('')}<select id="stock" aria-label="Stock"><option value="">Disponibilité</option><option value="yes">En stock</option><option value="unknown">À confirmer</option></select><select id="sort" aria-label="Tri">${options(['Sélection','Prix croissant','Prix décroissant','Nouveautés'],0)}</select></div><div id="results"></div>`)
function filter(){const val=k=>$(k).value;let list=products.filter(p=>norm([p.name,categories[p.cat],p.material,p.desc].join(' ')).includes(norm(q))&&(!val('max')||p.price<=+val('max'))&&(!val('style')||sets[val('style')].includes(p.id))&&['cat','color','material','stock'].every(k=>!val(k)||val(k)==(p[k]||'unknown')))
let sort=+val('sort');if(sort)list.sort((a,b)=>sort===3?Number(fresh.includes(b.id))-Number(fresh.includes(a.id)):(a.price-b.price)*(sort===1?1:-1))
$('results').innerHTML=grid(list.map(p=>p.id))}
$('filters').oninput=filter;$('cat').onchange=()=>go('shop'+($('cat').value?'/'+$('cat').value:''));filter()}
function item(i){let p=products[i];return page(`<div class="split"><div><div class="tile" id="big">${photo(i)}</div><div class="row">${p.images?.map((_,j)=>btn('photo:'+j,photo(i,j),'thumb')).join('')||''}</div></div><div class="stack">${link('shop/'+p.cat,categories[p.cat],'accent')}<h1>${esc(p.name)}</h1><h2>${money(p.price)}</h2><p>${esc(p.desc)}</p><p>${[p.material,p.color,p.stock==='yes'?'En stock':p.stock==='out'?'Épuisé':'Stock à confirmer'].filter(Boolean).map(esc).join(' · ')}</p><div class="row">${p.stock==='out'?'':'<input id="qty" type="number" value="1" min="1" max="99" aria-label="Quantité" style="width:78px">'+btn('add:'+i,icon('bag')+'Ajouter au panier','btn')}${btn('like:'+i,icon('heart'),likes.includes(i)?'liked':'','Favoris')}</div>${note}${link('faq','Livraison et retours '+icon('right'))}</div></div><div class="section">${title('Pour compléter ton setup')}${grid([...new Set([...products.filter(x=>x.cat===p.cat).map(x=>x.id),...featured])].filter(n=>n!==i).slice(0,4))}</div>`)}
function packPage(){return page('<h1>Packs DESKORA</h1>'+note+'<div class="stack section">'+packs.map(([name,ids],i)=>`<div class="box stack"><div class="title"><h2>${name}</h2><b>${money(sum(ids))}</b></div><div class="row">${ids.map(id=>link('item/'+id,'<span class="thumb">'+photo(id)+'</span>'+esc(products[id].name))).join('')}</div><div class="row">${btn('pack:'+i,'Ajouter le pack','btn')}${btn('edit:'+i,'Personnaliser','btn dark')}</div></div>`).join('')+'</div>')}
function setup(){let ids=[...new Set([...sets[style],...products.map(p=>p.id)])];main.innerHTML=page(`<h1>Créer mon setup</h1>${note}<div class="row filters"><label>Style<select id="preset">${options(styles,style)}</select></label><label>Budget en DH<input type="number" min="0" id="budget" value="${budget}"></label></div><div class="grid">${ids.map(i=>btn('pick:'+i,photo(i)+'<b>'+esc(products[i].name)+'</b>'+money(products[i].price)+'<span>'+(selected.includes(i)?'✓ Sélectionné':'+ Ajouter')+'</span>','box stack '+(selected.includes(i)?'chosen':''))).join('')}</div><div class="box row summary"><b id="live"></b>${btn('all','Ajouter au panier','btn push')}</div>`)
function live(){let n=sum(selected);$('live').textContent=selected.length+' articles · '+money(n)+' · '+(n>budget?'Dépassement de ':'Reste ')+money(Math.abs(budget-n))}
$('budget').oninput=e=>{budget=Math.max(0,+e.target.value);live()};$('preset').onchange=e=>{style=+e.target.value;selected=[...sets[style]];setup()};live()}
function drawer(name,html){panel.innerHTML=title(name,'').replace('</h2>','</h2>'+btn('close',icon('close'),'','Fermer'))+html;if(!panel.open)panel.showModal()}
function lines(edit){return Object.entries(cart).map(([i,q])=>`<div class="line"><span class="thumb">${photo(i)}</span><div style="flex:1">${link('item/'+i,esc(products[i].name))}<p>${q} × ${money(products[i].price)}</p>${edit?'<div class="qty">'+btn('minus:'+i,'−')+q+btn('more:'+i,'+')+'</div>':''}</div>${edit?btn('remove:'+i,icon('close'),'','Retirer'):money(q*products[i].price)}</div>`).join('')}
function basket(){sync();drawer('Mon panier',Object.keys(cart).length?lines(true)+'<div class="section stack"><h3>Sous-total · '+money(total())+'</h3>'+note+link('checkout','Passer à la commande','btn')+btn('close','Continuer mes achats')+'</div>':'<div class="stack"><p>Ton panier est vide.</p>'+link('shop','Explorer la boutique','btn')+'</div>')}
function add(ids,q=1){if(!ids.length)return toast('Sélectionne un produit');if(ids.some(i=>products[i].stock==='out'))return toast('Un article est épuisé');ids.forEach(i=>cart[i]=Math.min(99,(cart[i]||0)+q));basket()}
function checkout(){if(!Object.keys(cart).length)return go('shop')
main.innerHTML=page(`<h1>Commande test</h1><div class="split"><form id="order" class="stack"><p>Utilise des coordonnées fictives. Cette simulation reste dans ton navigateur.</p><label>Nom complet<input required></label><label>Téléphone marocain<input type="tel" required placeholder="06 12 34 56 78" id="phone"></label><label>Ville<input required></label><label>Adresse au Maroc<input required></label><label>Code postal<input pattern="[0-9]{5}" required></label><p>Mode de paiement · Simulation uniquement. Aucun débit.</p><button class="btn">Simuler la commande</button></form><div class="box stack"><h2>Récapitulatif</h2>${lines(false)}<h3>Articles · ${money(total())}</h3><p>Frais, zones et délais de livraison à confirmer. Total hors livraison.</p>${btn('cart','Modifier le panier','accent')}</div></div>`)
$('order').onsubmit=e=>{e.preventDefault();if(!/^(?:0|\+212)[567]\d{8}$/.test($('phone').value.replace(/\s/g,'')))return toast('Vérifie le numéro marocain')
orders.unshift({date:new Date().toLocaleString('fr-FR'),cart,total:total()});save('orders',orders);cart={};sync();main.innerHTML=page('<div class="stack"><h1>Simulation terminée</h1><p>Aucune commande envoyée, aucun paiement effectué. Le récapitulatif est disponible dans Gestion locale.</p>'+link('shop','Retour à la boutique','accent')+'</div>');scrollTo(0,0)}}
function manage(i=0){let p=products[i];main.innerHTML=page(`<h1>Gestion locale</h1><p>Les modifications restent sur ce navigateur. Les simulations ne conservent aucune coordonnée.</p><div class="split section"><form id="editor" class="stack"><label>Produit<select id="pid">${options(products.map(x=>x.name),i)}</select></label><label>Nom<input id="name" required value="${esc(p.name)}"></label><label>Prix indicatif en DH<input id="price" type="number" min="1" required value="${p.price}"></label><label>Description<textarea id="desc" required>${esc(p.desc)}</textarea></label><label>Catégorie<select id="category">${options(categories,p.cat)}</select></label><label>Disponibilité<select id="available">${options(['À confirmer','En stock','Épuisé'],['unknown','yes','out'].indexOf(p.stock))}</select></label><label>Remplacer les photos<input type="file" id="pics" multiple accept="image/png,image/jpeg,image/webp"></label><button class="btn">Enregistrer</button>${btn('reset:'+i,'Rétablir le produit initial')}</form><div class="tile">${photo(i)}</div></div><h2>Commandes test</h2>${orders.map(o=>'<details><summary>'+o.date+' · '+money(o.total)+'</summary>'+Object.entries(o.cart).map(([k,v])=>'<p>'+v+' × '+esc(products[k].name)+'</p>').join('')+'</details>').join('')||'<p>Aucune simulation.</p>'}`)
$('pid').onchange=e=>manage(+e.target.value)
$('editor').onsubmit=async e=>{e.preventDefault();let x={...changes[i],name:$('name').value,price:+$('price').value,desc:$('desc').value,cat:+$('category').value,stock:['unknown','yes','out'][+$('available').value]}
try{if($('pics').files.length)x.images=await Promise.all([...$('pics').files].map(async f=>{const img=await createImageBitmap(f),c=document.createElement('canvas'),r=Math.min(1,950/Math.max(img.width,img.height));c.width=img.width*r;c.height=img.height*r;c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/webp',.83)}))
save('changes',{...changes,[i]:x});changes[i]=x;Object.assign(p,x);manage(i);toast('Produit enregistré')}catch{toast('Image illisible ou stockage local plein')}}}
const info={about:['À propos de DESKORA','DESKORA rassemble des accessoires pour aménager les bureaux au Maroc. Du coin études au studio de création, compose ton espace pièce par pièce ou pars de l’un de nos cinq packs.'],faq:['Livraison et retours','Où livrez-vous ? Les villes desservies au Maroc, les délais et les frais restent à confirmer avec le transporteur.','Comment payer ? La boutique est en démonstration. Le paiement en ligne et le paiement à la livraison sont désactivés.','Comment retourner un article ? Les modalités de retour et de nouvelle livraison seront précisées avant l’ouverture. Aucun colis ne sera expédié pendant la démonstration.'],contact:['Contact','Les coordonnées du service client seront disponibles à l’ouverture de la boutique.'],legal:['Mentions légales','Version de démonstration. Les informations sur le vendeur et les conditions de vente restent à compléter avant ouverture.','Le panier, les favoris, les modifications et les simulations utilisent le stockage local du navigateur. Efface les données du site pour les supprimer.']}
function go(s){if(location.hash==='#'+s)render();else location.hash=s}
function render(){panel.close();scrollTo(0,0);$('query').value='';let [r,v]=location.hash.slice(1).split('/')
if(r==='shop')return shop(v)
if(r==='search')return shop(undefined,decodeURIComponent(v||''))
if(r==='setup')return setup()
if(r==='checkout')return checkout()
if(r==='manage')return manage()
if(r==='item'&&products[+v])main.innerHTML=item(+v)
else if(r==='packs')main.innerHTML=packPage()
else if(r==='new'||r==='likes')main.innerHTML=page('<div class="stack"><h1>'+(r==='new'?'Nouveautés':'Mes favoris')+'</h1>'+note+grid(r==='new'?fresh:likes)+'</div>')
else if(Object.hasOwn(info,r))main.innerHTML=page('<div class="stack"><h1>'+info[r][0]+'</h1>'+info[r].slice(1).map(x=>'<p>'+x+'</p>').join('')+link('shop','Retour à la boutique','accent')+'</div>')
else main.innerHTML=home()}
$('search').onsubmit=e=>{e.preventDefault();let q=$('query').value.trim();go(q?'search/'+encodeURIComponent(q):'shop')}
document.addEventListener('click',e=>{
if(e.target.closest('a'))panel.close()
let b=e.target.closest('[data-act]');if(!b)return;e.preventDefault()
let [a,n]=b.dataset.act.split(':'),i=+n
switch(a){
case 'slide':slide=i;$('hero').innerHTML=hero();break
case 'menu':drawer('Catégories','<div class="links">'+categories.map((c,j)=>link('shop/'+j,photo([0,6,9,14,19,22][j]).replace('class="photo"','class="photo thumb"')+c)).join('')+'</div>');break
case 'likes':go('likes');break
case 'like':likes=likes.includes(i)?likes.filter(x=>x!==i):[...likes,i];save('likes',likes);b.classList.toggle('liked');if(location.hash==='#likes')render();break
case 'photo':$('big').innerHTML=photo(+location.hash.split('/')[1],i);break
case 'cart':basket();break
case 'close':panel.close();break
case 'add':if(!$('qty')||$('qty').reportValidity())add([i],+$('qty')?.value||1);break
case 'more':add([i]);break
case 'minus':if(--cart[i]>0){basket();break}
case 'remove':delete cart[i];basket();break
case 'pack':add(packs[i][1]);break
case 'edit':selected=[...packs[i][1]];style=[3,2,0,5,4][i];go('setup');break
case 'pick':selected=selected.includes(i)?selected.filter(x=>x!==i):[...selected,i];setup();break
case 'all':add(selected);break
case 'reset':delete changes[i];save('changes',changes);location.reload()
}})
panel.onclick=e=>{if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)panel.close()}
window.onhashchange=render;sync();render()
