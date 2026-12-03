"use strict";
(() => {
/* ================= Données ================= */
const THEMES={
 "Nourriture":{
  "Fruits et légumes":[["Pomme","Poire"],["Citron","Orange"],["Fraise","Framboise"],["Tomate","Poivron"],["Carotte","Radis"],["Pêche","Abricot"],["Melon","Pastèque"],["Courgette","Concombre"]],
  "Plats":[["Pizza","Quiche"],["Raclette","Fondue"],["Lasagnes","Gratin"],["Burger","Sandwich"],["Sushi","Sashimi"],["Soupe","Velouté"],["Couscous","Paella"],["Omelette","Œuf au plat"]],
  "Sucré":[["Croissant","Brioche"],["Crêpe","Gaufre"],["Miel","Confiture"],["Chocolat","Caramel"],["Glace","Sorbet"],["Macaron","Meringue"],["Éclair","Religieuse"],["Bonbon","Chewing-gum"]],
  "Boissons":[["Café","Thé"],["Vin","Bière"],["Jus d'orange","Limonade"],["Champagne","Cidre"],["Chocolat chaud","Café au lait"],["Eau gazeuse","Soda"],["Cocktail","Smoothie"]],
  "Épicerie":[["Beurre","Margarine"],["Ketchup","Mayonnaise"],["Fromage","Yaourt"],["Pain","Baguette"],["Frites","Chips"],["Sel","Poivre"],["Riz","Pâtes"]]
 },
 "Objets":{
  "Maison":[["Oreiller","Coussin"],["Bougie","Lampe"],["Miroir","Fenêtre"],["Chaise","Tabouret"],["Couverture","Drap"],["Canapé","Fauteuil"],["Rideau","Volet"],["Tapis","Paillasson"]],
  "Cuisine":[["Fourchette","Cuillère"],["Tasse","Verre"],["Ciseaux","Couteau"],["Poêle","Casserole"],["Four","Micro-ondes"],["Frigo","Congélateur"],["Passoire","Tamis"]],
  "Accessoires":[["Montre","Bracelet"],["Lunettes","Lentilles"],["Parapluie","Parasol"],["Valise","Sac à dos"],["Bonnet","Casquette"],["Écharpe","Cravate"],["Bague","Collier"],["Portefeuille","Porte-monnaie"]],
  "High-tech":[["Téléphone","Tablette"],["Ordinateur","Console"],["Casque","Écouteurs"],["Télévision","Projecteur"],["Clé USB","Disque dur"],["Souris","Clavier"],["Appareil photo","Caméra"]],
  "École et bureau":[["Stylo","Crayon"],["Gomme","Correcteur"],["Cahier","Classeur"],["Règle","Équerre"],["Agrafeuse","Trombone"],["Cartable","Trousse"]]
 },
 "Lieux":{
  "En ville":[["Boulangerie","Pâtisserie"],["Bibliothèque","Librairie"],["Cinéma","Théâtre"],["Hôpital","Pharmacie"],["Supermarché","Marché"],["Musée","Galerie"],["Restaurant","Café"],["Mairie","Poste"]],
  "Nature":[["Montagne","Colline"],["Forêt","Jungle"],["Lac","Rivière"],["Désert","Savane"],["Grotte","Tunnel"],["Cascade","Fontaine"],["Volcan","Geyser"]],
  "Vacances":[["Plage","Piscine"],["Hôtel","Camping"],["Parc d'attractions","Fête foraine"],["Château","Palais"],["Station de ski","Village de montagne"],["Île","Presqu'île"],["Croisière","Ferry"]]
 },
 "Transports":{
  "Sur la route":[["Voiture","Camion"],["Moto","Scooter"],["Vélo","Trottinette"],["Bus","Tramway"],["Train","Métro"],["Taxi","Ambulance"],["Tracteur","Moissonneuse"]],
  "Air et mer":[["Avion","Hélicoptère"],["Bateau","Voilier"],["Sous-marin","Paquebot"],["Montgolfière","Parachute"],["Fusée","Satellite"],["Kayak","Pédalo"]],
  "Infrastructures":[["Gare","Aéroport"],["Port","Marina"],["Parking","Garage"],["Autoroute","Nationale"],["Péage","Station-service"],["Pont","Viaduc"]]
 },
 "Métiers":{
  "Santé et secours":[["Médecin","Infirmier"],["Pompier","Policier"],["Dentiste","Chirurgien"],["Pharmacien","Vétérinaire"],["Ambulancier","Secouriste"],["Kiné","Ostéopathe"]],
  "Artisans":[["Boulanger","Pâtissier"],["Plombier","Électricien"],["Menuisier","Charpentier"],["Maçon","Couvreur"],["Boucher","Charcutier"],["Coiffeur","Barbier"],["Mécanicien","Carrossier"]],
  "Bureau et services":[["Avocat","Juge"],["Professeur","Directeur"],["Journaliste","Écrivain"],["Comptable","Banquier"],["Serveur","Barman"],["Pilote","Hôtesse de l'air"],["Ingénieur","Technicien"]],
  "Spectacle":[["Acteur","Chanteur"],["Magicien","Clown"],["Photographe","Peintre"],["DJ","Musicien"],["Danseur","Mannequin"],["Footballeur","Arbitre"]]
 },
 "Loisirs":{
  "Sports":[["Football","Rugby"],["Tennis","Badminton"],["Ski","Snowboard"],["Natation","Plongée"],["Basket","Handball"],["Boxe","Judo"],["Course à pied","Marche"],["Golf","Mini-golf"]],
  "Musique":[["Guitare","Violon"],["Piano","Accordéon"],["Batterie","Djembé"],["Trompette","Saxophone"],["Karaoké","Concert"],["Rap","Slam"],["Chorale","Fanfare"]],
  "Jeux":[["Échecs","Dames"],["Jeux vidéo","Jeux de société"],["Puzzle","Lego"],["Cartes","Dés"],["Bowling","Billard"],["Cache-cache","Chat perché"],["Loto","Bingo"]],
  "Activités":[["Peinture","Dessin"],["Randonnée","Escalade"],["Yoga","Pilates"],["Pêche","Chasse"],["Jardinage","Bricolage"],["Cuisine","Pâtisserie"],["Lecture","Écriture"]]
 },
 "Animaux":{
  "Compagnie et ferme":[["Chat","Chien"],["Lapin","Hamster"],["Cheval","Âne"],["Mouton","Chèvre"],["Poule","Canard"],["Vache","Taureau"],["Cochon","Sanglier"]],
  "Sauvages":[["Lion","Tigre"],["Loup","Renard"],["Crocodile","Lézard"],["Éléphant","Rhinocéros"],["Singe","Gorille"],["Ours","Panda"],["Girafe","Zèbre"]],
  "Mer":[["Dauphin","Requin"],["Baleine","Orque"],["Pieuvre","Calamar"],["Crabe","Homard"],["Méduse","Étoile de mer"],["Phoque","Otarie"],["Saumon","Truite"]],
  "Oiseaux et insectes":[["Abeille","Guêpe"],["Hibou","Aigle"],["Papillon","Libellule"],["Pingouin","Manchot"],["Fourmi","Termite"],["Moustique","Mouche"],["Perroquet","Perruche"],["Pigeon","Corbeau"]]
 }
};
const TH=Object.keys(THEMES);
const SUBS=[];TH.forEach(t=>Object.keys(THEMES[t]).forEach(s=>SUBS.push(t+"|"+s)));
const subPairs=id=>{const [t,s]=id.split("|");return(THEMES[t]&&THEMES[t][s])||[]};
const themeSubs=t=>SUBS.filter(id=>id.startsWith(t+"|"));
function fixSubs(set){if(!Array.isArray(set.subs)){const old=Array.isArray(set.cats)?set.cats:TH;set.subs=SUBS.filter(id=>old.includes(id.split("|")[0]));delete set.cats}set.subs=set.subs.filter(id=>SUBS.includes(id));if(!set.subs.length)set.subs=SUBS.slice()}
const ROLE={civ:"Civil",uc:"Undercover",white:"Mr. White"};
const NAME_POOL=["Alice","Bastien","Chloé","David","Emma","Farid","Gaëlle","Hugo","Inès","Jules","Léa","Mathis","Nora","Oscar","Paul","Rose","Sami","Théo","Zoé","Lucas","Manon","Yanis"];
const PREFIX="undercover-fr-v1-";
const PCFG=(()=>{try{const q=new URLSearchParams(location.search).get("peerhost");if(q&&/^(localhost|127\.0\.0\.1):\d+$/.test(q)){const [host,port]=q.split(":");return{host,port:+port,path:"/",secure:false,debug:0}}}catch(e){}return{debug:0}})();

/* ================= Outils ================= */
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"").replace(/s$/,"");
const clean=(s,n=16)=>String(s==null?"":s).replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g,"").trim().slice(0,n);
const rid=()=>Math.random().toString(36).slice(2,8);
const genCode=()=>{const L="ABCDEFGHJKLMNPQRSTUVWXYZ";let c="";for(let i=0;i<4;i++)c+=L[Math.floor(Math.random()*L.length)];return c};
const CID=ls.get("uc_cid")||(()=>{const c="c"+rid()+rid();ls.set("uc_cid",c);return c})();

/* ================= Visuels ================= */
const MASK="M10 42 C10 30 24 25 36 29 C42 31 46 35 50 35 C54 35 58 31 64 29 C76 25 90 30 90 42 C90 56 80 66 68 66 C60 66 55 61 50 58 C45 61 40 66 32 66 C20 66 10 56 10 42 Z M22 45 C24 39 34 38 40 43 C38 50 26 52 22 45 Z M78 45 C76 39 66 38 60 43 C62 50 74 52 78 45 Z";
const svgMask=cls=>`<svg class="${cls||""}" viewBox="0 0 100 100" aria-hidden="true"><path d="${MASK}" fill="currentColor" fill-rule="evenodd"/></svg>`;
const ICON={
 civ:`<svg class="ico c-civ" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-width="7"/><circle cx="37" cy="44" r="5" fill="currentColor"/><circle cx="63" cy="44" r="5" fill="currentColor"/><path d="M34 60 Q50 74 66 60" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>`,
 uc:`<svg class="ico c-uc" viewBox="0 0 100 100" aria-hidden="true"><path d="${MASK}" fill="currentColor" fill-rule="evenodd"/></svg>`,
 white:`<svg class="ico c-white" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-width="7" stroke-dasharray="10 9"/><text x="50" y="66" text-anchor="middle" font-family="Unbounded,sans-serif" font-weight="800" font-size="44" fill="currentColor">?</text></svg>`
};
const I={
 back:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>`,
 close:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
 go:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>`,
 one:`<svg viewBox="0 0 60 60" fill="none"><rect x="18" y="6" width="24" height="46" rx="6" fill="#ffc861"/><rect x="22" y="12" width="16" height="30" rx="2" fill="#14101d"/><path d="M8 44c4 4 8 6 12 6M52 44c-4 4-8 6-12 6" stroke="#ffc861" stroke-width="3" stroke-linecap="round"/></svg>`,
 many:`<svg viewBox="0 0 60 60" fill="none"><rect x="3" y="16" width="17" height="32" rx="4" fill="#3ddc97"/><rect x="40" y="16" width="17" height="32" rx="4" fill="#ff4d5e"/><rect x="21" y="8" width="18" height="36" rx="4" fill="#ece9f5"/><rect x="24" y="13" width="12" height="22" rx="1.5" fill="#14101d"/><rect x="6" y="21" width="11" height="20" rx="1.5" fill="#14101d"/><rect x="43" y="21" width="11" height="20" rx="1.5" fill="#14101d"/></svg>`
};
const PAL=["#ff8a5b","#ffc861","#3ddc97","#5ec8f2","#a78bfa","#f472b6","#7dd3fc","#bef264","#fb7185","#fdba74"];
const hue=s=>{let h=0;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))>>>0;return PAL[h%PAL.length]};
const av=(name,extra,dot)=>`<span class="av ${extra||""}" style="background:${hue(name)}">${esc((String(name).trim()[0]||"?").toUpperCase())}${dot===true?'<i class="on"></i>':dot===false?'<i class="off"></i>':""}</span>`;
const tag=r=>`<span class="tag bg-${r}">${ROLE[r]}</span>`;
const top=(left,title,right)=>`<div class="top">${left||'<span style="width:44px"></span>'}<span class="ttl">${title||""}</span>${right||'<span style="width:44px"></span>'}</div>`;
const iconBtn=(a,ic,label)=>`<button class="icon-btn" data-a="${a}" aria-label="${label}">${I[ic]}</button>`;
const field=(id,ph,extra)=>`<input type="text" id="${id}" placeholder="${ph}" value="${esc(ui.d[id]||"")}" ${extra||""}>`;
const errBox=t=>t?`<div class="err">${esc(t)}</div>`:"";

/* ================= État global ================= */
let MODE="home";
const ui={d:{},err:"",confirm:"",showWord:false,myVote:null,sent:{}};
let installEvt=null;

/* ================= Écrans communs ================= */
function V_home(){
 const standalone=window.matchMedia("(display-mode: standalone)").matches||navigator.standalone;
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
 let install="";
 if(!standalone&&installEvt)install=`<div class="install"><div style="flex:1"><b>Installer l'appli</b><div class="small">Icône sur l'écran d'accueil, fonctionne hors ligne.</div></div><button class="btn" style="width:auto;margin:0;min-height:44px" data-a="install">Installer</button></div>`;
 else if(!standalone&&ios)install=`<div class="install"><div><b>Installer sur iPhone</b><div class="small">Dans Safari, touche Partager puis « Sur l'écran d'accueil ».</div></div></div>`;
 return `<div class="hero">${svgMask("mask")}<h1>UNDERCOVER</h1><p>Un mot secret, un intrus parmi vous. Démasquez-le avant qu'il ne soit trop tard.</p></div>
 <button class="mode" data-a="goLocal"><span class="art" style="background:rgba(255,200,97,.12)">${I.one}</span><span><h3>Un seul téléphone</h3><p>On se passe le téléphone. Marche sans internet.</p></span><span class="go">${I.go}</span></button>
 <button class="mode" data-a="goMulti"><span class="art" style="background:rgba(61,220,151,.1)">${I.many}</span><span><h3>Chacun son téléphone</h3><p>Un joueur crée la partie, les autres entrent le code.</p></span><span class="go">${I.go}</span></button>
 ${install}
 <p class="center" style="margin-top:14px"><button class="link" data-a="goRules">Règles du jeu</button></p>`;
}
function V_rules(){
 return `${top(iconBtn("home","back","Retour"),"Règles")}
 <div class="rules"><div class="card"><h3>Les rôles</h3><ul>
 <li><b class="c-civ">Civils</b> : ils ont tous le même mot secret.</li>
 <li><b class="c-uc">Undercover</b> : un mot proche mais différent. Ils ne savent pas qu'ils sont Undercover.</li>
 <li><b class="c-white">Mr. White</b> : aucun mot. Il le sait et doit bluffer. Il ne parle jamais en premier.</li></ul></div>
 <div class="card"><h3>Un tour</h3><ul>
 <li>Chacun donne un mot ou une courte expression liée à son mot, sans le dire.</li>
 <li>On discute, puis on vote pour éliminer le plus suspect.</li>
 <li>En cas d'égalité, on revote entre les ex aequo. Nouvelle égalité : personne ne sort.</li>
 <li>Le rôle de l'éliminé est révélé. Mr. White éliminé peut deviner le mot des Civils : s'il trouve, il gagne seul.</li></ul></div>
 <div class="card"><h3>Victoire et points</h3><ul>
 <li>Civils : tous les infiltrés sont éliminés. +2 pts par Civil.</li>
 <li>Infiltrés : il ne reste qu'un Civil, ou en variante, les infiltrés sont aussi nombreux que les Civils. +10 pts par Undercover, +6 pts pour Mr. White encore en lice.</li>
 <li>Mr. White : trouve le mot après son élimination. +6 pts.</li></ul></div></div>
 <button class="btn" data-a="home">Compris</button>`;
}
function setupCard(set,n,isEditable){
 const civ=Math.max(0,n-set.uc-(set.white?1:0)),dis=isEditable?"":"disabled";
 return `<div class="card">
  <div class="set"><div><b>Undercover</b><span class="small">Mot proche, sans le savoir</span></div><div class="step"><button data-a="uc" data-v="-" ${dis}>-</button><span>${set.uc}</span><button data-a="uc" data-v="+" ${dis}>+</button></div></div>
  <div class="set"><div><b>Mr. White</b><span class="small">${n<5?"Disponible dès 5 joueurs":"Aucun mot, doit deviner"}</span></div><button class="switch ${set.white?"on":""}" data-a="white" ${n<5||!isEditable?"disabled":""} aria-label="Mr. White"></button></div>
  <div class="compo"><span class="bg-civ">${civ} Civil${civ>1?"s":""}</span><span class="bg-uc">${set.uc} Undercover</span>${set.white?'<span class="bg-white">1 Mr. White</span>':""}</div>
 </div>
 ${themesCard(set,dis)}
 <div class="card"><h3>Victoire des infiltrés</h3><div class="seg"><button data-a="variant" data-v="classic" class="${set.variant==="classic"?"on":""}" ${dis}>1 seul Civil restant</button><button data-a="variant" data-v="majority" class="${set.variant==="majority"?"on":""}" ${dis}>Majorité au vote</button></div></div>`;
}
function themesCard(set,dis){fixSubs(set);
 const nPairs=set.subs.reduce((t,id)=>t+subPairs(id).length,0);
 return `<div class="card"><div class="row between"><h3 style="margin:0">Thèmes des mots</h3>${dis?"":`<button class="link" data-a="allsubs" style="padding:4px">${set.subs.length===SUBS.length?"Aucun":"Tout"}</button>`}</div>
 <p class="small" style="margin:4px 0 6px">${set.subs.length} sous-thème${set.subs.length>1?"s":""} sur ${SUBS.length}, ${nPairs} paires de mots</p>
 ${TH.map(t=>{const subs=themeSubs(t),on=subs.filter(id=>set.subs.includes(id)).length;
  return `<div class="theme"><button class="th ${on===subs.length?"on":on?"part":""}" data-a="theme" data-v="${esc(t)}" ${dis}><span>${esc(t)}</span><span class="cnt">${on}/${subs.length}</span></button>
  <div class="chips">${subs.map(id=>`<button class="chip ${set.subs.includes(id)?"on":""}" data-a="sub" data-v="${esc(id)}" ${dis}>${esc(id.split("|")[1])}</button>`).join("")}</div></div>`}).join("")}</div>`;
}
function clampSet(set,n){fixSubs(set);n=Math.max(4,n);if(n<5)set.white=false;const m=Math.max(1,Math.floor((n-1)/2)-(set.white?1:0));set.uc=Math.max(1,Math.min(set.uc,m));}
function pickPair(set,used){
 fixSubs(set);let pool=[];set.subs.forEach(id=>subPairs(id).forEach(p=>pool.push(p)));
 let fresh=pool.filter(p=>!used.includes(p.join("|")));if(!fresh.length){used.length=0;fresh=pool}
 const p=fresh[Math.floor(Math.random()*fresh.length)];used.push(p.join("|"));
 return Math.random()<.5?[p[0],p[1]]:[p[1],p[0]];
}
function makeRoles(n,set){const civN=n-set.uc-(set.white?1:0);return shuffle([...Array(civN).fill("civ"),...Array(set.uc).fill("uc"),...(set.white?["white"]:[])])}
function speakOrder(ids,roleOf){const o=shuffle(ids);if(roleOf(o[0])==="white"&&o.length>1){const j=1+Math.floor(Math.random()*(o.length-1));[o[0],o[j]]=[o[j],o[0]]}return o}
function winner(rolesAlive,variant){const civ=rolesAlive.filter(r=>r==="civ").length,imp=rolesAlive.length-civ;if(imp===0)return"civ";if(variant==="classic"?civ<=1:imp>=civ)return"imp";return null}
function points(w,role,alive){if(w==="civ"&&role==="civ")return 2;if(w==="imp"&&role==="uc")return 10;if(w==="imp"&&role==="white"&&alive)return 6;if(w==="white"&&role==="white")return 6;return 0}
function secretCard(name,word,isWhite,hidden,tapAction){
 const body=isWhite
  ?`<div class="lab">${esc(name)}, tu es</div>${ICON.white}<div class="word c-white">Mr. White</div><p class="small" style="margin:0">Tu n'as pas de mot. Écoute les autres et fonds-toi dans la masse.</p>`
  :`<div class="lab">${esc(name)}, ton mot secret</div><div class="word">${esc(word)}</div><p class="small" style="margin:0">Tu ne sais pas si tu es Civil ou Undercover.</p>`;
 if(hidden)return `<button class="secret hidden" style="width:100%;color:inherit" data-a="${tapAction}"><div class="lab">Ton mot est caché</div><div class="word" style="filter:none;opacity:1;font-size:22px">Touche pour l'afficher</div><p class="small" style="margin:0">Vérifie que personne ne regarde ton écran.</p></button>`;
 return `<div class="secret reveal-in" ${tapAction?`data-a="${tapAction}" role="button"`:""}>${body}${tapAction?'<p class="small" style="margin:10px 0 0">Touche pour cacher</p>':""}</div>`;
}
function bannerRole(name,role,suffix){return `<div class="banner b-${role} reveal-in">${ICON[role]}<div class="small">${esc(name)}${suffix||""} est éliminé(e). C'était</div><div class="big c-${role}" style="margin-top:6px">${ROLE[role]}</div></div>`}
function tallyCard(rows,nameOf){
 if(!rows||!rows.length)return"";const max=rows[0][1];
 return `<div class="card"><h3>Résultat du vote</h3><ul class="plist bars">${rows.map(([id,n])=>`<li><div class="row between"><span class="row" style="gap:10px">${av(nameOf(id))}<b>${esc(nameOf(id))}</b></span><b>${n} voix</b></div><div class="bar" style="width:${max?n/max*100:0}%;opacity:${n===max?1:.3}"></div></li>`).join("")}</ul></div>`;
}
function endBlock(win,words,players,scores,guess){
 const role=win==="civ"?"civ":win==="white"?"white":"uc";
 const title=win==="civ"?"Les Civils gagnent !":win==="white"?"Mr. White a trouvé le mot !":"Les infiltrés gagnent !";
 return `<div class="banner b-${role} reveal-in">${ICON[role]}<div class="big">${title}</div>${win==="white"?`<div class="small" style="margin-top:6px">Il a proposé « ${esc(guess)} »</div>`:""}</div>
 <div class="words"><div class="bg-civ"><span class="small">Mot des Civils</span><b>${esc(words[0])}</b></div><div class="bg-uc"><span class="small">Mot des Undercover</span><b>${esc(words[1])}</b></div></div>
 <div class="card"><h3>Rôles</h3><ul class="plist">${players.map(p=>`<li class="${p.alive?"":"dead"}">${av(p.n)}<span class="nm">${esc(p.n)}${p.me?" (toi)":""}</span>${tag(p.role)}<span class="pts">+${p.pts}</span></li>`).join("")}</ul></div>
 ${scoresCard(scores)}`;
}
function scoresCard(rows){if(!rows||!rows.some(r=>r[1]>0))return"";return `<div class="card"><h3>Classement</h3><ul class="plist">${rows.map((r,i)=>`<li>${av(r[0])}<span class="nm">${esc(r[0])}</span><span class="pts">${esc(r[1])} pts</span></li>`).join("")}</ul></div>`}

/* ================= MODE UN TÉLÉPHONE ================= */
let L=(()=>{try{const v=JSON.parse(ls.get("uc_local"));if(v&&v.names)return v}catch(e){}return null})()||{names:NAME_POOL.slice(0,6),n:6,set:{uc:1,white:false,variant:"classic",subs:SUBS.slice()},vote:"open",scores:{},used:[]};
let LG=null;
const lsave=()=>ls.set("uc_local",JSON.stringify(L));
function lClamp(){L.n=Math.max(4,Math.min(10,L.n));while(L.names.length<L.n){const f=NAME_POOL.find(x=>!L.names.includes(x));L.names.push(f||"Joueur "+(L.names.length+1))}clampSet(L.set,L.n)}
const lname=i=>LG.names[i];
const lalive=()=>LG.roles.map((r,i)=>i).filter(i=>LG.alive[i]);
function lStart(){
 lClamp();const names=[];
 L.names.slice(0,L.n).forEach((nm,i)=>{let b=clean(nm)||"Joueur "+(i+1),x=b,k=2;while(names.includes(x))x=b+" "+(k++);names.push(x)});
 const [civ,uc]=pickPair(L.set,L.used);
 LG={names,civ,uc,roles:makeRoles(L.n,L.set),alive:Array(L.n).fill(true),round:0,tours:[],ph:"pass",di:0};
 lsave();
}
function lRound(){LG.round++;LG.order=speakOrder(lalive(),i=>LG.roles[i]);LG.si=0;LG.tours.push({r:LG.round,it:[]});if(LG.tours.length>4)LG.tours.shift();LG.ph="talk";ui.d.lclue=""}
function lVote(c,tie){LG.cands=c;LG.tie=tie;LG.sel=null;if(L.vote==="open")LG.ph="vopen";else{LG.voters=lalive();LG.vi=0;LG.tally={};LG.ph="vpass"}}
function lElim(i){LG.alive[i]=false;LG.elim=i;LG.guessed=false;LG.guessOK=false;LG.ph="reveal"}
function lEnd(w){LG.win=w;LG.pts={};LG.roles.forEach((r,i)=>{const p=points(w,r,LG.alive[i]);LG.pts[i]=p;L.scores[lname(i)]=(L.scores[lname(i)]||0)+p});LG.ph="end";lsave()}
function lCont(){const w=winner(lalive().map(i=>LG.roles[i]),L.set.variant);if(w)lEnd(w);else lRound()}

function V_local(){
 if(!LG){
  lClamp();
  return `${top(iconBtn("home","back","Retour"),"Un seul téléphone")}
  <h2>Préparer la partie</h2><p class="mute">Choisissez les joueurs et les options, puis passez-vous le téléphone.</p>
  <div class="card"><div class="set"><div><b>Joueurs</b><span class="small">De 4 à 10</span></div><div class="step"><button data-a="ln" data-v="-" ${L.n<=4?"disabled":""}>-</button><span>${L.n}</span><button data-a="ln" data-v="+" ${L.n>=10?"disabled":""}>+</button></div></div>
  <div class="names">${L.names.slice(0,L.n).map((nm,i)=>`<div class="row" style="margin-top:8px">${av(nm||"?")}<input type="text" data-name="${i}" value="${esc(nm)}" maxlength="16" placeholder="Joueur ${i+1}" style="margin:0"></div>`).join("")}</div>
  <button class="link" data-a="lrnd">Générer d'autres prénoms</button></div>
  ${setupCard(L.set,L.n,true)}
  <div class="card"><h3>Mode de vote</h3><div class="seg"><button data-a="lvmode" data-v="open" class="${L.vote==="open"?"on":""}">À main levée</button><button data-a="lvmode" data-v="secret" class="${L.vote==="secret"?"on":""}">Secret</button></div></div>
  ${scoresCard(Object.entries(L.scores).filter(([n])=>L.names.slice(0,L.n).includes(n)).sort((a,b)=>b[1]-a[1]))}
  ${Object.keys(L.scores).length?'<p class="center"><button class="link" data-a="lreset">Remettre les scores à zéro</button></p>':""}
  <div class="dock"><button class="btn red" data-a="lstart">Lancer la manche</button></div>`;
 }
 const quit=`<button class="icon-btn" data-a="lquit" aria-label="Abandonner">${ui.confirm==="lquit"?'<span style="font-size:11px;font-weight:700">Sûr ?</span>':I.close}</button>`;
 const g=LG,ph=g.ph;
 if(ph==="pass")return `${top(quit,`Distribution ${g.di+1} / ${g.names.length}`)}<div class="pass">${av(lname(g.di),"lg")}<p class="small" style="margin:16px 0 0">Passe le téléphone à</p><div class="who">${esc(lname(g.di))}</div><p class="small">Les autres ne regardent pas l'écran.</p></div><div class="dock"><button class="btn" data-a="lshow">Je suis ${esc(lname(g.di))}, voir mon mot</button></div>`;
 if(ph==="show")return `${top(quit,`Distribution ${g.di+1} / ${g.names.length}`)}${secretCard(lname(g.di),g.roles[g.di]==="civ"?g.civ:g.uc,g.roles[g.di]==="white")}<div class="dock"><button class="btn" data-a="lhide">C'est mémorisé, cacher</button></div>`;
 const title=`Tour ${g.round}`;
 if(ph==="peekc")return `${top(iconBtn("lpeekx","back","Retour"),"Revoir son mot")}<h2>Qui a oublié son mot ?</h2><div class="pick" style="margin-top:14px">${lalive().map(i=>`<button data-a="lpeekp" data-v="${i}">${av(lname(i))}<span class="nm">${esc(lname(i))}</span></button>`).join("")}</div>`;
 if(ph==="peekp")return `${top(iconBtn("lpeekx","back","Retour"),"Revoir son mot")}<div class="pass">${av(lname(g.pk),"lg")}<p class="small" style="margin:16px 0 0">Passe le téléphone à</p><div class="who">${esc(lname(g.pk))}</div></div><div class="dock"><button class="btn" data-a="lpeeks">Je suis ${esc(lname(g.pk))}, voir mon mot</button></div>`;
 if(ph==="peeks")return `${top("","Revoir son mot")}${secretCard(lname(g.pk),g.roles[g.pk]==="civ"?g.civ:g.uc,g.roles[g.pk]==="white")}<div class="dock"><button class="btn" data-a="lpeekx">Cacher et reprendre</button></div>`;
 const pill=`<span class="pill"><b>${lalive().length}</b> en lice</span>`;
 if(ph==="talk"){
  const t=g.tours[g.tours.length-1],cur=g.order[g.si];
  return `${top(quit,title,pill)}<div class="card speaker">${av(lname(cur),"lg")}<div class="who">${esc(lname(cur))}</div><div class="now">donne un mot ou une courte expression, à voix haute</div>
   <div style="margin-top:14px">${field("lclue","Noter l'indice (facultatif)",'maxlength="30"')}</div><button class="btn" data-a="lclue">Indice donné</button></div>
  <div class="card"><h3>Ordre de parole</h3><ul class="plist">${g.order.map((i,k)=>{const it=t.it.find(x=>x[0]===i);return `<li class="${k===g.si?"cur":""}">${av(lname(i))}<span class="nm">${k+1}. ${esc(lname(i))}</span><span class="clue">${it?esc(it[1]):""}</span></li>`}).join("")}</ul>${lHistory(true)}</div>
  <p class="center"><button class="link" data-a="lpeek">Quelqu'un a oublié son mot ?</button></p>`;
 }
 if(ph==="discuss")return `${top(quit,title,pill)}<h2>À vous de débattre</h2><p class="mute">Qui semble avoir un mot différent ? Discutez, puis passez au vote.</p><div class="card">${lHistory(false,true)}</div><p class="center"><button class="link" data-a="lpeek">Quelqu'un a oublié son mot ?</button></p><div class="dock"><button class="btn red" data-a="ltovote">Passer au vote</button></div>`;
 if(ph==="vopen")return `${top(quit,title,pill)}<h2>${g.tie?"Revote entre ex aequo":"Vote à main levée"}</h2><p class="mute">Comptez les mains, puis touchez le joueur qui a le plus de voix.</p>
  <div class="pick">${g.cands.map(i=>`<button class="${g.sel===i?"sel":""}" data-a="lsel" data-v="${i}">${av(lname(i))}<span class="nm">${esc(lname(i))}</span></button>`).join("")}</div>
  <div class="dock"><button class="btn red" data-a="lelim" ${g.sel==null?"disabled":""}>${g.sel==null?"Choisis un joueur":"Éliminer "+esc(lname(g.sel))}</button>${g.tie?"":'<button class="btn ghost" data-a="lskip">Égalité : personne ne sort</button>'}</div>`;
 if(ph==="vpass"){const v=g.voters[g.vi];return `${top(quit,`Vote secret ${g.vi+1} / ${g.voters.length}`)}<div class="pass">${av(lname(v),"lg")}<p class="small" style="margin:16px 0 0">Passe le téléphone à</p><div class="who">${esc(lname(v))}</div><p class="small">Personne d'autre ne regarde.</p></div><div class="dock"><button class="btn" data-a="lvpass">Je suis ${esc(lname(v))}, voter</button></div>`}
 if(ph==="vpick"){const v=g.voters[g.vi];return `${top(quit,`Vote secret ${g.vi+1} / ${g.voters.length}`)}<h2>${esc(lname(v))}, qui élimines-tu ?</h2><div class="pick" style="margin-top:14px">${g.cands.filter(i=>i!==v).map(i=>`<button class="${g.sel===i?"sel":""}" data-a="lsel" data-v="${i}">${av(lname(i))}<span class="nm">${esc(lname(i))}</span></button>`).join("")}</div><div class="dock"><button class="btn red" data-a="lcast" ${g.sel==null?"disabled":""}>Valider mon vote</button></div>`}
 if(ph==="vres"){
  const rows=g.cands.map(i=>[i,g.tally[i]||0]).sort((a,b)=>b[1]-a[1]),max=rows[0][1],topI=rows.filter(r=>r[1]===max).map(r=>r[0]);
  let act;
  if(topI.length===1){g.top=topI[0];act=`<button class="btn red" data-a="lelimtop">Révéler le rôle de ${esc(lname(topI[0]))}</button>`}
  else if(!g.tie){g.tied=topI;act=`<div class="status">Égalité entre ${topI.map(i=>esc(lname(i))).join(", ")}.</div><button class="btn" data-a="lrevote">Revoter entre eux</button>`}
  else act=`<div class="status">Encore une égalité : personne n'est éliminé.</div><button class="btn" data-a="lskip">Tour suivant</button>`;
  return `${top(quit,title,pill)}${tallyCard(rows,lname)}<div class="dock">${act}</div>`;
 }
 if(ph==="reveal"){
  const i=g.elim,r=g.roles[i];let extra;
  if(r==="white"&&!g.guessed)extra=`<div class="card"><h3>Dernière chance, Mr. White</h3><p class="small">Quel est le mot des Civils ? Accents et majuscules ignorés.</p>${field("lguess","Ta proposition",'maxlength="30"')}<button class="btn" data-a="lguess">Valider</button></div>`;
  else extra=(r==="white"?`<div class="status">« ${esc(g.guessTxt)} » : raté !</div>`:"")+`<div class="dock"><button class="btn" data-a="lcont">Continuer</button></div>`;
  return `${top(quit,title,pill)}${bannerRole(lname(i),r)}${extra}`;
 }
 if(ph==="end"){
  const players=g.names.map((n,i)=>({n,role:g.roles[i],alive:g.alive[i],pts:g.pts[i]}));
  const scores=g.names.map(n=>[n,L.scores[n]||0]).sort((a,b)=>b[1]-a[1]);
  return `${top(iconBtn("lsetup","back","Réglages"),"Fin de manche")}${endBlock(g.win,[g.civ,g.uc],players,scores,g.guessTxt)}<div class="dock"><button class="btn red" data-a="lagain">Nouvelle manche</button><button class="btn ghost" data-a="lsetup">Modifier joueurs et options</button></div>`;
 }
 return "";
}
function lHistory(skipLast,full){const t=skipLast?LG.tours.slice(0,-1):LG.tours;if(!t.length)return full?'<p class="small">Aucun indice noté.</p>':"";return t.map(tt=>`<p class="small" style="margin:10px 0 0"><b style="color:var(--ink)">Tour ${tt.r}</b> : ${tt.it.map(([i,x])=>esc(lname(i))+(x?" « "+esc(x)+" »":"")).join(", ")}</p>`).join("")}

/* ================= MODE MULTI ================= */
const NET={peer:null,conns:{},conn:null,code:"",isHost:false,status:"",lastSent:{}};
let H=null,INP={},ST=null,NAME=ls.get("uc_name")||"",retryT=null;
try{const h=JSON.parse(ls.get("uc_host"));if(h&&h.code&&Date.now()-(h.ts||0)<6*3600e3)H=h}catch(e){}

function online(){const s=new Set([CID]);for(const c in NET.conns)if(NET.conns[c].open)s.add(c);return s}
function newHost(code){return{code,ph:"lobby",set:{uc:1,white:false,variant:"classic",subs:SUBS.slice()},seen:[CID],nm:{},sc:{},used:[],msg:"",pl:[]}}
const hAlive=()=>H.pl.filter(p=>p.a).map(p=>p.c);
const HP=c=>H.pl.find(p=>p.c===c);
const ck=()=>H.gid+"-"+H.round+"-"+H.si, vk=()=>H.gid+"-"+H.round+"-v"+H.vn, gk=()=>H.gid+"-g"+H.round;
function lobbyList(){const on=online();return H.seen.filter(c=>on.has(c)&&INP[c]&&INP[c].nm)}

function startHost(code,resumed){
 NET.isHost=true;NET.code=code;NET.conns={};NET.lastSent={};
 if(!H||H.code!==code)H=newHost(code);
 if(!H.seen.includes(CID))H.seen.unshift(CID);
 INP={};INP[CID]={nm:NAME};
 NET.status="Ouverture de la partie…";render();
 let p;try{p=new Peer(PREFIX+code.toLowerCase(),PCFG)}catch(e){NET.status="";ui.err="Impossible de créer la partie.";NET.peer=null;render();return}
 NET.peer=p;
 p.on("open",()=>{NET.status="";hostProcess(true)});
 p.on("connection",conn=>{
  conn.on("data",m=>hostMsg(conn,m));
  conn.on("close",()=>{if(conn.cid&&NET.conns[conn.cid]===conn){delete NET.conns[conn.cid];delete NET.lastSent[conn.cid];hostProcess(true)}});
  conn.on("error",()=>{});
 });
 p.on("disconnected",()=>{if(!p.destroyed)setTimeout(()=>{try{p.reconnect()}catch(e){}},1000)});
 p.on("error",e=>{
  if(e.type==="unavailable-id"){
   if(!resumed&&H.ph==="lobby"&&H.pl.length===0){p.destroy();H=null;startHost(genCode());return}
   NET.status="Le code est encore réservé, nouvelle tentative…";p.destroy();setTimeout(()=>{if(MODE==="multi"&&NET.isHost&&NET.peer===p)startHost(code,true)},4000);
  }else if(["network","server-error","socket-error","socket-closed"].includes(e.type))NET.status="Pas de connexion au serveur de jeu. Vérifie internet, nouvelle tentative en cours…";
  render();
 });
}
function hostMsg(conn,m){
 if(!m||typeof m!=="object")return;
 if(m.t==="hello"){
  const cid=String(m.cid||"");if(!/^c[a-z0-9]{4,20}$/.test(cid)||cid===CID)return;
  conn.cid=cid;const old=NET.conns[cid];if(old&&old!==conn){try{old.close()}catch(e){}}
  NET.conns[cid]=conn;delete NET.lastSent[cid];
  INP[cid]=Object.assign(INP[cid]||{},{nm:clean(m.nm)||"Joueur"});
  hostProcess(true);return;
 }
 if(m.t==="act"&&conn.cid&&["clue","vote","guess"].includes(m.f)&&m.v&&typeof m.v==="object"){
  INP[conn.cid]=INP[conn.cid]||{};
  INP[conn.cid][m.f]={k:String(m.v.k||"").slice(0,40),t:clean(m.v.t,30),to:String(m.v.to||"").slice(0,24)};
  hostProcess();
 }
}
function hStart(){
 const list=lobbyList().slice(0,10);
 if(list.length<4){H.msg="Il faut au moins 4 joueurs connectés.";return}
 clampSet(H.set,list.length);
 const names=[];
 const pl=list.map(c=>{let b=clean(INP[c].nm)||"Joueur",x=b,k=2;while(names.includes(x))x=b+" "+(k++);names.push(x);H.nm[c]=x;return{c,n:x,a:true}});
 const [civ,uc]=pickPair(H.set,H.used);const roles=makeRoles(pl.length,H.set);
 pl.forEach((p,i)=>p.role=roles[i]);
 Object.assign(H,{pl,civ,uc,gid:rid(),round:0,tours:[],vn:0,msg:"",win:null});
 hRound();
}
function hRound(){H.round++;H.order=speakOrder(hAlive(),c=>HP(c).role);H.si=0;H.tours.push({r:H.round,it:[]});if(H.tours.length>3)H.tours.shift();H.ph="talk";H.msg=""}
function hClue(c,t){H.tours[H.tours.length-1].it.push([c,t]);H.si++;if(H.si>=H.order.length)hVote(hAlive(),0)}
function hVote(c,tie){H.ph="vote";H.cands=c;H.tie=tie;H.vn++;H.votes={}}
function hTally(){
 const vs=Object.values(H.votes);if(!vs.length)return;
 const cnt={};H.cands.forEach(c=>cnt[c]=0);vs.forEach(v=>cnt[v]=(cnt[v]||0)+1);
 const rows=H.cands.map(c=>[c,cnt[c]]).sort((a,b)=>b[1]-a[1]);H.tally=rows;
 const max=rows[0][1],topC=rows.filter(r=>r[1]===max).map(r=>r[0]);
 if(topC.length===1){hElim(topC[0]);return}
 const names=topC.map(c=>HP(c).n).join(", ");
 if(!H.tie){hVote(topC,1);H.msg="Égalité entre "+names+" : nouveau vote entre eux."}
 else{hRound();H.msg="Nouvelle égalité : personne n'est éliminé, on repart pour un tour."}
}
function hElim(c){HP(c).a=false;H.elim=c;H.guessed=false;H.guessOK=false;H.guessTxt="";H.ph="reveal";H.msg=""}
function hEnd(w){H.win=w;H.pts={};H.pl.forEach(p=>{const x=points(w,p.role,p.a);H.pts[p.c]=x;H.sc[p.c]=(H.sc[p.c]||0)+x});H.ph="end"}
function hostProcess(force){
 if(!NET.isHost||!H)return;
 for(const c in INP)if(INP[c].nm&&!H.seen.includes(c))H.seen.push(c);
 if(H.ph==="talk"){const cur=H.order[H.si],p=INP[cur];if(p&&p.clue&&p.clue.k===ck())hClue(cur,clean(p.clue.t,30)||"(à l'oral)")}
 if(H.ph==="vote"){const k=vk();hAlive().forEach(c=>{const p=INP[c];if(p&&p.vote&&p.vote.k===k&&H.cands.includes(p.vote.to)&&p.vote.to!==c)H.votes[c]=p.vote.to});if(hAlive().every(c=>H.votes[c]))hTally()}
 if(H.ph==="reveal"&&HP(H.elim).role==="white"&&!H.guessed){const p=INP[H.elim];if(p&&p.guess&&p.guess.k===gk()){H.guessed=true;H.guessTxt=clean(p.guess.t,30);H.guessOK=norm(H.guessTxt)===norm(H.civ);if(H.guessOK)hEnd("white")}}
 publish(force);
}
function pubFor(cid){
 const h=H,on=online(),s={ph:h.ph,code:h.code,msg:h.msg||"",set:h.set,host:CID,on:[...on]};
 s.sc=Object.keys(h.sc).map(c=>[h.nm[c]||"?",h.sc[c]]).sort((a,b)=>b[1]-a[1]);
 if(h.ph==="lobby"){s.lob=lobbyList().map(c=>[c,clean(INP[c].nm)])}
 else{
  s.pl=h.pl.map(p=>[p.c,p.n,p.a?1:0,(!p.a||h.ph==="end")?p.role:""]);s.round=h.round;
  const me=HP(cid);if(me&&h.ph!=="end"){s.white=me.role==="white";s.word=me.role==="white"?"":(me.role==="civ"?h.civ:h.uc)}
  s.order=h.order;s.si=h.si;s.ck=ck();s.tours=h.tours;
  if(h.ph==="vote"){s.cands=h.cands;s.voted=Object.keys(h.votes);s.vk=vk();s.tie=h.tie}
  if(h.ph==="reveal"){s.elim=h.elim;s.guessed=h.guessed;s.gt=h.guessTxt;s.gk=gk();s.tally=h.tally}
  if(h.ph==="end"){s.win=h.win;s.words=[h.civ,h.uc];s.pts=h.pts;s.gt=h.guessTxt}
 }
 return s;
}
function publish(force){
 if(!H)return;H.ts=Date.now();ls.set("uc_host",JSON.stringify(H));
 for(const c in NET.conns){const conn=NET.conns[c];if(!conn.open)continue;const s=pubFor(c),j=JSON.stringify(s);if(force||j!==NET.lastSent[c]){NET.lastSent[c]=j;try{conn.send({t:"st",st:s})}catch(e){}}}
 render();
}
function startClient(code){
 NET.isHost=false;NET.code=code;ST=null;NET.status="Connexion à la partie "+code+"…";render();
 let p;try{p=new Peer(PCFG)}catch(e){ui.err="Impossible de se connecter.";NET.peer=null;render();return}
 NET.peer=p;
 p.on("open",()=>connectHost());
 p.on("error",e=>{
  if(e.type==="peer-unavailable"){if(ST){NET.status="L'hôte ne répond plus, nouvelle tentative…";retry()}else{NET.status="";ui.err="Aucune partie trouvée avec le code "+code+". Vérifie le code et que l'hôte a l'appli ouverte.";leaveMulti(true)}}
  else if(["network","server-error","socket-error","socket-closed"].includes(e.type)){NET.status="Pas de connexion au serveur de jeu, nouvelle tentative…";retry()}
  render();
 });
 p.on("disconnected",()=>{if(!p.destroyed)setTimeout(()=>{try{p.reconnect()}catch(e){}},1000)});
}
function connectHost(){
 if(!NET.peer||NET.peer.destroyed)return;
 const c=NET.peer.connect(PREFIX+NET.code.toLowerCase(),{reliable:true});NET.conn=c;
 c.on("open",()=>{NET.status="";c.send({t:"hello",cid:CID,nm:NAME});render()});
 c.on("data",m=>{if(m&&m.t==="st"&&m.st&&typeof m.st==="object"){ST=m.st;NET.status="";render()}});
 c.on("close",()=>{if(NET.conn===c&&MODE==="multi"&&!NET.isHost){NET.status="Connexion perdue, reconnexion…";render();retry()}});
}
function retry(){clearTimeout(retryT);retryT=setTimeout(()=>{if(MODE!=="multi"||NET.isHost||!NET.peer||NET.peer.destroyed)return;if(NET.conn&&NET.conn.open)return;if(NET.peer.disconnected){try{NET.peer.reconnect()}catch(e){}}connectHost();retry()},3000)}
function leaveMulti(keepErr){clearTimeout(retryT);try{NET.peer&&NET.peer.destroy()}catch(e){}NET.peer=null;NET.conn=null;NET.conns={};NET.isHost=false;ST=null;NET.status="";if(!keepErr)ui.err="";render()}
function send(f,v){
 if(NET.isHost){INP[CID][f]=v;hostProcess();return}
 if(NET.conn&&NET.conn.open){try{NET.conn.send({t:"act",f,v})}catch(e){}}
 else{NET.status="Pas connecté pour le moment, réessaie dans un instant.";retry();render()}
}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState!=="visible"||MODE!=="multi"||!NET.peer)return;if(NET.peer.disconnected){try{NET.peer.reconnect()}catch(e){}}if(!NET.isHost&&!(NET.conn&&NET.conn.open))retry()});

const curState=()=>NET.isHost&&H?pubFor(CID):ST;
const nameOf=(st,c)=>{const p=(st.pl||[]).find(x=>x[0]===c);return p?p[1]:"?"};
function mHistory(st,skipLast){const t=skipLast?st.tours.slice(0,-1):st.tours;return t.map(tt=>`<p class="small" style="margin:10px 0 0"><b style="color:var(--ink)">Tour ${tt.r}</b> : ${tt.it.map(([c,x])=>esc(nameOf(st,c))+" « "+esc(x)+" »").join(", ")}</p>`).join("")}
function mWord(st){if(st.word===undefined)return"";return secretCard(nameOf(st,CID),st.word,st.white,!ui.showWord,"mword")}

function V_multi(){
 const quit=`<button class="icon-btn" data-a="mquit" aria-label="Quitter">${ui.confirm==="mquit"?'<span style="font-size:11px;font-weight:700">Sûr ?</span>':I.close}</button>`;
 if(!NET.peer){
  if(ui.d.mname===undefined)ui.d.mname=NAME;if(ui.d.mcode===undefined)ui.d.mcode="";
  return `${top(iconBtn("home","back","Retour"),"Chacun son téléphone")}
  <h2>Jouer en réseau</h2><p class="mute">Il faut une connexion internet sur chaque téléphone. Aucun compte n'est nécessaire.</p>
  <div class="card"><label class="fl" for="mname">Ton prénom</label>${field("mname","Ex. Clément",'maxlength="16" autocomplete="given-name"')}</div>
  <div class="card"><h3>Créer une partie</h3><p class="small">Tu seras l'hôte : tu règles les options et lances les manches. Garde l'appli ouverte pendant la partie.</p><button class="btn red" data-a="mcreate">Créer une partie</button>
  ${H&&H.code?`<button class="btn ghost" data-a="mresume">Reprendre ma partie ${esc(H.code)}</button>`:""}</div>
  <div class="card"><h3>Rejoindre une partie</h3>${field("mcode","CODE",'maxlength="4" class="code-in" autocapitalize="characters" autocomplete="off"')}<button class="btn" data-a="mjoin">Rejoindre</button></div>
  ${errBox(ui.err)}`;
 }
 const st=curState();
 const status=NET.status?`<div class="status">${esc(NET.status)}</div>`:"";
 if(!st)return `${top(quit,"Partie "+esc(NET.code))}${status}<div class="card center"><div class="spin"></div><p class="mute" style="margin:0">Connexion en cours…</p></div>${errBox(ui.err)}`;
 const on=new Set(st.on||[]),msg=st.msg?`<div class="status">${esc(st.msg)}</div>`:"";
 const right=st.ph!=="lobby"&&st.pl?`<span class="pill"><b>${st.pl.filter(p=>p[2]).length}</b> en lice</span>`:"";
 const head=top(quit,`Partie <b style="color:var(--gold)">${esc(st.code)}</b>${st.round&&st.ph!=="lobby"&&st.ph!=="end"?" · Tour "+st.round:""}`,right)+status;
 if(st.ph==="lobby"){
  const list=st.lob||[],n=list.length;
  return `${head}<div class="card codebox"><div class="small">Code de la partie</div><div class="codebig">${esc(st.code)}</div><div class="small">Les autres joueurs l'entrent dans « Rejoindre une partie ».</div></div>
  <div class="card"><h3>Joueurs (${n} / 10)</h3><ul class="plist">${list.map(([c,nm])=>`<li>${av(nm,"",on.has(c))}<span class="nm">${esc(nm)}${c===CID?" (toi)":""}</span>${c===st.host?'<span class="tag bg-white">Hôte</span>':""}</li>`).join("")}</ul></div>
  ${NET.isHost?setupCard(st.set,n,true)+`<div class="dock"><button class="btn red" data-a="mstart" ${n<4?"disabled":""}>${n<4?`Encore ${4-n} joueur${4-n>1?"s":""} minimum`:"Lancer la manche"}</button></div>`
   :`<div class="card center"><div class="spin"></div><p class="mute" style="margin:0">En attente du lancement par l'hôte…</p><p class="small" style="margin:8px 0 0">${st.set.uc} Undercover${st.set.white?", 1 Mr. White":""} · ${(st.set.subs||[]).length} sous-thèmes</p></div>`}
  ${msg}${scoresCard(st.sc)}`;
 }
 if(!st.pl.some(p=>p[0]===CID))return `${head}<div class="card center"><div class="spin"></div><p>Une manche est en cours.</p><p class="small">Tu joueras à la prochaine. Reste sur cet écran.</p></div>`;
 const hostBtn=(a,label,dis)=>NET.isHost?`<div class="hostbox"><div class="small">Contrôle de l'hôte</div><button class="btn ghost" data-a="${a}" ${dis?"disabled":""}>${label}</button></div>`:"";
 if(st.ph==="talk"){
  const cur=st.order[st.si],t=st.tours[st.tours.length-1],me=cur===CID;
  const box=me&&!ui.sent[st.ck]
   ?`<div class="card speaker">${av(nameOf(st,CID),"lg")}<div class="who">À toi !</div><div class="now">Dis ton indice à voix haute, puis note-le pour tout le monde.</div><div style="margin-top:14px">${field("mclue","Ton indice",'maxlength="30"')}</div><button class="btn red" data-a="mclue">Valider mon indice</button></div>`
   :`<div class="card speaker">${av(nameOf(st,cur),"lg",on.has(cur))}<div class="now" style="margin-top:12px">Au tour de</div><div class="who">${esc(nameOf(st,cur))}</div>${on.has(cur)?"":'<div class="err">Ce joueur semble déconnecté.</div>'}</div>`;
  return `${head}${mWord(st)}<div style="height:14px"></div>${msg}${box}
  <div class="card"><h3>Ordre de parole</h3><ul class="plist">${st.order.map((c,k)=>{const it=t.it.find(x=>x[0]===c);return `<li class="${k===st.si?"cur":""}">${av(nameOf(st,c),"",on.has(c))}<span class="nm">${k+1}. ${esc(nameOf(st,c))}${c===CID?" (toi)":""}</span><span class="clue">${it?esc(it[1]):""}</span></li>`}).join("")}</ul>${mHistory(st,true)}</div>
  ${hostBtn("mskip","Passer "+esc(nameOf(st,cur)))}`;
 }
 if(st.ph==="vote"){
  const meAlive=(st.pl.find(p=>p[0]===CID)||[])[2]===1,my=ui.myVote&&ui.myVote.k===st.vk?ui.myVote.to:null,alive=st.pl.filter(p=>p[2]),voted=new Set(st.voted);
  const box=meAlive
   ?`<div class="card"><h2>${st.tie?"Revote entre ex aequo":"Qui élimines-tu ?"}</h2><p class="small">Débattez à voix haute, puis votez. Ton vote est secret et modifiable jusqu'au dernier votant.</p>
    <div class="pick">${st.cands.filter(c=>c!==CID).map(c=>`<button class="${my===c?"sel":""}" data-a="mvote" data-v="${esc(c)}">${av(nameOf(st,c))}<span class="nm">${esc(nameOf(st,c))}</span></button>`).join("")}</div>
    ${my?`<p class="small center" style="margin:12px 0 0">Vote envoyé pour ${esc(nameOf(st,my))}.</p>`:""}</div>`
   :`<div class="card center"><p class="mute" style="margin:0">Tu es éliminé(e). Regarde les autres voter.</p></div>`;
  return `${head}${mWord(st)}<div style="height:14px"></div>${msg}${box}
  <div class="card"><h3>Votes : ${voted.size} / ${alive.length}</h3><ul class="plist">${alive.map(p=>`<li>${av(p[1],"",on.has(p[0]))}<span class="nm">${esc(p[1])}</span><span class="small">${voted.has(p[0])?"a voté":"réfléchit…"}</span></li>`).join("")}</ul></div>
  <div class="card"><h3>Indices</h3>${mHistory(st)}</div>
  ${hostBtn("mclose","Clore le vote maintenant",!voted.size)}`;
 }
 if(st.ph==="reveal"){
  const p=st.pl.find(x=>x[0]===st.elim),r=p[3];let extra="";
  if(r==="white"){
   if(!st.guessed)extra=st.elim===CID
    ?(ui.sent[st.gk]?`<div class="card center"><div class="spin"></div><p class="mute" style="margin:0">Proposition envoyée…</p></div>`
      :`<div class="card"><h3>Dernière chance, Mr. White</h3><p class="small">Quel est le mot des Civils ? Accents et majuscules ignorés.</p>${field("mguess","Ta proposition",'maxlength="30"')}<button class="btn red" data-a="mguess">Valider</button></div>`)
    :`<div class="card center"><div class="spin"></div><p class="mute" style="margin:0">Mr. White cherche le mot des Civils…</p></div>`;
   else extra=`<div class="status">« ${esc(st.gt)} » : raté !</div>`;
  }
  const canGo=r!=="white"||st.guessed;
  return `${head}${bannerRole(p[1],r,st.elim===CID?" (toi)":"")}${tallyCard(st.tally,c=>nameOf(st,c))}${extra}
  ${canGo?(NET.isHost?'<div class="dock"><button class="btn" data-a="mcont">Continuer</button></div>':'<p class="small center">L\'hôte va passer à la suite.</p>'):""}`;
 }
 if(st.ph==="end"){
  const players=st.pl.map(p=>({n:p[1],role:p[3],alive:!!p[2],pts:(st.pts||{})[p[0]]||0,me:p[0]===CID}));
  return `${head}${endBlock(st.win,st.words,players,st.sc,st.gt)}${NET.isHost?`<div class="dock"><button class="btn red" data-a="magain">Nouvelle manche</button><button class="btn ghost" data-a="mlobby">Retour au salon</button></div>`:'<p class="small center">L\'hôte peut lancer une nouvelle manche.</p>'}`;
 }
 return head;
}

/* ================= Actions ================= */
const editSet=fn=>{if(MODE==="local"){fn(L.set,L.n);clampSet(L.set,L.n);lsave()}else if(NET.isHost&&H){const n=lobbyList().length;fn(H.set,n);clampSet(H.set,n);hostProcess(true)}};
const A={
 home:()=>{MODE="home"},goLocal:()=>{MODE="local"},goMulti:()=>{MODE="multi"},goRules:()=>{MODE="rules"},
 install:async()=>{if(!installEvt)return;installEvt.prompt();try{await installEvt.userChoice}catch(e){}installEvt=null},
 uc:v=>editSet(s=>{s.uc+=v==="+"?1:-1}),
 white:()=>editSet(s=>{s.white=!s.white}),
 sub:v=>editSet(s=>{fixSubs(s);if(s.subs.includes(v)){if(s.subs.length>1)s.subs=s.subs.filter(x=>x!==v)}else if(SUBS.includes(v))s.subs.push(v)}),
 theme:v=>editSet(s=>{fixSubs(s);const ts=themeSubs(v);if(!ts.length)return;const all=ts.every(id=>s.subs.includes(id));if(all){const rest=s.subs.filter(id=>!ts.includes(id));if(rest.length)s.subs=rest}else s.subs=[...new Set([...s.subs,...ts])]}),
 allsubs:()=>editSet(s=>{fixSubs(s);s.subs=s.subs.length===SUBS.length?[SUBS[0]]:SUBS.slice()}),
 variant:v=>editSet(s=>{s.variant=v}),
 /* local */
 ln:v=>{L.n+=v==="+"?1:-1;if(v==="+"&&L.n===7&&L.set.uc===1)L.set.uc=2;if(v==="-"&&L.n===6&&L.set.uc===2)L.set.uc=1;lClamp();lsave()},
 lrnd:()=>{L.names=shuffle(NAME_POOL).slice(0,10);lsave()},
 lvmode:v=>{L.vote=v;lsave()},
 lreset:()=>{L.scores={};lsave()},
 lstart:()=>lStart(),lagain:()=>lStart(),
 lsetup:()=>{LG=null},
 lquit:()=>{if(ui.confirm==="lquit"){ui.confirm="";LG=null}else{ui.confirm="lquit";return "keep"}},
 lshow:()=>{LG.ph="show"},
 lhide:()=>{LG.di++;if(LG.di<LG.names.length)LG.ph="pass";else lRound()},
 lclue:()=>{LG.tours[LG.tours.length-1].it.push([LG.order[LG.si],clean(ui.d.lclue,30)]);ui.d.lclue="";LG.si++;if(LG.si>=LG.order.length)LG.ph="discuss"},
 lpeek:()=>{LG.back=LG.ph;LG.ph="peekc"},lpeekp:v=>{LG.pk=+v;LG.ph="peekp"},lpeeks:()=>{LG.ph="peeks"},lpeekx:()=>{LG.ph=LG.back},
 ltovote:()=>lVote(lalive(),0),
 lsel:v=>{LG.sel=+v},
 lelim:()=>{if(LG.sel!=null)lElim(LG.sel)},
 lskip:()=>lRound(),
 lvpass:()=>{LG.sel=null;LG.ph="vpick"},
 lcast:()=>{if(LG.sel==null)return;LG.tally[LG.sel]=(LG.tally[LG.sel]||0)+1;LG.vi++;LG.sel=null;LG.ph=LG.vi<LG.voters.length?"vpass":"vres"},
 lrevote:()=>lVote(LG.tied,1),lelimtop:()=>lElim(LG.top),
 lguess:()=>{const t=clean(ui.d.lguess,30);if(!t)return;ui.d.lguess="";LG.guessed=true;LG.guessTxt=t;LG.guessOK=norm(t)===norm(LG.civ);if(LG.guessOK)lEnd("white")},
 lcont:()=>lCont(),
 /* multi */
 mcreate:()=>{const n=clean(ui.d.mname);if(!n){ui.err="Entre ton prénom.";return}NAME=n;ls.set("uc_name",n);ui.err="";H=null;startHost(genCode())},
 mresume:()=>{const n=clean(ui.d.mname);if(n){NAME=n;ls.set("uc_name",n)}NAME=NAME||"Hôte";ui.err="";startHost(H.code,true)},
 mjoin:()=>{const n=clean(ui.d.mname),c=String(ui.d.mcode||"").toUpperCase().replace(/[^A-Z]/g,"");if(!n){ui.err="Entre ton prénom.";return}if(c.length!==4){ui.err="Le code fait 4 lettres.";return}NAME=n;ls.set("uc_name",n);ui.err="";startClient(c)},
 mquit:()=>{if(ui.confirm==="mquit"){ui.confirm="";leaveMulti()}else{ui.confirm="mquit";return "keep"}},
 mword:()=>{ui.showWord=!ui.showWord},
 mstart:()=>{if(NET.isHost){hStart();hostProcess(true)}},
 magain:()=>{if(NET.isHost){hStart();hostProcess(true)}},
 mlobby:()=>{if(NET.isHost){H.ph="lobby";H.msg="";hostProcess(true)}},
 mclue:()=>{const st=curState();if(!st)return;const t=clean(ui.d.mclue,30);ui.d.mclue="";ui.sent[st.ck]=1;send("clue",{k:st.ck,t:t||"(à l'oral)"})},
 mskip:()=>{if(NET.isHost&&H.ph==="talk"){hClue(H.order[H.si],"(passé)");hostProcess(true)}},
 mvote:v=>{const st=curState();if(!st)return;ui.myVote={k:st.vk,to:v};send("vote",{k:st.vk,to:v})},
 mclose:()=>{if(NET.isHost&&H.ph==="vote"){hTally();hostProcess(true)}},
 mguess:()=>{const st=curState();if(!st)return;const t=clean(ui.d.mguess,30);if(!t)return;ui.d.mguess="";ui.sent[st.gk]=1;send("guess",{k:st.gk,t})},
 mcont:()=>{if(NET.isHost&&H.ph==="reveal"){const w=winner(hAlive().map(c=>HP(c).role),H.set.variant);if(w)hEnd(w);else hRound();hostProcess(true)}}
};
document.addEventListener("click",e=>{
 const el=e.target.closest("[data-a]");if(!el||el.disabled)return;
 const f=A[el.dataset.a];if(!f)return;
 const keep=f(el.dataset.v);
 if(keep!=="keep")ui.confirm="";
 render();
});
document.addEventListener("input",e=>{const t=e.target;if(t.dataset.name!==undefined){L.names[+t.dataset.name]=t.value;lsave()}else if(t.id)ui.d[t.id]=t.value});
document.addEventListener("keydown",e=>{if(e.key!=="Enter")return;const m={lclue:"lclue",lguess:"lguess",mclue:"mclue",mguess:"mguess",mcode:"mjoin"}[e.target.id];if(m){e.preventDefault();A[m]();render()}});
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvt=e;render()});

/* ================= Rendu ================= */
const $app=document.getElementById("app");let lastView="";
function render(){
 const a=document.activeElement,fid=a&&a.id,pos=a&&a.selectionStart;
 let html;
 if(MODE==="rules")html=V_rules();
 else if(MODE==="local")html=V_local();
 else if(MODE==="multi")html=V_multi();
 else html=V_home();
 const st=MODE==="multi"?curState():null;
 const view=MODE+"|"+(MODE==="local"&&LG?LG.ph+LG.di+(LG.round||0):"")+(st?st.ph+(st.round||0):"")+(MODE==="multi"&&!NET.peer?"start":"");
 if(view!==lastView){if(MODE==="multi"&&st&&(st.ph==="lobby"||st.ph==="end"))ui.showWord=false;window.scrollTo(0,0);lastView=view}
 $app.innerHTML=html;
 if(fid){const el=document.getElementById(fid);if(el){el.focus();try{el.setSelectionRange(pos,pos)}catch(e){}}}
}
render();
if("serviceWorker" in navigator&&location.protocol==="https:"){
 const had=!!navigator.serviceWorker.controller;let reloaded=false;
 navigator.serviceWorker.addEventListener("controllerchange",()=>{if(had&&!reloaded&&!(NET.peer)&&!LG){reloaded=true;location.reload()}});
 navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(r=>{r.update();document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")r.update()})}).catch(()=>{});
}
})();
