/* Gemeinsames Profil für Pias Tierhof (eigener Speicher, getrennt vom Lern-Hub des Bruders).
   Jede App hat eigene Sterne; belohnt wird mit Coins statt Erfolgen.
   Hier liegen: Name, Lern-Serie, XP, Coins und die Tier-Sammlung vom Tier-Automaten.
   Einbinden mit <script src="../shared/profil.js"></script>, dann window.LernHub nutzen. */
(function(){
  'use strict';
  var KEY = 'piahof_profil_v1';
  /* Letzter Schultag je Klassenstufe (Baden-Württemberg). Ab diesem Tag kann der versteckte Erfolg
     „Klasse X abgeschlossen“ freigeschaltet werden. Für ein neues Schuljahr einfach eine Zeile ergänzen. */
  var SCHULJAHRESENDE = { 6: '2027-07-28' };

  /* ---------- Erledigte Arbeiten: Übungsmodus ohne Belohnung (Schalter im Eltern-Bereich, mit Eltern-PIN) ---------- */
  /* Von Claude eingetragene Sperren, nach Version nummeriert. Jede neue Version wird auf jedem Gerät einmal übernommen;
     danach gilt der Schalter im Eltern-Bereich. Neue Sperre: neue Nummer anhängen, z. B. 2:['bnt']. */
  var SPERR_LISTE = {1:['technik', 'religion', 'geschichte', 'museum']};
  function sperrInit(){ if(!P.gesperrt) P.gesperrt = {}; var v = P.sperrVersion || (P.sperrInit ? 1 : 0), neu = false;
    Object.keys(SPERR_LISTE).map(Number).sort(function(a,b){ return a-b; }).forEach(function(n){ if(n > v){ SPERR_LISTE[n].forEach(function(a){ P.gesperrt[a] = 1; }); v = n; neu = true; } });
    if(neu || !P.sperrInit){ P.sperrVersion = v; P.sperrInit = 1; save(); } }
  function isLocked(app){ sperrInit(); return !!P.gesperrt[app]; }
  function hashPin(pin){ return crypto.subtle.digest('SHA-256', new TextEncoder().encode('lernhub-eltern:' + pin)).then(function(b){ return Array.from(new Uint8Array(b)).map(function(x){ return ('0' + x.toString(16)).slice(-2); }).join(''); }); }
  function lockBanner(app){ if(!isLocked(app) || document.getElementById('lockban')) return;
    var f = function(){ if(document.getElementById('lockban')) return; document.body.insertAdjacentHTML('afterbegin', '<div id="lockban" style="position:sticky;top:0;z-index:60;background:#2b6cb0;color:#fff;padding:8px 12px;font:600 15px system-ui,sans-serif;text-align:center;border-bottom:3px solid #163d66">📘 Übungsmodus: Diese Arbeit ist schon geschrieben. Üben geht weiter, aber hier gibt es keine Coins mehr.</div>'); };
    if(document.body) f(); else document.addEventListener('DOMContentLoaded', f); }
  function def(){ return {name:'', xp:0, xpByApp:{}, streak:{last:'',days:0}, ach:{}, apps:{}, log:[]}; }
  function load(){
    try{ var r = localStorage.getItem(KEY); if(r){ var o = JSON.parse(r); var d = def(); for(var k in o) d[k] = o[k]; if(!d.apps) d.apps = {}; if(!d.log) d.log = []; return d; } }catch(e){}
    return def();
  }
  var P = load();
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(P)); }catch(e){} }
  function day(d){ d = d || new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }

  function appIds(){ return Object.keys(P.apps); }
  function played(){ return appIds().filter(function(id){ return (P.xpByApp[id]||0) > 0; }); }
  function achOf(id){ return Object.keys(P.ach).filter(function(k){ return k.indexOf(id+':') === 0; }).length; }
  function complete(id){ var a = P.apps[id]; return a && a.achTotal > 0 && achOf(id) >= a.achTotal; }
  function appAchCount(){ return Object.keys(P.ach).filter(function(k){ return k.indexOf('hub:') !== 0; }).length; }
  function starsAll(){ return appIds().reduce(function(s,id){ return s + (P.apps[id].stars||0); }, 0); }
  function uniq(arr){ return arr.filter(function(v,i){ return arr.indexOf(v) === i; }); }

  /* ---------- Coins & Tier-Sammlung (statt Erfolgen) ----------
     Coins gibt es in den Lern-Apps (H.addCoins). Im Hub kann Pia damit am Tier-Automaten drehen.
     Fair gebaut: jeder Dreh bringt ein Tier, neue Tiere werden bevorzugt, doppelte geben Coins zurück,
     spätestens nach 25 Drehs ohne Episch/Legendär kommt garantiert eins. Kein echtes Geld, keine Tricks. */
  var SPIN_COST = 50;
  var RAR = { c:{n:'Häufig',p:60,col:'#8a7258',back:15}, r:{n:'Selten',p:28,col:'#3d8ccf',back:20}, e:{n:'Episch',p:10,col:'#9b4fcf',back:30}, l:{n:'Legendär',p:2,col:'#d4911c',back:50}, p:{n:'Hauptpreis',p:0,col:'#222222',back:0} };
  /* Der Panda ist Pias Lieblingstier und der Hauptpreis: Er kommt NICHT aus dem Automaten,
     sondern wird freigeschaltet, wenn sie über alle Ställe zusammen PANDA_GOAL Sterne gesammelt hat. */
  var PANDA_GOAL = 150;
  /* ...und frühestens am letzten Schultag vor den Sommerferien (BW 2027: Ferien ab 29.07.) */
  var PANDA_DATE = '2027-07-28';
  var TIERE = [
    ['huhn','🐔','Huhn','c'],['kueken','🐤','Küken','c'],['hase','🐇','Hase','c'],['hamster','🐹','Hamster','c'],['katze','🐈','Katze','c'],['hund','🐕','Hund','c'],
    ['ente','🦆','Ente','c'],['schaf','🐑','Schaf','c'],['ziege','🐐','Ziege','c'],['schwein','🐖','Schwein','c'],['maus','🐁','Maus','c'],['frosch','🐸','Frosch','c'],
    ['kuh','🐄','Kuh','r'],['pony','🐴','Pony','r'],['esel','🫏','Esel','r'],['lama','🦙','Lama','r'],['pfau','🦚','Pfau','r'],['igel','🦔','Igel','r'],['fuchs','🦊','Fuchs','r'],['eule','🦉','Eule','r'],['schildkroete','🐢','Schildkröte','r'],
    ['pferd','🐎','Pferd','e'],['hirsch','🦌','Hirsch','e'],['waschbaer','🦝','Waschbär','e'],['otter','🦦','Otter','e'],['flamingo','🦩','Flamingo','e'],['papagei','🦜','Papagei','e'],['schwan','🦢','Schwan','e'],
    ['einhorn','🦄','Einhorn','l'],['goldpferd','🐎','Goldenes Pferd','l'],['panda','🐼','Pandi','p']
  ];
  function ensureFarm(){ if(typeof P.coins !== 'number') P.coins = 0; if(!P.tiere) P.tiere = {}; if(typeof P.pity !== 'number') P.pity = 0; if(!P.spins) P.spins = 0; }
  ensureFarm();
  function rollRarity(){
    if(P.pity >= 24) return Math.random() < 0.8 ? 'e' : 'l';
    var x = Math.random()*100, s = 0;
    for(var k in RAR){ s += RAR[k].p; if(x < s) return k; }
    return 'c';
  }
  function spin(){
    ensureFarm();
    if(P.coins < SPIN_COST) return null;
    P.coins -= SPIN_COST; P.spins++;
    var r = rollRarity();
    P.pity = (r === 'e' || r === 'l') ? 0 : P.pity + 1;
    var pool = TIERE.filter(function(t){ return t[3] === r; });
    var fresh = pool.filter(function(t){ return !P.tiere[t[0]]; });
    var src = (fresh.length && Math.random() < 0.75) ? fresh : pool;
    var t = src[Math.floor(Math.random()*src.length)];
    var isNew = !P.tiere[t[0]];
    P.tiere[t[0]] = (P.tiere[t[0]]||0) + 1;
    var back = isNew ? 0 : RAR[r].back; P.coins += back;
    save();
    return {id:t[0], icon:t[1], name:t[2], rar:r, rarName:RAR[r].n, col:RAR[r].col, isNew:isNew, back:back};
  }
  /* Tages-Bonus beim ersten Lernen des Tages, wächst mit der Serie (max. 40) */
  function dailyBonus(){ return Math.min(10 + 5*Math.max(0,P.streak.days-1), 40); }
  function globalList(){ return []; }


  /* ---------- Anti-Farming: abnehmende Belohnung + Bonus für Schwachstellen ----------
     Pro Station und Tag: Runde 1–2 volle Belohnung, Runde 3 halb, Runde 4 ein Viertel, ab Runde 5 ein Zehntel.
     Doppelte Belohnung, solange die Station noch keine 3 Sterne hat oder 5+ Tage nicht geübt wurde. */
  function farmInit(){ var t=day(); if(!P.farm || P.farm.day!==t){ P.farm={day:t,n:{},last:(P.farm&&P.farm.last)||{}}; } }
  function daysBetween(a,b){ return Math.round((new Date(b)-new Date(a))/864e5); }
  function peekMult(app,world,stars){
    farmInit(); var k=app+':'+world, n=P.farm.n[k]||0, last=P.farm.last[k];
    var dim = n<2?1 : n===2?0.5 : n===3?0.25 : 0.1;
    var weak = world!=='boss' && stars<3, stale = !!last && last!==day() && daysBetween(last,day())>=5;
    var bonus = (weak||stale)?2:1, m=dim*bonus;
    var parts=[];
    if(bonus===2) parts.push(weak?'Sterne fehlen noch':'lange nicht geübt');
    if(dim<1) parts.push((n+1)+'. Runde heute hier');
    var f=String(m).replace('.',',');
    var label = m===1 ? '' : (m>1?'🎁 Belohnung ×'+f:'⏬ Belohnung ×'+f)+(parts.length?' ('+parts.join(', ')+')':'');
    return {m:m,n:n,bonus:bonus,dim:dim,label:label};
  }
  function roundMult(app,world,stars){ var r=peekMult(app,world,stars); var k=app+':'+world; P.farm.n[k]=r.n+1; P.farm.last[k]=day(); save(); return r; }

  var listeners = [];
  function emit(ev){ listeners.forEach(function(f){ try{ f(ev); }catch(e){} }); }
  function checkGlobal(){
    var news = [];
    globalList().forEach(function(g){
      var id = 'hub:'+g[0];
      if(!P.ach[id] && g[4]()){ P.ach[id] = {t:Date.now(), app:'hub', icon:g[1], name:g[2], desc:g[3]}; news.push(P.ach[id]); }
    });
    if(news.length){ save(); news.forEach(function(a){ emit({type:'ach', ach:a}); }); }
    return news;
  }

  window.LernHub = {
    get: function(){ return P; },
    on: function(f){ listeners.push(f); },
    globalList: globalList,
    setName: function(n){ P.name = n; save(); },
    /* Jede App meldet sich an: {id, name, icon, fach, klasse, achTotal, maxStars, stars} */
    registerApp: function(info){ try{ lockBanner(info.id); }catch(e){}  var a = P.apps[info.id] || {}; for(var k in info) a[k] = info[k]; P.apps[info.id] = a; save(); checkGlobal(); },
    addXP: function(app, n){ P.xp += n; P.xpByApp[app] = (P.xpByApp[app]||0) + n; save(); checkGlobal(); },
    touchStreak: function(){
      var t = day(); if(P.streak.last === t) return;
      var y = new Date(); y.setDate(y.getDate()-1);
      P.streak.days = (P.streak.last === day(y)) ? P.streak.days + 1 : 1; P.streak.last = t;
      var bonus = dailyBonus(); ensureFarm(); P.coins += bonus; save(); emit({type:'coins', n:bonus, why:'Tages-Bonus (Serie '+P.streak.days+')'});
    },
    has: function(app, id){ return !!P.ach[app+':'+id]; },
    unlock: function(app, id, icon, name, desc){
      var k = app+':'+id; if(P.ach[k]) return false;
      P.ach[k] = {t:Date.now(), app:app, icon:icon, name:name, desc:desc}; save(); checkGlobal(); return true;
    },
    /* Lernprotokoll: eine Zeile pro Runde (auch abgebrochene). Wird nur auf diesem Gerät gespeichert. */
    logRound: function(e){ e.t = Date.now(); P.log.push(e); if(P.log.length > 1500) P.log = P.log.slice(-1500); save(); },
    getLog: function(){ return P.log.slice(); },
    peekMult: peekMult, roundMult: roundMult,
    /* Coins: Apps rufen addCoins(app, n, grund) auf, z. B. pro richtiger Antwort, pro Stern, für App-Ziele */
    addCoins: function(app, n, why){ if(isLocked(app)) return; ensureFarm(); P.coins += n; P.coinsByApp = P.coinsByApp || {}; P.coinsByApp[app] = (P.coinsByApp[app]||0) + n; save(); emit({type:'coins', n:n, why:why||''}); },
    coins: function(){ ensureFarm(); return P.coins; },
    spin: spin, SPIN_COST: SPIN_COST, TIERE: TIERE, RAR: RAR, PANDA_GOAL: PANDA_GOAL, PANDA_DATE: PANDA_DATE, today: day,
    grantPanda: function(){ ensureFarm(); if(P.tiere.panda) return false; P.tiere.panda = 1; P.pandaAt = Date.now(); save(); return true; },
    isLocked: isLocked,
    gesperrt: function(){ sperrInit(); return Object.assign({}, P.gesperrt); },
    setLocked: function(app, on){ sperrInit(); if(on) P.gesperrt[app] = 1; else delete P.gesperrt[app]; save(); },
    hasPin: function(){ return !!P.elternPin; },
    setPin: function(pin){ return hashPin(pin).then(function(h){ P.elternPin = h; save(); }); },
    checkPin: function(pin){ return hashPin(pin).then(function(h){ return h === P.elternPin; }); },
    countApp: achOf,
    checkGlobal: checkGlobal,
    exportData: function(){ return JSON.parse(JSON.stringify(P)); },
    importData: function(o){ var d = def(); for(var k in o) d[k] = o[k]; if(!d.apps) d.apps = {}; P = d; ensureFarm(); save(); },
    reset: function(){ P = def(); ensureFarm(); save(); }
  };
})();
