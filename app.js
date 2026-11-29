/* DEYVID STORE: edita aquí número, categorías, colores, tallas y precios */
var IMG={
 "cdn": "img/chaleco-dama-negro.jpg",
 "cdv": "img/chaleco-dama-vino.jpg",
 "cdr": "img/chaleco-dama-rojo.jpg",
 "cka": "img/chaleco-caballero-azulino.jpg",
 "ckp": "img/chaleco-caballero-plomo.jpg",
 "ckv": "img/chaleco-caballero-verde-botella.jpg",
 "len": "img/lentes-sol.jpg",
 "ra": "img/reloj-azul.jpg",
 "rn": "img/reloj-negro.jpg",
 "j1": "img/coleccion-figura-luces.jpg",
 "j2": "img/coleccion-figura-accion.jpg",
 "cad": "img/casaca-dama-melon.jpg",
 "cac": "img/casaca-caballero-plomo.jpg"
};
var WA="51954743338";
var CATS={
"chalecos-dama":{n:"Chalecos de dama",tag:"Abrigo sin perder estilo",pain:"¿Hace frío y no quieres tapar tu outfit?",sub:"Un chaleco abriga el torso, deja libres los brazos y combina con todo.",
 items:[{n:"Chaleco de dama con forro de peluche",d:"Impermeable, con forro de peluche ultra cálido y corte princesa que se ajusta a tu figura.",c:[["Negro","#111","cdn"],["Vino","#6d1f2f","cdv"],["Rojo","#c0272d","cdr"]],s:[["S",38],["M",38],["L",38],["XL",42],["XXL",45]]}]},
"chalecos-caballero":{n:"Chalecos de caballero",tag:"Ligero y con movimiento",pain:"¿Quieres abrigo, pero sin sentirte rígido?",sub:"Con capucha e interior abrigador, ideal para el trabajo y la calle.",
 items:[{n:"Chaleco de caballero con capucha",d:"Acolchado ligero con capucha, forro interior y bolsillos con cierre.",c:[["Azulino","#1e63d8","cka"],["Plomo","#7a7a7a","ckp"],["Verde botella","#1f4a2c","ckv"]],s:[["S",45],["M",45],["L",45],["XL",50]]}]},
"casacas-dama":{n:"Casacas de dama",tag:"Abrigo que sí te queda",pain:"¿Cansada de casacas que no abrigan o no te favorecen?",sub:"Interior de peluche, corte princesa y capucha desmontable con cierre.",
 items:[{n:"Casaca de dama con capucha y peluche",d:"Interior de peluche para abrigo total, bolsillos con cierre y capucha desmontable.",c:[["Melón","#e0806a","cad"]],s:[["S",45],["M",45],["L",45]]}]},
"casacas-caballero":{n:"Casacas de caballero",tag:"Presencia en cualquier lugar",pain:"¿Tu casaca ya no va con lo que quieres proyectar?",sub:"Casacas con capucha e interior abrigador, de día y de noche.",
 items:[{n:"Casaca de caballero con capucha",d:"Acolchada, con interior de peluche y capucha para el frío fuerte.",c:[["Plomo","#6b6b6b","cac"]],s:[["S",55],["M",55],["L",55],["XL",60]]}]},
"lentes":{n:"Lentes de sol",tag:"Protege tus ojos con estilo",pain:"¿El sol te molesta y tus lentes no te hacen ver bien?",sub:"Protección UV400 y lunas polarizadas para el día a día.",
 items:[{n:"Lentes de sol deportivos UV400 polarizados",d:"Lunas espejadas y montura ligera, ideales para sol, calle y deporte.",c:[["Verde","#7bd45a","len"],["Rosa","#f07fb0","len"],["Naranja","#ff6a2b","len"]],s:[["Única",40]]}]},
"relojes":{n:"Relojes",tag:"Que tu muñeca hable por ti",pain:"¿Tu reloj ya no dice quién eres?",sub:"Relojes con diseño llamativo para cualquier ocasión.",
 items:[{n:"Reloj azul",c:[["Azul","#1f3a8a","ra"]],s:[["Única",160]]},{n:"Reloj negro",c:[["Negro","#111","rn"]],s:[["Única",160]]}]},
"juguetes":{n:"Colecciones",tag:"Figuras para coleccionar",pain:"¿Buscas un regalo que sí emocione?",sub:"Figuras de colección para fans y coleccionistas.",
 items:[{n:"Figura de colección con luces",c:[["Único","#3aa0ff","j1"]],s:[["Única",160]]},{n:"Figura de colección en acción",c:[["Único","#3aa0ff","j2"]],s:[["Única",160]]}]}
};
var $=function(s){return document.querySelector(s)};
function wa(t){return "https://wa.me/"+WA+"?text="+encodeURIComponent(t)}
$("#hWa").href=$("#fab").href=wa("Hola DEYVID STORE, quiero ver sus productos.");

function card(k,i,tag){
 var it=CATS[k].items[i],ci=0,si=0,a=document.createElement("article");
 a.className="card"+(CATS[k].items.length==1?" solo":"");
 var mc=it.c.length>1,ms=it.s.length>1;
 a.innerHTML='<div class="ph"><img alt="'+it.n+'"><svg class="logo"><use href="#lg"/></svg>'+(tag?'<span class="tag">'+tag+'</span>':'')+'</div><div class="cb"><h3>'+it.n+'</h3>'+(it.d?'<p class="d">'+it.d+'</p>':'')+(mc?'<div class="dots" role="group" aria-label="Color"></div>':'')+(ms?'<div class="chips" role="group" aria-label="Talla"></div>':'')+'<div class="price"></div><a class="btn sm" target="_blank" rel="noopener">Pedir por WhatsApp</a></div>';
 var img=a.querySelector("img"),btn=a.querySelector(".btn"),pr=a.querySelector(".price");
 function upd(){
  var col=it.c[ci],sz=it.s[si];
  img.src=IMG[col[2]];
  pr.innerHTML="S/ "+sz[1];
  btn.href=wa("Hola DEYVID STORE, quiero el "+it.n+(mc?" en color "+col[0]:"")+(ms?", talla "+sz[0]:"")+" (S/ "+sz[1]+").");
 }
 function group(sel,arr,mk,set){
  var box=a.querySelector(sel);if(!box)return;
  arr.forEach(function(v,j){var b=mk(v);b.setAttribute("aria-pressed",j==0);
   b.onclick=function(){set(j);box.querySelectorAll("button").forEach(function(x){x.setAttribute("aria-pressed",x===b)});upd()};box.appendChild(b)});
 }
 group(".dots",it.c,function(v){var d=document.createElement("button");d.className="dot";d.style.background=v[1];d.title=v[0];d.setAttribute("aria-label",v[0]);return d},function(j){ci=j});
 group(".chips",it.s,function(v){var d=document.createElement("button");d.className="chip";d.textContent=v[0];return d},function(j){si=j});
 upd();return a;
}
function tile(k,pic){
 var c=CATS[k],a=document.createElement("a");a.className="tile"+(pic?" pic":"");a.href="#"+k;
 if(pic)a.style.backgroundImage="linear-gradient(to top,rgba(10,10,10,.95) 18%,rgba(10,10,10,.1)),url("+IMG[c.items[0].c[0][2]]+")";
 a.innerHTML='<svg><use href="#lg"/></svg><h3>'+c.n+'</h3><span>'+c.tag+'</span>';return a;
}
var keys=Object.keys(CATS);
keys.forEach(function(k,i){$("#picker").appendChild(tile(k));$("#feat").appendChild(card(k,0,i%2?"Nuevo":"Más pedido"))});
$("#picker").lastChild.classList.add("wide");

var cur=null;
function show(k){
 if(!CATS[k]){cur=null;$("#home").hidden=false;$("#cat").hidden=true;document.title="DEYVID STORE | Catálogo";return}
 cur=k;var c=CATS[k];
 $("#home").hidden=true;$("#cat").hidden=false;$("#q").value="";$("#q").hidden=c.items.length<3;
 $("#cTitle").textContent=c.n;$("#cPain").innerHTML=c.pain+"<small>"+c.sub+"</small>";
 document.title=c.n+" | DEYVID STORE";
 draw("");
 var m=$("#more");m.innerHTML="";keys.filter(function(x){return x!=k}).forEach(function(x){m.appendChild(tile(x,true))});
 window.scrollTo(0,0);
}
function draw(t){
 var g=$("#grid");g.innerHTML="";var n=0;
 CATS[cur].items.forEach(function(it,i){if(it.n.toLowerCase().indexOf(t.toLowerCase())>-1){g.appendChild(card(cur,i,i==0?"Nuevo":""));n++}});
 $("#none").hidden=n>0;
}
$("#q").oninput=function(){if(cur)draw(this.value.trim())};
document.addEventListener("click",function(e){var b=e.target.closest("[data-go]");if(b){e.preventDefault();try{history.replaceState(null,"",location.pathname)}catch(x){}show(null);window.scrollTo(0,0)}});
function route(){show(location.hash.slice(1))}
window.addEventListener("hashchange",route);route();
