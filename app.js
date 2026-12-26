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
const ROLE={civ:"Civil",uc:"Undercover",white:"Mr. White",jester:"Bouffon",double:"Agent double"};
const NAME_POOL=["Alice","Bastien","Chloé","David","Emma","Farid","Gaëlle","Hugo","Inès","Jules","Karim","Léa","Mathis","Nora","Oscar","Paul","Quentin","Rose","Sami","Théo","Ugo","Victor","Wendy","Yanis","Zoé","Lucas","Manon","Jade","Louis","Camille"];
const MAXP=20;
const TABOO=["manger","boire","rouge","vert","bleu","jaune","grand","petit","rond","chaud","froid","eau","maison","dehors","été","hiver","vacances","enfant","sport","musique","animal","métal","bois","sucré","salé","rapide","lent","nuit","jour","argent","travail","école","fête","famille","doux","dur","noir","blanc","vieux","nouveau","ville","nature","bruit","lumière","jouer","acheter","cuisine","voiture"];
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


/* ================= Réglages ================= */
const DEF_SET=()=>({uc:1,white:0,variant:"classic",subs:SUBS.slice(),det:false,jester:false,lovers:false,dbl:false,mute:false,ucKnow:false,chrono:0,taboo:false,teams:false,fast:false,drink:0});
function normSet(set,n){
 const d=DEF_SET();for(const k in d)if(set[k]===undefined)set[k]=d[k];
 if(set.white===true)set.white=1;if(set.white===false)set.white=0;
 fixSubs(set);n=Math.max(4,n||4);
 if(set.teams&&(n<6||n%2))set.teams=false;
 if(set.teams){set.det=set.jester=set.lovers=set.dbl=false}
 if(n<5){set.det=false;set.lovers=false}
 if(n<6){set.jester=false;set.dbl=false}
 const units=set.teams?n/2:n-(set.jester?1:0);
 const maxW=set.teams?(units>=8?2:units>=5?1:0):(n>=13?4:n>=10?3:n>=7?2:n>=5?1:0);
 set.white=Math.max(0,Math.min(set.white,maxW));
 set.white=Math.max(0,Math.min(set.white,units-3));
 set.uc=Math.max(1,Math.min(set.uc,ucMax(set,units)));
 if(![0,20,30,45].includes(set.chrono))set.chrono=0;
 if(![0,1,2,3].includes(set.drink))set.drink=0;
 return set;
}
function ucMax(set,units){return Math.max(1,set.variant==="majority"?Math.floor((units-set.white-1)/2):units-2-set.white)}
function ucLimit(set,n){
 n=Math.max(4,n||4);const units=set.teams?n/2:n-(set.jester?1:0);
 const max=ucMax(set,units),why=[];
 if(set.variant==="majority")why.push("victoire « Majorité au vote »");
 if(set.white)why.push(set.white+" Mr. White");
 if(set.jester)why.push("Bouffon");
 if(set.teams)why.push("mode Équipes (compté en duos)");
 return{max,why};
}
function compo(set,n){
 if(set.teams){const u=n/2;return{civ:(u-set.uc-set.white)*2,uc:set.uc*2,white:set.white*2,jester:0}}
 return{civ:n-set.uc-set.white-(set.jester?1:0),uc:set.uc,white:set.white,jester:set.jester?1:0};
}

/* ================= Moteur commun ================= */
const E={};
E.camp=p=>p.role==="jester"?"jester":p.role==="uc"||(p.dbl&&p.sw)?"uc":p.role==="white"?"white":"civ";
E.shown=p=>p.role==="jester"?"jester":p.dbl?"double":p.role;
E.P=(g,id)=>g.players.find(p=>p.id===id);
E.alive=g=>g.players.filter(p=>p.a).map(p=>p.id);
E.name=(g,id)=>{const p=E.P(g,id);return p?p.n:"?"};
E.create=(set,list,used)=>{
 const n=list.length;normSet(set,n);
 fixSubs(set);let pool=[];set.subs.forEach(id=>subPairs(id).forEach(p=>pool.push(p)));
 let fresh=pool.filter(p=>!used.includes(p.join("|")));if(!fresh.length){used.length=0;fresh=pool}
 const pr=fresh[Math.floor(Math.random()*fresh.length)];used.push(pr.join("|"));
 const sw=Math.random()<.5,civ=sw?pr[1]:pr[0],uc=sw?pr[0]:pr[1];
 const c=compo(set,n);
 const players=list.map(x=>({id:x.id,n:x.n,a:true,role:"civ"}));
 const sh=shuffle(players);
 if(set.teams){
  const duos=[];for(let i=0;i<sh.length;i+=2){duos.push([sh[i],sh[i+1]]);sh[i].mate=sh[i+1].id;sh[i+1].mate=sh[i].id}
  const roles=shuffle([...Array(duos.length-set.uc-set.white).fill("civ"),...Array(set.uc).fill("uc"),...Array(set.white).fill("white")]);
  duos.forEach((d,i)=>d.forEach(p=>p.role=roles[i]));
 }else{
  const roles=shuffle([...Array(c.civ).fill("civ"),...Array(c.uc).fill("uc"),...Array(c.white).fill("white"),...Array(c.jester).fill("jester")]);
  sh.forEach((p,i)=>p.role=roles[i]);
  const civs=shuffle(players.filter(p=>p.role==="civ"));
  if(set.det&&civs.length)civs.shift().det=true;
  if(set.dbl&&civs.length)civs.shift().dbl=true;
  if(set.lovers){const two=shuffle(players).slice(0,2);two[0].lover=two[1].id;two[1].lover=two[0].id}
 }
 return{set:JSON.parse(JSON.stringify(set)),players,civ,uc,round:0,tours:[],ph:"talk",vn:0,votes:{},dead:[],guessQ:[],msg:"",log:[]};
};
E.round=g=>{
 g.round++;g.msg="";
 if(g.round===3)g.players.forEach(p=>{if(p.dbl&&p.a&&!p.sw){p.sw=true;p.swNew=true;g.swRound=3}});
 const ids=E.alive(g);let o=shuffle(ids);
 if(E.P(g,o[0]).role==="white"&&o.length>1){const j=o.findIndex(id=>E.P(g,id).role!=="white");if(j>0)[o[0],o[j]]=[o[j],o[0]]}
 g.order=o;g.si=0;g.tours.push({r:g.round,it:[]});if(g.tours.length>3)g.tours.shift();
 g.mute=g.set.mute?ids[Math.floor(Math.random()*ids.length)]:null;
 g.taboo=g.set.taboo?shuffle(TABOO).slice(0,3):null;
 g.ph="talk";
};
E.cur=g=>g.order[g.si];
E.clue=(g,id,t)=>{if(g.ph!=="talk"||E.cur(g)!==id)return false;g.tours[g.tours.length-1].it.push([id,t]);g.si++;return g.si>=g.order.length};
E.vote=(g,cands,tie)=>{g.ph="vote";g.cands=cands;g.tie=tie;g.vn++;g.votes={}};
E.kill=(g,ids,reason)=>{
 g.dead=[];g.guessQ=[];
 const q=ids.map(id=>[id,reason]);
 while(q.length){const [id,r]=q.shift();const p=E.P(g,id);if(!p||!p.a)continue;p.a=false;p.outR=r;if(!g.firstOut)g.firstOut=id;g.dead.push({id,r});
  if(r==="vote"&&p.role==="jester"&&g.round===1)g.jesterWin=id;
  if(p.role==="white")g.guessQ.push(id);
  if(p.lover){const l=E.P(g,p.lover);if(l&&l.a)q.push([l.id,"love"])}
  if(p.mate){const m=E.P(g,p.mate);if(m&&m.a)q.push([m.id,"team"])}}
 g.order=g.order.filter(id=>E.P(g,id).a);
 g.ph="reveal";
};
E.tally=(g,votes)=>{
 const vs=Object.values(votes);if(!vs.length)return"empty";
 const cnt={};g.cands.forEach(c=>cnt[c]=0);vs.forEach(v=>{if(v in cnt)cnt[v]++});
 const rows=g.cands.map(c=>[c,cnt[c]]).sort((a,b)=>b[1]-a[1]);g.tally=rows;
 const max=rows[0][1],top=rows.filter(r=>r[1]===max).map(r=>r[0]);
 if(top.length===1){g.after="round";g.fastDone=g.set.fast;E.kill(g,[top[0]],"vote");return"elim"}
 const names=top.map(id=>E.name(g,id)).join(", ");
 if(!g.tie){E.vote(g,top,1);g.msg="Égalité entre "+names+" : nouveau vote entre eux.";return"revote"}
 if(g.set.fast){E.end(g,"imp");return"end"}
 g.after="round";g.dead=[];g.guessQ=[];g.ph="reveal";g.tally=rows;g.msg="Nouvelle égalité : personne n'est éliminé.";return"none";
};
E.tabooHit=g=>{const id=E.cur(g);if(g.ph!=="talk"||!id)return;g.tours[g.tours.length-1].it.push([id,"(mot interdit)"]);g.after="talk";g.tally=null;E.kill(g,[id],"taboo")};
E.timeout=g=>{const id=E.cur(g);if(id){const p=E.P(g,id);p.to=(p.to||0)+1;return E.clue(g,id,"(temps écoulé)")}return false};
E.guess=(g,id,txt)=>{
 if(g.guessQ[0]!==id)return;g.guessQ.shift();
 const p=E.P(g,id);p.guess=txt;
 if(norm(txt)===norm(g.civ)){E.end(g,"white",id);return true}
 p.failGuess=true;g.lastGuess={id,t:txt};return false;
};
E.check=g=>{
 if(g.jesterWin)return"jester";
 const a=g.players.filter(p=>p.a),civ=a.filter(p=>E.camp(p)==="civ").length,imp=a.filter(p=>["uc","white"].includes(E.camp(p))).length;
 if(imp===0)return"civ";
 if(g.fastDone){const hit=g.dead.some(d=>["uc","white"].includes(E.camp(E.P(g,d.id))));return hit&&imp===0?"civ":hit?"civ":"imp"}
 const ucA=a.filter(p=>E.camp(p)==="uc").length;
 if(civ<=1||(g.set.variant==="majority"&&ucA>0&&ucA>=civ))return"imp";
 return null;
};
E.cont=g=>{
 if(g.ph==="end")return"end";
 const w=E.check(g);if(w){E.end(g,w);return"end"}
 if(g.after==="talk"){if(g.si>=g.order.length)return"tour";g.ph="talk";return"talk"}
 E.round(g);return"round";
};
E.end=(g,w,who)=>{
 g.win=w;g.winner=who||null;g.pts={};
 const lovers=g.players.filter(p=>p.lover&&p.a&&E.P(g,p.lover).a);
 g.players.forEach(p=>{const c=E.camp(p);let x=0;
  if(w==="civ"&&c==="civ")x=2;
  if(w==="imp"&&c==="uc")x=10;
  if(w==="imp"&&c==="white"&&p.a)x=6;
  if(w==="white"&&p.id===who)x=6;
  if(w==="jester"&&c==="jester")x=8;
  if(lovers.includes(p))x+=4;
  g.pts[p.id]=x});
 g.drinks=g.set.drink?E.drinks(g):null;
 g.ph="end";
};
E.won=(g,p)=>{const c=E.camp(p);if(g.win==="civ")return c==="civ";if(g.win==="imp")return c==="uc"||(c==="white"&&p.a);if(g.win==="white")return p.id===g.winner;if(g.win==="jester")return c==="jester";return false};
E.drinks=g=>{
 const mult=[0,1,1.5,2][g.set.drink]||1,out={};
 g.players.forEach(p=>{let d=0,give=0;const why=[];
  if(E.won(g,p)){give+=3;why.push("victoire")}else{d+=2;why.push("camp perdant")}
  if(g.win==="white"&&p.id===g.winner){give+=3;why.push("a trouvé le mot")}
  if(g.win==="jester"&&E.camp(p)==="jester"){give+=2}
  if(p.id===g.firstOut&&E.camp(p)==="civ"){d+=1;why.push("premier Civil éliminé")}
  if(p.outR==="taboo"){d+=2;why.push("mot interdit")}
  if(p.outR==="love"){d+=1;why.push("mort de chagrin")}
  if(p.to){d+=p.to;why.push("temps écoulé")}
  if(p.failGuess){d+=1;why.push("mot raté")}
  out[p.id]={d:Math.min(10,Math.round(d*mult)),g:Math.min(10,Math.round(give*mult)),why}});
 return out;
};
E.detect=(g,detId,target)=>{const d=E.P(g,detId),t=E.P(g,target);if(!d||!d.det||d.detUsed||!d.a||!t||!t.a||t.id===detId)return null;d.detUsed=true;d.detRes={id:t.id,n:t.n,civ:E.camp(t)==="civ"};return d.detRes};
E.card=(g,id)=>{
 const p=E.P(g,id);if(!p)return null;
 const white=p.role==="white",word=white?"":(p.role==="uc"?g.uc:g.civ),notes=[];let known=false;
 if(p.role==="jester"){notes.push(["jester","Tu es le Bouffon : fais-toi éliminer par le vote dès le tour 1 pour gagner seul. Après, c'est trop tard ! Ton mot est celui des Civils."]);known=true}
 if(p.role==="uc"&&g.set.ucKnow){const m=g.players.filter(x=>x.role==="uc"&&x.id!==id&&!(x.mate===id)).map(x=>x.n);notes.push(["uc","Tu es Undercover."+(m.length?" Complices : "+m.join(", ")+".":" Tu es le seul.")]);known=true}
 if(p.det){notes.push(["civ",p.detUsed?(p.detRes?`Détective : ${p.detRes.n} ${p.detRes.civ?"est Civil":"n'est pas Civil"}.`:"Détective : pouvoir utilisé."):"Tu es Détective (donc Civil) : une fois dans la partie, tu peux vérifier si un joueur est Civil."]);known=true}
 if(p.dbl&&p.sw){notes.push(["double",`Agent double : tu passes chez les Undercover ! Leur mot est « ${g.uc} ». Aide-les à gagner.`]);known=true}
 if(p.lover)notes.push(["jester",`Amoureux : tu es lié(e) à ${E.name(g,p.lover)}. Si l'un sort, l'autre aussi.`]);
 if(p.mate)notes.push(["civ",`Équipe : ton coéquipier est ${E.name(g,p.mate)}. Vous avez le même rôle et sortez ensemble.`]);
 return{n:p.n,word,white,notes,known};
};

/* ================= Visuels ================= */
const MASK="M10 42 C10 30 24 25 36 29 C42 31 46 35 50 35 C54 35 58 31 64 29 C76 25 90 30 90 42 C90 56 80 66 68 66 C60 66 55 61 50 58 C45 61 40 66 32 66 C20 66 10 56 10 42 Z M22 45 C24 39 34 38 40 43 C38 50 26 52 22 45 Z M78 45 C76 39 66 38 60 43 C62 50 74 52 78 45 Z";
const svgMask=cls=>`<svg class="${cls||""}" viewBox="0 0 100 100" aria-hidden="true"><path d="${MASK}" fill="currentColor" fill-rule="evenodd"/></svg>`;
const ICON={
 civ:`<svg class="ico c-civ" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-width="7"/><circle cx="37" cy="44" r="5" fill="currentColor"/><circle cx="63" cy="44" r="5" fill="currentColor"/><path d="M34 60 Q50 74 66 60" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>`,
 uc:`<svg class="ico c-uc" viewBox="0 0 100 100" aria-hidden="true"><path d="${MASK}" fill="currentColor" fill-rule="evenodd"/></svg>`,
 white:`<svg class="ico c-white" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-width="7" stroke-dasharray="10 9"/><text x="50" y="66" text-anchor="middle" font-family="Unbounded,sans-serif" font-weight="800" font-size="44" fill="currentColor">?</text></svg>`,
 jester:`<svg class="ico c-jester" viewBox="0 0 100 100" aria-hidden="true"><path d="M14 70 L22 30 L38 52 L50 20 L62 52 L78 30 L86 70 Z" fill="currentColor"/><circle cx="22" cy="26" r="6" fill="currentColor"/><circle cx="50" cy="16" r="6" fill="currentColor"/><circle cx="78" cy="26" r="6" fill="currentColor"/><rect x="14" y="74" width="72" height="10" rx="5" fill="currentColor"/></svg>`,
 double:`<svg class="ico c-double" viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="hl"><rect x="0" y="0" width="50" height="100"/></clipPath></defs><circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-width="7"/><path d="${MASK}" fill="currentColor" fill-rule="evenodd" transform="translate(5 2) scale(.9)" clip-path="url(#hl)"/></svg>`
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
const REASON={vote:"éliminé(e) par le vote",love:"meurt de chagrin (Amoureux)",team:"sort avec son coéquipier",taboo:"a dit un mot interdit"};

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
 <div class="rules"><div class="card"><h3>Les rôles de base</h3><ul>
 <li><b class="c-civ">Civils</b> : ils ont tous le même mot secret.</li>
 <li><b class="c-uc">Undercover</b> : un mot proche mais différent. Ils ne savent pas qu'ils sont Undercover (sauf option complices).</li>
 <li><b class="c-white">Mr. White</b> : aucun mot. Il le sait et doit bluffer. Il ne parle jamais en premier. Éliminé, il peut deviner le mot des Civils pour gagner.</li></ul></div>
 <div class="card"><h3>Un tour</h3><ul>
 <li>Chacun donne un mot ou une courte expression liée à son mot, sans le dire.</li>
 <li>On discute, puis on vote. Égalité : revote entre les ex aequo, puis personne ne sort.</li>
 <li>Les Civils gagnent quand tous les infiltrés sont éliminés. Les infiltrés gagnent quand il ne reste qu'un Civil, ou, avec « Majorité au vote », dès que les Undercover sont aussi nombreux que les Civils. Mr. White joue seul : il ne compte pas avec les Undercover, ce qui permet par exemple un 3 contre 2 contre 1.</li></ul></div>
 <div class="card"><h3>Rôles spéciaux</h3><ul>
 <li><b class="c-civ">Détective</b> (dès 5) : un Civil qui, une fois dans la partie, apprend en secret si un joueur est Civil ou non.</li>
 <li><b class="c-jester">Bouffon</b> (dès 6) : camp à part, a le mot des Civils. Il gagne seul s'il est éliminé par le vote du premier tour (revote compris). Éliminé plus tard, il perd simplement.</li>
 <li><b class="c-jester">Amoureux</b> (dès 5) : deux joueurs liés en secret, quel que soit leur camp. Si l'un sort, l'autre aussi. +4 pts chacun s'ils sont encore en vie à la fin.</li>
 <li><b class="c-double">Agent double</b> (dès 6) : un Civil qui passe chez les Undercover au tour 3. Il apprend alors leur mot.</li>
 <li><b>Le Muet</b> : à chaque tour, un joueur tiré au sort doit mimer son indice sans parler.</li></ul></div>
 <div class="card"><h3>Options des infiltrés</h3><ul>
 <li><b>Undercover complices</b> : les Undercover savent qu'ils le sont et connaissent leurs coéquipiers.</li>
 <li><b>Double Mr. White</b> (dès 7) : deux Mr. White, chacun peut deviner le mot.</li></ul></div>
 <div class="card"><h3>Modes spéciaux</h3><ul>
 <li><b>Chrono</b> : temps limité pour l'indice. Temps écoulé : le tour passe, sans indice.</li>
 <li><b>Mots interdits</b> : 3 mots tabous par tour. Celui qui en dit un est éliminé sur-le-champ.</li>
 <li><b>Équipes</b> (dès 6, nombre pair) : des duos qui partagent le même rôle et le même mot. Si l'un sort, l'autre aussi.</li>
 <li><b>Rapide</b> : un seul tour d'indices puis un vote. Infiltré éliminé : les Civils gagnent, sinon les infiltrés gagnent.</li></ul></div>
 <div class="card"><h3>Mode soirée</h3><ul>
 <li>Camp perdant : 2 gorgées chacun. Camp gagnant : 3 gorgées à distribuer chacun.</li>
 <li>Mr. White qui trouve le mot : 3 de plus à distribuer. Mr. White qui rate : +1.</li>
 <li>Premier Civil éliminé : +1. Mot interdit : +2. Mort de chagrin : +1. Chaque temps écoulé : +1.</li>
 <li>Doux : tel quel. Normal : x1,5. Fort : x2. Jamais plus de 10 par personne et par manche.</li></ul></div>
 <div class="card"><h3>Points</h3><ul>
 <li>Victoire des Civils : +2 par Civil. Victoire des infiltrés : +10 par Undercover, +6 pour Mr. White en vie.</li>
 <li>Mr. White qui trouve le mot : +6. Bouffon victorieux : +8.</li></ul></div></div>
 <button class="btn" data-a="home">Compris</button>`;
}
const sw=(a,on,dis,label)=>`<button class="switch ${on?"on":""}" data-a="${a}" ${dis?"disabled":""} aria-label="${label}"></button>`;
function setupCard(set,n,ed){
 normSet(set,n);const c=compo(set,n),dis=ed?"":"disabled";
 const row=(a,title,desc,on,need)=>`<div class="set"><div><b>${title}</b><span class="small">${need||desc}</span></div>${sw(a,on,!ed||!!need,title)}</div>`;
 const tm=set.teams,need=(m,extra)=>n<m?`Dès ${m} joueurs`:tm&&!extra?"Indisponible en mode Équipes":"";
 return `<div class="card">
  ${(()=>{const lim=ucLimit(set,n),atMax=set.uc>=lim.max;return `<div class="set"><div><b>Undercover${tm?" (duos)":""}</b><span class="small">${atMax?`Maximum atteint avec ${n} joueurs`+(lim.why.length?" et "+lim.why.join(", "):"")+". Ajoute des joueurs ou change ces réglages pour en mettre plus.":`Jusqu'à ${lim.max} avec ces réglages`}</span></div><div class="step"><button data-a="uc" data-v="-" ${dis||set.uc<=1?"disabled":""}>-</button><span>${set.uc}</span><button data-a="uc" data-v="+" ${dis||atMax?"disabled":""}>+</button></div></div>`})()}
  <div class="set"><div><b>Mr. White${tm?" (duos)":""}</b><span class="small">${n<5?"Dès 5 joueurs":"Aucun mot, jusqu'à 4 selon le nombre de joueurs"}</span></div><div class="step"><button data-a="wh" data-v="-" ${dis}>-</button><span>${set.white}</span><button data-a="wh" data-v="+" ${dis}>+</button></div></div>
  ${row("ucKnow","Undercover complices","Ils se savent Undercover et se connaissent",set.ucKnow)}
  <div class="compo"><span class="bg-civ">${c.civ} Civil${c.civ>1?"s":""}</span><span class="bg-uc">${c.uc} Undercover</span>${c.white?`<span class="bg-white">${c.white} Mr. White</span>`:""}${c.jester?'<span class="bg-jester">1 Bouffon</span>':""}</div>
 </div>
 <div class="card"><h3>Rôles spéciaux</h3>
  ${row("det","Détective","Un Civil vérifie en secret un joueur",set.det,need(5))}
  ${row("jester","Bouffon","Gagne seul s'il est éliminé au vote du tour 1",set.jester,need(6))}
  ${row("lovers","Amoureux","Deux joueurs liés : si l'un sort, l'autre aussi",set.lovers,need(5))}
  ${row("dbl","Agent double","Un Civil rejoint les Undercover au tour 3",set.dbl,need(6))}
  ${row("mute","Le Muet","Chaque tour, un joueur doit mimer son indice",set.mute)}
 </div>
 <div class="card"><h3>Modes spéciaux</h3>
  <div class="set"><div><b>Chrono</b><span class="small">Temps pour donner son indice</span></div></div>
  <div class="seg" style="margin-bottom:6px">${[0,20,30,45].map(s=>`<button data-a="chrono" data-v="${s}" class="${set.chrono===s?"on":""}" ${dis}>${s?s+" s":"Non"}</button>`).join("")}</div>
  ${row("taboo","Mots interdits","3 mots tabous par tour, élimination si dit",set.taboo)}
  ${row("teams","Équipes","Duos au même rôle, ils sortent ensemble",set.teams,n<6?"Dès 6 joueurs":n%2?"Nombre de joueurs pair":"")}
  ${row("fast","Rapide","Un tour d'indices, un vote, et c'est fini",set.fast)}
 </div>
 <div class="card"><h3>Mode soirée</h3><p class="small" style="margin-top:-4px">Gorgées à boire et à distribuer à la fin de chaque manche. Réservé aux adultes.</p>
  <div class="seg">${["Non","Doux","Normal","Fort"].map((l,i)=>`<button data-a="drink" data-v="${i}" class="${set.drink===i?"on":""}" ${dis}>${l}</button>`).join("")}</div>
 </div>
 ${themesCard(set,dis)}
 <div class="card"><h3>Victoire des infiltrés</h3><div class="seg"><button data-a="variant" data-v="classic" class="${set.variant==="classic"?"on":""}" ${dis}>1 seul Civil restant</button><button data-a="variant" data-v="majority" class="${set.variant==="majority"?"on":""}" ${dis}>Majorité au vote</button></div>${set.variant==="majority"?'<p class="small" style="margin:10px 0 0">Les Undercover gagnent dès qu\'ils sont aussi nombreux que les Civils. Mr. White joue seul et ne compte pas avec eux.</p>':""}</div>`;
}
function themesCard(set,dis){fixSubs(set);
 const nPairs=set.subs.reduce((t,id)=>t+subPairs(id).length,0);
 return `<div class="card"><div class="row between"><h3 style="margin:0">Thèmes des mots</h3>${dis?"":`<button class="link" data-a="allsubs" style="padding:4px">${set.subs.length===SUBS.length?"Aucun":"Tout"}</button>`}</div>
 <p class="small" style="margin:4px 0 6px">${set.subs.length} sous-thème${set.subs.length>1?"s":""} sur ${SUBS.length}, ${nPairs} paires de mots</p>
 ${TH.map(t=>{const subs=themeSubs(t),on=subs.filter(id=>set.subs.includes(id)).length;
  return `<div class="theme"><button class="th ${on===subs.length?"on":on?"part":""}" data-a="theme" data-v="${esc(t)}" ${dis}><span>${esc(t)}</span><span class="cnt">${on}/${subs.length}</span></button>
  <div class="chips">${subs.map(id=>`<button class="chip ${set.subs.includes(id)?"on":""}" data-a="sub" data-v="${esc(id)}" ${dis}>${esc(id.split("|")[1])}</button>`).join("")}</div></div>`}).join("")}</div>`;
}
function activeMods(set){const m=[];if(set.det)m.push("Détective");if(set.jester)m.push("Bouffon");if(set.lovers)m.push("Amoureux");if(set.dbl)m.push("Agent double");if(set.mute)m.push("Muet");if(set.ucKnow)m.push("Complices");if(set.chrono)m.push("Chrono "+set.chrono+" s");if(set.taboo)m.push("Mots interdits");if(set.teams)m.push("Équipes");if(set.fast)m.push("Rapide");if(set.drink)m.push("Mode soirée");return m}
function secretCard(card,hidden,tapAction){
 if(!card)return"";
 if(hidden)return `<button class="secret hidden" style="width:100%;color:inherit" data-a="${tapAction}"><div class="lab">Ton mot est caché</div><div class="word" style="filter:none;opacity:1;font-size:22px">Touche pour l'afficher</div><p class="small" style="margin:0">Vérifie que personne ne regarde ton écran.</p></button>`;
 const notes=card.notes.map(([c,t])=>`<div class="note bg-${c}">${esc(t)}</div>`).join("");
 const body=card.white
  ?`<div class="lab">${esc(card.n)}, tu es</div>${ICON.white}<div class="word fit c-white">Mr. White</div><p class="small" style="margin:0">Tu n'as pas de mot. Écoute les autres et fonds-toi dans la masse.</p>`
  :`<div class="lab">${esc(card.n)}, ton mot secret</div><div class="word fit">${esc(card.word)}</div>${card.known?"":'<p class="small" style="margin:0">Tu ne sais pas si tu es Civil ou Undercover.</p>'}`;
 return `<div class="secret reveal-in" ${tapAction?`data-a="${tapAction}" role="button"`:""}>${body}${notes}${tapAction?'<p class="small" style="margin:10px 0 0">Touche pour cacher</p>':""}</div>`;
}
function infoStrip(g,nameOf){
 let h="";
 if(g.mute)h+=`<div class="strip"><b>${esc(nameOf(g.mute))}</b> est muet ce tour : il mime son indice, sans un mot.</div>`;
 if(g.taboo)h+=`<div class="strip taboo"><span class="small">Mots interdits ce tour</span><div class="chips" style="margin-top:6px">${g.taboo.map(w=>`<span class="chip on">${esc(w)}</span>`).join("")}</div></div>`;
 return h;
}
const chronoHtml=dl=>dl?`<div class="chrono"><span data-dl="${dl}">--</span></div>`:"";
function revealBlock(dead,nameOf,meId){
 if(!dead.length)return "";
 return dead.map((d,i)=>`<div class="banner b-${d.role} ${i?"":"reveal-in"}">${ICON[d.role]}<div class="small">${esc(nameOf(d.id))}${d.id===meId?" (toi)":""} ${REASON[d.r]||"est éliminé(e)"}. C'était</div><div class="big fit c-${d.role}" style="margin-top:6px">${ROLE[d.role]}</div></div>`).join("");
}
function tallyCard(rows,nameOf){
 if(!rows||!rows.length)return"";const max=rows[0][1];
 return `<div class="card"><h3>Résultat du vote</h3><ul class="plist bars">${rows.map(([id,n])=>`<li><div class="row between"><span class="row" style="gap:10px">${av(nameOf(id))}<b>${esc(nameOf(id))}</b></span><b>${n} voix</b></div><div class="bar" style="width:${max?n/max*100:0}%;opacity:${n===max?1:.3}"></div></li>`).join("")}</ul></div>`;
}
const WIN={civ:["civ","Les Civils gagnent !"],imp:["uc","Les infiltrés gagnent !"],white:["white","Mr. White a trouvé le mot !"],jester:["jester","Le Bouffon a gagné !"]};
function endBlock(e){
 const [role,title]=WIN[e.win];
 return `<div class="banner b-${role} reveal-in">${ICON[role]}<div class="big fit">${title}</div>${e.win==="white"?`<div class="small" style="margin-top:6px">${esc(e.winnerName)} a proposé « ${esc(e.guess)} »</div>`:""}${e.win==="jester"?`<div class="small" style="margin-top:6px">${esc(e.winnerName)} s'est fait éliminer exprès.</div>`:""}</div>
 <div class="words"><div class="bg-civ"><span class="small">Mot des Civils</span><b class="fit">${esc(e.words[0])}</b></div><div class="bg-uc"><span class="small">Mot des Undercover</span><b class="fit">${esc(e.words[1])}</b></div></div>
 <div class="card"><h3>Rôles</h3><ul class="plist">${e.players.map(p=>`<li class="${p.alive?"":"dead"}">${av(p.n)}<span class="nm">${esc(p.n)}${p.me?" (toi)":""}${p.extra?`<span class="small" style="display:block;text-decoration:none">${esc(p.extra)}</span>`:""}</span>${tag(p.role)}<span class="pts">+${p.pts}</span></li>`).join("")}</ul></div>
 ${drinksCard(e.players)}
 ${scoresCard(e.scores)}`;
}
function drinksCard(players){
 if(!players.some(p=>p.dr))return"";
 const rows=players.slice().sort((a,b)=>(b.dr.d-a.dr.d)||(b.dr.g-a.dr.g));
 return `<div class="card drinks"><h3>Tournée de gorgées</h3><ul class="plist">${rows.map(p=>`<li>${av(p.n)}<span class="nm">${esc(p.n)}${p.me?" (toi)":""}<span class="small" style="display:block">${esc(p.dr.why.join(", "))}</span></span><span class="sips">${p.dr.d?`<b class="sip-d">Boit ${p.dr.d}</b>`:""}${p.dr.g?`<b class="sip-g">Distribue ${p.dr.g}</b>`:""}</span></li>`).join("")}</ul><p class="small" style="margin:12px 0 0">À boire avec modération. Un verre d'eau compte aussi comme une gorgée.</p></div>`;
}
function endPlayers(g,meId){return g.players.map(p=>{const ex=[];if(p.det)ex.push("Détective");if(p.lover)ex.push("Amoureux de "+E.name(g,p.lover));if(p.mate)ex.push("Équipe avec "+E.name(g,p.mate));return{n:p.n,role:E.shown(p),alive:p.a,pts:g.pts[p.id]||0,me:p.id===meId,extra:ex.join(", "),dr:g.drinks?g.drinks[p.id]:null}})}
function scoresCard(rows){if(!rows||!rows.some(r=>r[1]>0))return"";return `<div class="card"><h3>Classement</h3><ul class="plist">${rows.map(r=>`<li>${av(r[0])}<span class="nm">${esc(r[0])}</span><span class="pts">${esc(r[1])} pts</span></li>`).join("")}</ul></div>`}
const deadView=g=>g.dead.map(d=>({id:d.id,r:d.r,role:E.shown(E.P(g,d.id))}));

/* ================= MODE UN TÉLÉPHONE ================= */
let L=(()=>{try{const v=JSON.parse(ls.get("uc_local"));if(v&&v.names)return v}catch(e){}return null})()||{names:NAME_POOL.slice(0,6),n:6,set:DEF_SET(),vote:"open",scores:{},used:[]};
let LG=null;
const lsave=()=>ls.set("uc_local",JSON.stringify(L));
function lClamp(){L.n=Math.max(4,Math.min(MAXP,L.n));while(L.names.length<L.n){const f=NAME_POOL.find(x=>!L.names.includes(x));L.names.push(f||"Joueur "+(L.names.length+1))}normSet(L.set,L.n)}
const ln=id=>E.name(LG,id);
function lStart(){
 lClamp();const names=[];
 const list=L.names.slice(0,L.n).map((nm,i)=>{let b=clean(nm)||"Joueur "+(i+1),x=b,k=2;while(names.includes(x))x=b+" "+(k++);names.push(x);return{id:"p"+i,n:x}});
 LG=E.create(L.set,list,L.used);LG.ui={ph:"pass",di:0};lsave();
}
function lSetTalk(){LG.ui.ph="game";LG.dl=LG.set.chrono?Date.now()+LG.set.chrono*1000:0;ui.d.lclue=""}
function lRound(){E.round(LG);lSetTalk()}
function lNeedSecret(){return LG.players.some(p=>p.a&&((p.det&&!p.detUsed)||p.swNew))}
function lAfterTour(){
 if(LG.set.fast||!lNeedSecret()){LG.ui.ph="discuss";return}
 LG.ui.ph="spass";LG.ui.sq=E.alive(LG);LG.ui.si=0;
}
function lVote(cands,tie){E.vote(LG,cands,tie);LG.ui.sel=null;if(L.vote==="open")LG.ui.ph="vopen";else{LG.ui.voters=E.alive(LG);LG.ui.vi=0;LG.ui.tal={};LG.ui.ph="vpass"}}
function lTallyRes(r){if(r==="revote")lVote(LG.cands,1);else LG.ui.ph="game"}
function lEnd(){LG.players.forEach(p=>{L.scores[p.n]=(L.scores[p.n]||0)+(LG.pts[p.id]||0)});lsave()}
function lCont(){const r=E.cont(LG);if(r==="end")lEnd();else if(r==="tour")lAfterTour();else lSetTalk()}

function V_local(){
 if(!LG){
  lClamp();
  return `${top(iconBtn("home","back","Retour"),"Un seul téléphone")}
  <h2>Préparer la partie</h2><p class="mute">Choisissez les joueurs et les options, puis passez-vous le téléphone.</p>
  <div class="card"><div class="set"><div><b>Joueurs</b><span class="small">De 4 à ${MAXP}</span></div><div class="step"><button data-a="lnum" data-v="-" ${L.n<=4?"disabled":""}>-</button><span>${L.n}</span><button data-a="lnum" data-v="+" ${L.n>=MAXP?"disabled":""}>+</button></div></div>
  <div class="names">${L.names.slice(0,L.n).map((nm,i)=>`<div class="row" style="margin-top:8px">${av(nm||"?")}<input type="text" data-name="${i}" value="${esc(nm)}" maxlength="16" placeholder="Joueur ${i+1}" style="margin:0"></div>`).join("")}</div>
  <button class="link" data-a="lrnd">Générer d'autres prénoms</button></div>
  ${setupCard(L.set,L.n,true)}
  <div class="card"><h3>Mode de vote</h3><div class="seg"><button data-a="lvmode" data-v="open" class="${L.vote==="open"?"on":""}">À main levée</button><button data-a="lvmode" data-v="secret" class="${L.vote==="secret"?"on":""}">Secret</button></div></div>
  ${scoresCard(Object.entries(L.scores).filter(([n])=>L.names.slice(0,L.n).includes(n)).sort((a,b)=>b[1]-a[1]))}
  ${Object.keys(L.scores).length?'<p class="center"><button class="link" data-a="lreset">Remettre les scores à zéro</button></p>':""}
  <div class="dock"><button class="btn red" data-a="lstart">Lancer la manche</button></div>`;
 }
 const g=LG,u=g.ui;
 const quit=`<button class="icon-btn" data-a="lquit" aria-label="Abandonner">${ui.confirm==="lquit"?'<span style="font-size:11px;font-weight:700">Sûr ?</span>':I.close}</button>`;
 const passScr=(id,title,btnA,btnTxt,extra)=>`${top(quit,title)}<div class="pass">${av(ln(id),"lg")}<p class="small" style="margin:16px 0 0">Passe le téléphone à</p><div class="who fit">${esc(ln(id))}</div><p class="small">${extra||"Les autres ne regardent pas l'écran."}</p></div><div class="dock"><button class="btn" data-a="${btnA}">${btnTxt}</button></div>`;
 const pid=i=>g.players[i].id;
 if(u.ph==="pass")return passScr(pid(u.di),`Distribution ${u.di+1} / ${g.players.length}`,"lshow",`Je suis ${esc(ln(pid(u.di)))}, voir mon mot`);
 if(u.ph==="show")return `${top(quit,`Distribution ${u.di+1} / ${g.players.length}`)}${secretCard(E.card(g,pid(u.di)))}<div class="dock"><button class="btn" data-a="lhide">C'est mémorisé, cacher</button></div>`;
 const title=`Tour ${g.round}`,pill=`<span class="pill"><b>${E.alive(g).length}</b> en lice</span>`;
 if(u.ph==="peekc")return `${top(iconBtn("lpeekx","back","Retour"),"Revoir son mot")}<h2>Qui a oublié son mot ?</h2><div class="pick" style="margin-top:14px">${E.alive(g).map(id=>`<button data-a="lpeekp" data-v="${id}">${av(ln(id))}<span class="nm">${esc(ln(id))}</span></button>`).join("")}</div>`;
 if(u.ph==="peekp")return passScr(u.pk,"Revoir son mot","lpeeks",`Je suis ${esc(ln(u.pk))}, voir mon mot`);
 if(u.ph==="peeks")return `${top("","Revoir son mot")}${secretCard(E.card(g,u.pk))}<div class="dock"><button class="btn" data-a="lpeekx">Cacher et reprendre</button></div>`;
 if(u.ph==="spass"){const id=u.sq[u.si];return passScr(id,`Phase secrète ${u.si+1} / ${u.sq.length}`,"lsshow",`Je suis ${esc(ln(id))}, regarder`,"Tout le monde passe par cet écran, même sans pouvoir. Personne ne regarde.")}
 if(u.ph==="sshow"){
  const id=u.sq[u.si],p=E.P(g,id);let body="";
  if(p.swNew)body+=`<div class="banner b-double">${ICON.double}<div class="big fit c-double">Agent double</div><p class="small" style="margin:8px 0 0">Tu changes de camp : tu joues maintenant pour les Undercover. Leur mot est « ${esc(g.uc)} ».</p></div>`;
  if(p.det&&!p.detUsed){
   if(u.detRes)body+=`<div class="card center"><h3>Résultat</h3><p style="margin:0"><b>${esc(u.detRes.n)}</b> ${u.detRes.civ?'<b class="c-civ">est Civil</b>':'<b class="c-uc">n\'est pas Civil</b>'}.</p></div>`;
   else body+=`<div class="card"><h3>Détective : qui veux-tu vérifier ?</h3><p class="small">Une seule fois dans la partie. Tu peux aussi garder ton pouvoir pour plus tard.</p><div class="pick">${E.alive(g).filter(x=>x!==id).map(x=>`<button data-a="ldet" data-v="${x}">${av(ln(x))}<span class="nm">${esc(ln(x))}</span></button>`).join("")}</div></div>`;
  }
  if(!body)body=`<div class="card center" style="padding:30px 16px"><h3>Rien pour toi</h3><p class="small" style="margin:0">Fais semblant de réfléchir un instant, puis continue.</p></div>`;
  return `${top("",`Phase secrète ${u.si+1} / ${u.sq.length}`)}${body}<div class="dock"><button class="btn" data-a="lsnext">${p.det&&!p.detUsed&&!u.detRes?"Garder mon pouvoir":"Cacher et continuer"}</button></div>`;
 }
 if(u.ph==="discuss")return `${top(quit,title,pill)}<h2>À vous de débattre</h2><p class="mute">Qui semble avoir un mot différent ? Discutez, puis passez au vote.</p><div class="card">${lHistory(false,true)}</div><p class="center"><button class="link" data-a="lpeek">Quelqu'un a oublié son mot ?</button></p><div class="dock"><button class="btn red" data-a="ltovote">Passer au vote</button></div>`;
 if(u.ph==="vpass"){const v=u.voters[u.vi];return passScr(v,`Vote secret ${u.vi+1} / ${u.voters.length}`,"lvpass",`Je suis ${esc(ln(v))}, voter`,"Personne d'autre ne regarde.")}
 if(u.ph==="vpick"){const v=u.voters[u.vi];return `${top(quit,`Vote secret ${u.vi+1} / ${u.voters.length}`)}<h2>${esc(ln(v))}, qui élimines-tu ?</h2><div class="pick" style="margin-top:14px">${g.cands.filter(i=>i!==v).map(i=>`<button class="${u.sel===i?"sel":""}" data-a="lsel" data-v="${i}">${av(ln(i))}<span class="nm">${esc(ln(i))}</span></button>`).join("")}</div><div class="dock"><button class="btn red" data-a="lcast" ${u.sel==null?"disabled":""}>Valider mon vote</button></div>`}
 if(u.ph==="vopen")return `${top(quit,title,pill)}${g.msg?`<div class="status">${esc(g.msg)}</div>`:""}<h2>${g.tie?"Revote entre ex aequo":"Vote à main levée"}</h2><p class="mute">Comptez les mains, puis touchez le joueur qui a le plus de voix.</p>
  <div class="pick">${g.cands.map(i=>`<button class="${u.sel===i?"sel":""}" data-a="lsel" data-v="${i}">${av(ln(i))}<span class="nm">${esc(ln(i))}</span></button>`).join("")}</div>
  <div class="dock"><button class="btn red" data-a="lelim" ${u.sel==null?"disabled":""}>${u.sel==null?"Choisis un joueur":"Éliminer "+esc(ln(u.sel))}</button>${g.tie?"":'<button class="btn ghost" data-a="lnoelim">Égalité : personne ne sort</button>'}</div>`;
 if(g.ph==="talk"){
  const t=g.tours[g.tours.length-1],cur=E.cur(g),mute=g.mute===cur;
  return `${top(quit,title,pill)}${g.msg?`<div class="status">${esc(g.msg)}</div>`:""}${infoStrip(g,ln)}<div class="card speaker">${chronoHtml(g.dl)}${av(ln(cur),"lg")}<div class="who fit">${esc(ln(cur))}</div><div class="now">${mute?"est muet : mime ton indice, sans parler":"donne un mot ou une courte expression, à voix haute"}</div>
   <div style="margin-top:14px">${field("lclue","Noter l'indice (facultatif)",'maxlength="30"')}</div><button class="btn" data-a="lclue">Indice donné</button>${g.taboo?'<button class="btn ghost" data-a="ltaboo">A dit un mot interdit</button>':""}</div>
  <div class="card"><h3>Ordre de parole</h3><ul class="plist">${g.order.map((i,k)=>{const it=t.it.find(x=>x[0]===i);return `<li class="${k===g.si?"cur":""}">${av(ln(i))}<span class="nm">${k+1}. ${esc(ln(i))}</span><span class="clue">${it?esc(it[1]):""}</span></li>`}).join("")}</ul>${lHistory(true)}</div>
  <p class="center"><button class="link" data-a="lpeek">Quelqu'un a oublié son mot ?</button></p>`;
 }
 if(g.ph==="reveal"){
  const wq=g.guessQ[0];let extra;
  if(wq)extra=`<div class="card"><h3>Dernière chance, ${esc(ln(wq))}</h3><p class="small">Mr. White, quel est le mot des Civils ? Accents et majuscules ignorés.</p>${field("lguess","Ta proposition",'maxlength="30"')}<button class="btn red" data-a="lguess">Valider</button></div>`;
  else extra=(g.lastGuess?`<div class="status">« ${esc(g.lastGuess.t)} » : raté !</div>`:"")+`<div class="dock"><button class="btn" data-a="lcont">Continuer</button></div>`;
  return `${top(quit,title,pill)}${g.msg?`<div class="status">${esc(g.msg)}</div>`:""}${revealBlock(deadView(g),ln)}${tallyCard(g.tally,ln)}${extra}`;
 }
 if(g.ph==="end"){
  const scores=g.players.map(p=>[p.n,L.scores[p.n]||0]).sort((a,b)=>b[1]-a[1]);
  return `${top(iconBtn("lsetup","back","Réglages"),"Fin de manche")}${endBlock({win:g.win,winnerName:g.winner?ln(g.winner):"",guess:g.winner?E.P(g,g.winner).guess:"",words:[g.civ,g.uc],players:endPlayers(g),scores})}<div class="dock"><button class="btn red" data-a="lagain">Nouvelle manche</button><button class="btn ghost" data-a="lsetup">Modifier joueurs et options</button></div>`;
 }
 return "";
}
function lHistory(skipLast,full){const t=skipLast?LG.tours.slice(0,-1):LG.tours;if(!t.length||!t.some(x=>x.it.length))return full?'<p class="small">Aucun indice noté.</p>':"";return t.map(tt=>`<p class="small" style="margin:10px 0 0"><b style="color:var(--ink)">Tour ${tt.r}</b> : ${tt.it.map(([i,x])=>esc(ln(i))+(x?" « "+esc(x)+" »":"")).join(", ")}</p>`).join("")}

/* ================= MODE MULTI ================= */
const NET={peer:null,conns:{},conn:null,code:"",isHost:false,status:"",lastSent:{}};
let H=null,INP={},ST=null,NAME=ls.get("uc_name")||"",retryT=null,STrecv=0;
try{const h=JSON.parse(ls.get("uc_host"));if(h&&h.code&&Date.now()-(h.ts||0)<6*3600e3&&h.v===2)H=h}catch(e){}
function online(){const s=new Set([CID]);for(const c in NET.conns)if(NET.conns[c].open)s.add(c);return s}
function newHost(code){return{v:2,code,ph:"lobby",set:DEF_SET(),seen:[CID],nm:{},sc:{},used:[],msg:"",g:null}}
function lobbyList(){const on=online();return H.seen.filter(c=>on.has(c)&&INP[c]&&INP[c].nm)}
const G=()=>H&&H.g;
const keyOf=(g,kind)=>g.gid+"-"+g.round+"-"+(kind==="c"?g.si:kind==="v"?"v"+g.vn:kind==="g"?"g"+(g.guessQ[0]||""):"");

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
   if(!resumed&&H.ph==="lobby"&&!H.g){p.destroy();H=null;startHost(genCode());return}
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
 if(m.t==="act"&&conn.cid&&["clue","vote","guess","det"].includes(m.f)&&m.v&&typeof m.v==="object"){
  INP[conn.cid]=INP[conn.cid]||{};
  INP[conn.cid][m.f]={k:String(m.v.k||"").slice(0,60),t:clean(m.v.t,30),to:String(m.v.to||"").slice(0,24)};
  hostProcess();
 }
}
function hStart(){
 const list=lobbyList().slice(0,MAXP);
 if(list.length<4){H.msg="Il faut au moins 4 joueurs connectés.";return}
 const names=[];
 const pl=list.map(c=>{let b=clean(INP[c].nm)||"Joueur",x=b,k=2;while(names.includes(x))x=b+" "+(k++);names.push(x);H.nm[c]=x;return{id:c,n:x}});
 for(const c in INP){delete INP[c].clue;delete INP[c].vote;delete INP[c].guess;delete INP[c].det}
 const g=E.create(H.set,pl,H.used);g.gid=rid();H.g=g;H.msg="";H.ph="game";
 hRound();
}
function hSetDl(){const g=G();g.dl=g.set.chrono&&g.ph==="talk"?Date.now()+g.set.chrono*1000:0}
function hRound(){E.round(G());hSetDl()}
function hAfterTour(){const g=G();E.vote(g,E.alive(g),0)}
function hEndScores(){const g=G();g.players.forEach(p=>{H.sc[p.id]=(H.sc[p.id]||0)+(g.pts[p.id]||0)})}
function hostProcess(force){
 if(!NET.isHost||!H)return;
 for(const c in INP)if(INP[c].nm&&!H.seen.includes(c))H.seen.push(c);
 const g=G();
 if(H.ph==="game"&&g){
  if(g.ph==="talk"){const cur=E.cur(g),p=INP[cur];if(p&&p.clue&&p.clue.k===keyOf(g,"c")){const done=E.clue(g,cur,clean(p.clue.t,30)||"(à l'oral)");if(done)hAfterTour();else hSetDl()}}
  if(g.ph==="talk"||g.ph==="vote"){for(const p of g.players){const d=INP[p.id]&&INP[p.id].det;if(d&&d.k===g.gid&&p.det&&!p.detUsed)E.detect(g,p.id,d.to)}}
  if(g.ph==="vote"){const k=keyOf(g,"v");E.alive(g).forEach(c=>{const p=INP[c];if(p&&p.vote&&p.vote.k===k&&g.cands.includes(p.vote.to)&&p.vote.to!==c)g.votes[c]=p.vote.to});
   if(E.alive(g).every(c=>g.votes[c])){const r=E.tally(g,g.votes);if(r==="end")hEndScores()}}
  if(g.ph==="reveal"&&g.guessQ.length){const w=g.guessQ[0],p=INP[w];if(p&&p.guess&&p.guess.k===keyOf(g,"g")){const ok=E.guess(g,w,clean(p.guess.t,30));if(ok)hEndScores()}}
 }
 publish(force);
}
function pubFor(cid){
 const h=H,on=online(),s={ph:h.ph,code:h.code,msg:h.msg||"",set:h.set,host:CID,on:[...on]};
 s.sc=Object.keys(h.sc).map(c=>[h.nm[c]||"?",h.sc[c]]).sort((a,b)=>b[1]-a[1]);
 if(h.ph==="lobby"){s.lob=lobbyList().map(c=>[c,clean(INP[c].nm)]);return s}
 const g=h.g;
 s.gph=g.ph;s.round=g.round;s.msg=g.msg||"";
 s.pl=g.players.map(p=>[p.id,p.n,p.a?1:0,(!p.a||g.ph==="end")?E.shown(p):""]);
 const me=E.P(g,cid);
 if(me&&g.ph!=="end"){s.card=E.card(g,cid);if(me.det&&!me.detUsed&&me.a&&(g.ph==="talk"||g.ph==="vote"))s.detCan=g.gid}
 s.order=g.order;s.si=g.si;s.ck=keyOf(g,"c");s.tours=g.tours;s.mute=g.mute;s.taboo=g.taboo;
 if(g.ph==="talk"&&g.dl)s.rem=Math.max(0,g.dl-Date.now());
 if(g.ph==="vote"){s.cands=g.cands;s.voted=Object.keys(g.votes);s.vk=keyOf(g,"v");s.tie=g.tie}
 if(g.ph==="reveal"){s.dead=deadView(g);s.gq=g.guessQ[0]||null;s.gk=keyOf(g,"g");s.tally=g.tally;s.lg=g.lastGuess||null}
 if(g.ph==="end"){s.end={win:g.win,winnerName:g.winner?E.name(g,g.winner):"",guess:g.winner?E.P(g,g.winner).guess:"",words:[g.civ,g.uc],players:endPlayers(g,cid),scores:null}}
 return s;
}
function publish(force){
 if(!H)return;H.ts=Date.now();ls.set("uc_host",JSON.stringify(H));
 for(const c in NET.conns){const conn=NET.conns[c];if(!conn.open)continue;const s=pubFor(c);delete s.rem;const j=JSON.stringify(s);if(force||j!==NET.lastSent[c]){NET.lastSent[c]=j;s.rem=pubFor(c).rem;try{conn.send({t:"st",st:s})}catch(e){}}}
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
 c.on("data",m=>{if(m&&m.t==="st"&&m.st&&typeof m.st==="object"){ST=m.st;STrecv=Date.now();NET.status="";render()}});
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
function mDl(st){if(!st.rem&&st.rem!==0)return 0;if(NET.isHost&&G())return G().dl||0;return STrecv+st.rem}
function mDet(st){
 if(!st.detCan)return"";
 if(ui.detOpen)return `<div class="card"><h3>Détective : qui veux-tu vérifier ?</h3><p class="small">Une seule fois dans la partie. Le résultat s'affiche sur ta carte, toi seul le vois.</p><div class="pick">${st.pl.filter(p=>p[2]&&p[0]!==CID).map(p=>`<button data-a="mdet" data-v="${esc(p[0])}">${av(p[1])}<span class="nm">${esc(p[1])}</span></button>`).join("")}</div><button class="btn ghost" data-a="mdetx">Plus tard</button></div>`;
 return `<button class="btn ghost" data-a="mdeto" style="margin-bottom:14px">Utiliser mon pouvoir de Détective</button>`;
}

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
 const head=top(quit,`Partie <b style="color:var(--gold)">${esc(st.code)}</b>${st.round&&st.ph!=="lobby"&&st.gph!=="end"?" · Tour "+st.round:""}`,right)+status;
 if(st.ph==="lobby"){
  const list=st.lob||[],n=list.length,mods=activeMods(st.set);
  return `${head}<div class="card codebox"><div class="small">Code de la partie</div><div class="codebig">${esc(st.code)}</div><div class="small">Les autres joueurs l'entrent dans « Rejoindre une partie ».</div></div>
  <div class="card"><h3>Joueurs (${n} / ${MAXP})</h3><ul class="plist">${list.map(([c,nm])=>`<li>${av(nm,"",on.has(c))}<span class="nm">${esc(nm)}${c===CID?" (toi)":""}</span>${c===st.host?'<span class="tag bg-white">Hôte</span>':""}</li>`).join("")}</ul></div>
  ${NET.isHost?setupCard(H.set,Math.max(4,n),true)+`<div class="dock"><button class="btn red" data-a="mstart" ${n<4?"disabled":""}>${n<4?`Encore ${4-n} joueur${4-n>1?"s":""} minimum`:"Lancer la manche"}</button></div>`
   :`<div class="card center"><div class="spin"></div><p class="mute" style="margin:0">En attente du lancement par l'hôte…</p><p class="small" style="margin:8px 0 0">${st.set.uc} Undercover${st.set.white?", "+st.set.white+" Mr. White":""}${mods.length?" · "+mods.map(esc).join(", "):""}</p></div>`}
  ${msg}${scoresCard(st.sc)}`;
 }
 if(!st.pl.some(p=>p[0]===CID))return `${head}<div class="card center"><div class="spin"></div><p>Une manche est en cours.</p><p class="small">Tu joueras à la prochaine. Reste sur cet écran.</p></div>`;
 const hostBtn=(btns)=>NET.isHost?`<div class="hostbox"><div class="small">Contrôle de l'hôte</div>${btns}</div>`:"";
 const word=st.card?secretCard(st.card,!ui.showWord,"mword")+'<div style="height:14px"></div>':"";
 const meAlive=(st.pl.find(p=>p[0]===CID)||[])[2]===1;
 const nOf=c=>nameOf(st,c);
 if(st.gph==="talk"){
  const cur=st.order[st.si],t=st.tours[st.tours.length-1],me=cur===CID,mute=st.mute===cur;
  const box=me&&!ui.sent[st.ck]
   ?`<div class="card speaker">${chronoHtml(mDl(st))}${av(nOf(CID),"lg")}<div class="who">À toi !</div><div class="now">${mute?"Tu es muet : mime ton indice, puis note-le.":"Dis ton indice à voix haute, puis note-le pour tout le monde."}</div><div style="margin-top:14px">${field("mclue","Ton indice",'maxlength="30"')}</div><button class="btn red" data-a="mclue">Valider mon indice</button></div>`
   :`<div class="card speaker">${chronoHtml(mDl(st))}${av(nOf(cur),"lg",on.has(cur))}<div class="now" style="margin-top:12px">Au tour de</div><div class="who fit">${esc(nOf(cur))}</div>${mute?'<div class="now">est muet : il mime son indice</div>':""}${on.has(cur)?"":'<div class="err">Ce joueur semble déconnecté.</div>'}</div>`;
  return `${head}${word}${mDet(st)}${msg}${infoStrip(st,nOf)}${box}
  <div class="card"><h3>Ordre de parole</h3><ul class="plist">${st.order.map((c,k)=>{const it=t.it.find(x=>x[0]===c);return `<li class="${k===st.si?"cur":""}">${av(nOf(c),"",on.has(c))}<span class="nm">${k+1}. ${esc(nOf(c))}${c===CID?" (toi)":""}</span><span class="clue">${it?esc(it[1]):""}</span></li>`}).join("")}</ul>${mHistory(st,true)}</div>
  ${hostBtn(`<button class="btn ghost" data-a="mskip">Passer ${esc(nOf(cur))}</button>${st.taboo?`<button class="btn ghost" data-a="mtaboo">${esc(nOf(cur))} a dit un mot interdit</button>`:""}`)}`;
 }
 if(st.gph==="vote"){
  const my=ui.myVote&&ui.myVote.k===st.vk?ui.myVote.to:null,alive=st.pl.filter(p=>p[2]),voted=new Set(st.voted);
  const box=meAlive
   ?`<div class="card"><h2>${st.tie?"Revote entre ex aequo":"Qui élimines-tu ?"}</h2><p class="small">Débattez à voix haute, puis votez. Ton vote est secret et modifiable jusqu'au dernier votant.</p>
    <div class="pick">${st.cands.filter(c=>c!==CID).map(c=>`<button class="${my===c?"sel":""}" data-a="mvote" data-v="${esc(c)}">${av(nOf(c))}<span class="nm">${esc(nOf(c))}</span></button>`).join("")}</div>
    ${my?`<p class="small center" style="margin:12px 0 0">Vote envoyé pour ${esc(nOf(my))}.</p>`:""}</div>`
   :`<div class="card center"><p class="mute" style="margin:0">Tu es éliminé(e). Regarde les autres voter.</p></div>`;
  return `${head}${word}${mDet(st)}${msg}${box}
  <div class="card"><h3>Votes : ${voted.size} / ${alive.length}</h3><ul class="plist">${alive.map(p=>`<li>${av(p[1],"",on.has(p[0]))}<span class="nm">${esc(p[1])}</span><span class="small">${voted.has(p[0])?"a voté":"réfléchit…"}</span></li>`).join("")}</ul></div>
  <div class="card"><h3>Indices</h3>${mHistory(st)}</div>
  ${hostBtn(`<button class="btn ghost" data-a="mclose" ${voted.size?"":"disabled"}>Clore le vote maintenant</button>`)}`;
 }
 if(st.gph==="reveal"){
  let extra="";
  if(st.gq){extra=st.gq===CID
    ?(ui.sent[st.gk]?`<div class="card center"><div class="spin"></div><p class="mute" style="margin:0">Proposition envoyée…</p></div>`
      :`<div class="card"><h3>Dernière chance, Mr. White</h3><p class="small">Quel est le mot des Civils ? Accents et majuscules ignorés.</p>${field("mguess","Ta proposition",'maxlength="30"')}<button class="btn red" data-a="mguess">Valider</button></div>`)
    :`<div class="card center"><div class="spin"></div><p class="mute" style="margin:0">${esc(nOf(st.gq))} (Mr. White) cherche le mot des Civils…</p></div>`}
  else if(st.lg)extra=`<div class="status">« ${esc(st.lg.t)} » : raté !</div>`;
  return `${head}${msg}${revealBlock(st.dead||[],nOf,CID)}${tallyCard(st.tally,nOf)}${extra}
  ${st.gq?"":(NET.isHost?'<div class="dock"><button class="btn" data-a="mcont">Continuer</button></div>':'<p class="small center">L\'hôte va passer à la suite.</p>')}`;
 }
 if(st.gph==="end"){
  const e=Object.assign({},st.end,{scores:st.sc});
  return `${head}${endBlock(e)}${NET.isHost?`<div class="dock"><button class="btn red" data-a="magain">Nouvelle manche</button><button class="btn ghost" data-a="mlobby">Retour au salon</button></div>`:'<p class="small center">L\'hôte peut lancer une nouvelle manche.</p>'}`;
 }
 return head;
}

/* ================= Actions ================= */
const editSet=fn=>{if(MODE==="local"){fn(L.set);normSet(L.set,L.n);lsave()}else if(NET.isHost&&H){fn(H.set);normSet(H.set,Math.max(4,lobbyList().length));hostProcess(true)}};
const tog=k=>()=>editSet(s=>{s[k]=!s[k]});
const A={
 home:()=>{MODE="home"},goLocal:()=>{MODE="local"},goMulti:()=>{MODE="multi"},goRules:()=>{MODE="rules"},
 install:async()=>{if(!installEvt)return;installEvt.prompt();try{await installEvt.userChoice}catch(e){}installEvt=null},
 uc:v=>editSet(s=>{s.uc+=v==="+"?1:-1}),
 wh:v=>editSet(s=>{s.white+=v==="+"?1:-1}),
 ucKnow:tog("ucKnow"),det:tog("det"),jester:tog("jester"),lovers:tog("lovers"),dbl:tog("dbl"),mute:tog("mute"),taboo:tog("taboo"),teams:tog("teams"),fast:tog("fast"),
 chrono:v=>editSet(s=>{s.chrono=+v}),
 drink:v=>editSet(s=>{s.drink=+v}),
 sub:v=>editSet(s=>{fixSubs(s);if(s.subs.includes(v)){if(s.subs.length>1)s.subs=s.subs.filter(x=>x!==v)}else if(SUBS.includes(v))s.subs.push(v)}),
 theme:v=>editSet(s=>{fixSubs(s);const ts=themeSubs(v);if(!ts.length)return;const all=ts.every(id=>s.subs.includes(id));if(all){const rest=s.subs.filter(id=>!ts.includes(id));if(rest.length)s.subs=rest}else s.subs=[...new Set([...s.subs,...ts])]}),
 allsubs:()=>editSet(s=>{fixSubs(s);s.subs=s.subs.length===SUBS.length?[SUBS[0]]:SUBS.slice()}),
 variant:v=>editSet(s=>{s.variant=v}),
 /* local */
 lnum:v=>{L.n+=v==="+"?1:-1;if(v==="+"&&L.n===7&&L.set.uc===1)L.set.uc=2;if(v==="-"&&L.n===6&&L.set.uc===2)L.set.uc=1;lClamp();lsave()},
 lrnd:()=>{L.names=shuffle(NAME_POOL).slice(0,MAXP);lsave()},
 lvmode:v=>{L.vote=v;lsave()},
 lreset:()=>{L.scores={};lsave()},
 lstart:()=>lStart(),lagain:()=>lStart(),
 lsetup:()=>{LG=null},
 lquit:()=>{if(ui.confirm==="lquit"){ui.confirm="";LG=null}else{ui.confirm="lquit";return "keep"}},
 lshow:()=>{LG.ui.ph="show"},
 lhide:()=>{LG.ui.di++;if(LG.ui.di<LG.players.length)LG.ui.ph="pass";else lRound()},
 lclue:()=>{const done=E.clue(LG,E.cur(LG),clean(ui.d.lclue,30));ui.d.lclue="";if(done)lAfterTour();else lSetTalk()},
 ltaboo:()=>{E.tabooHit(LG);LG.ui.ph="game"},
 lpeek:()=>{LG.ui.back=LG.ui.ph;LG.ui.ph="peekc"},lpeekp:v=>{LG.ui.pk=v;LG.ui.ph="peekp"},lpeeks:()=>{LG.ui.ph="peeks"},
 lpeekx:()=>{LG.ui.ph=LG.ui.back;if(LG.ui.ph==="game"&&LG.ph==="talk")lSetTalk()},
 lsshow:()=>{LG.ui.ph="sshow";LG.ui.detRes=null},
 ldet:v=>{const id=LG.ui.sq[LG.ui.si];const p=E.P(LG,id);const r=E.detect(LG,id,v);if(r){LG.ui.detRes=r;p.detUsed=false;LG.ui.detPending=id}},
 lsnext:()=>{const u=LG.ui,id=u.sq[u.si],p=E.P(LG,id);if(u.detPending===id){p.detUsed=true;u.detPending=null}if(p.swNew)p.swNew=false;u.detRes=null;u.si++;if(u.si>=u.sq.length)u.ph="discuss";else u.ph="spass"},
 ltovote:()=>lVote(E.alive(LG),0),
 lsel:v=>{LG.ui.sel=v},
 lelim:()=>{if(LG.ui.sel==null)return;const votes={x:LG.ui.sel};lTallyRes(E.tally(LG,votes));if(LG.ph==="end")lEnd()},
 lnoelim:()=>{LG.tie=1;const r=E.tally(LG,{});LG.after="round";LG.dead=[];LG.guessQ=[];LG.tally=null;LG.ph="reveal";LG.msg="Égalité : personne n'est éliminé ce tour.";if(LG.set.fast){E.end(LG,"imp");lEnd()}LG.ui.ph="game"},
 lvpass:()=>{LG.ui.sel=null;LG.ui.ph="vpick"},
 lcast:()=>{const u=LG.ui;if(u.sel==null)return;u.tal[u.voters[u.vi]]=u.sel;u.vi++;u.sel=null;if(u.vi<u.voters.length){u.ph="vpass";return}lTallyRes(E.tally(LG,u.tal));if(LG.ph==="end")lEnd()},
 lguess:()=>{const t=clean(ui.d.lguess,30);if(!t)return;ui.d.lguess="";if(E.guess(LG,LG.guessQ[0],t))lEnd()},
 lcont:()=>{LG.lastGuess=null;lCont()},
 /* multi */
 mcreate:()=>{const n=clean(ui.d.mname);if(!n){ui.err="Entre ton prénom.";return}NAME=n;ls.set("uc_name",n);ui.err="";H=null;startHost(genCode())},
 mresume:()=>{const n=clean(ui.d.mname);if(n){NAME=n;ls.set("uc_name",n)}NAME=NAME||"Hôte";ui.err="";startHost(H.code,true)},
 mjoin:()=>{const n=clean(ui.d.mname),c=String(ui.d.mcode||"").toUpperCase().replace(/[^A-Z]/g,"");if(!n){ui.err="Entre ton prénom.";return}if(c.length!==4){ui.err="Le code fait 4 lettres.";return}NAME=n;ls.set("uc_name",n);ui.err="";startClient(c)},
 mquit:()=>{if(ui.confirm==="mquit"){ui.confirm="";leaveMulti()}else{ui.confirm="mquit";return "keep"}},
 mword:()=>{ui.showWord=!ui.showWord},
 mdeto:()=>{ui.detOpen=true},mdetx:()=>{ui.detOpen=false},
 mdet:v=>{const st=curState();if(!st||!st.detCan)return;ui.detOpen=false;ui.showWord=true;send("det",{k:st.detCan,to:v})},
 mstart:()=>{if(NET.isHost){hStart();hostProcess(true)}},
 magain:()=>{if(NET.isHost){hStart();hostProcess(true)}},
 mlobby:()=>{if(NET.isHost){H.ph="lobby";H.msg="";H.g=null;hostProcess(true)}},
 mclue:()=>{const st=curState();if(!st)return;const t=clean(ui.d.mclue,30);ui.d.mclue="";ui.sent[st.ck]=1;send("clue",{k:st.ck,t:t||"(à l'oral)"})},
 mskip:()=>{const g=G();if(NET.isHost&&g&&g.ph==="talk"){const done=E.clue(g,E.cur(g),"(passé)");if(done)hAfterTour();else hSetDl();hostProcess(true)}},
 mtaboo:()=>{const g=G();if(NET.isHost&&g&&g.ph==="talk"){E.tabooHit(g);hostProcess(true)}},
 mvote:v=>{const st=curState();if(!st)return;ui.myVote={k:st.vk,to:v};send("vote",{k:st.vk,to:v})},
 mclose:()=>{const g=G();if(NET.isHost&&g&&g.ph==="vote"){const r=E.tally(g,g.votes);if(r==="end")hEndScores();hostProcess(true)}},
 mguess:()=>{const st=curState();if(!st)return;const t=clean(ui.d.mguess,30);if(!t)return;ui.d.mguess="";ui.sent[st.gk]=1;send("guess",{k:st.gk,t})},
 mcont:()=>{const g=G();if(NET.isHost&&g&&g.ph==="reveal"&&!g.guessQ.length){g.lastGuess=null;const r=E.cont(g);if(r==="end")hEndScores();else if(r==="tour")hAfterTour();else hSetDl();hostProcess(true)}}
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

/* ================= Chrono ================= */
setInterval(()=>{
 const now=Date.now();
 document.querySelectorAll("[data-dl]").forEach(el=>{const left=Math.max(0,Math.ceil((+el.dataset.dl-now)/1000));el.textContent=left+" s";el.parentNode.classList.toggle("low",left<=5)});
 if(MODE==="local"&&LG&&LG.ui.ph==="game"&&LG.ph==="talk"&&LG.dl&&now>LG.dl){const done=E.timeout(LG);ui.d.lclue="";if(done)lAfterTour();else lSetTalk();render()}
 const g=G();
 if(MODE==="multi"&&NET.isHost&&g&&H.ph==="game"&&g.ph==="talk"&&g.dl&&now>g.dl){const done=E.timeout(g);if(done)hAfterTour();else hSetDl();hostProcess(true)}
},250);

/* ================= Ajustement des textes ================= */
function fitText(){
 document.querySelectorAll(".fit").forEach(el=>{
  el.style.fontSize="";
  const max=parseFloat(getComputedStyle(el).fontSize)||40;let size=max;
  const w=el.clientWidth;if(!w)return;
  const words=el.textContent.split(/\s+/).filter(Boolean);
  const probe=document.createElement("span");probe.style.cssText="position:absolute;visibility:hidden;white-space:nowrap;font:inherit;letter-spacing:inherit";el.appendChild(probe);
  const widest=()=>{let m=0;for(const wd of words){probe.textContent=wd;m=Math.max(m,probe.offsetWidth)}return m};
  let guard=0;while(size>14&&widest()>w-2&&guard++<40){size=Math.max(14,size*0.92);el.style.fontSize=size+"px"}
  probe.remove();
 });
}
window.addEventListener("resize",()=>fitText());
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>fitText());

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
 const view=MODE+"|"+(MODE==="local"&&LG?LG.ui.ph+LG.ph+(LG.ui.di||0)+(LG.ui.vi||0)+(LG.ui.si||0)+LG.round:"")+(st?st.ph+(st.gph||"")+(st.round||0):"")+(MODE==="multi"&&!NET.peer?"start":"");
 if(view!==lastView){if(MODE==="multi"&&st&&(st.ph==="lobby"||st.gph==="end"))ui.showWord=false;window.scrollTo(0,0);lastView=view}
 $app.innerHTML=html;
 const now=Date.now();document.querySelectorAll("[data-dl]").forEach(el=>{el.textContent=Math.max(0,Math.ceil((+el.dataset.dl-now)/1000))+" s"});
fitText();
 if(fid){const el=document.getElementById(fid);if(el){el.focus();try{el.setSelectionRange(pos,pos)}catch(e){}}}
}
render();
if("serviceWorker" in navigator&&location.protocol==="https:"){
 const had=!!navigator.serviceWorker.controller;let reloaded=false;
 navigator.serviceWorker.addEventListener("controllerchange",()=>{if(had&&!reloaded&&!(NET.peer)&&!LG){reloaded=true;location.reload()}});
 navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(r=>{r.update();document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")r.update()})}).catch(()=>{});
}
})();
