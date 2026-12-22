/* Aufgaben für die Futterküche: Rechnen mit Brüchen, Klasse 6.
   Jede Aufgabe wird neu gewürfelt, nur die Aufgaben aus dem Buch (SEITE) kommen nie vor, damit die Buchseite ein echter Test bleibt.
   Felder einer Aufgabe:
     kind   'bru' Bruch eintippen | 'zahl' Zahl in der Lücke | 'zahlen' mehrere Zahlen | 'mc' Auswahl | 'match' zuordnen | 'karten' Karten einsetzen
     q      Aufgabentext, term  die Rechnung (groß), a  Lösung als gekürzter Bruch [Zähler, Nenner] bzw. Zahl
     steps  Rechenweg, tips  Tipps (einer nach dem anderen)
     fe     typische Fehler: [falsches Ergebnis, Kürzel, Erklärung]
     chk    die Rechnung als Text, nur für die automatische Prüfung
   sp: 'L' = linke Spalte im Buch (Grundlagen), 'R' = rechte Spalte (schwieriger) */
(function(root){
'use strict';
/* ---------- Bruchrechnen ---------- */
const ggt=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t;}return a||1;};
const kgv=(a,b)=>a/ggt(a,b)*b;
const Q=(n,d)=>{if(d===undefined)d=1;if(d<0){n=-n;d=-d;}const t=ggt(n,d);return [n/t,d/t];};
const OP={'+':(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),'-':(x,y)=>Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1]),'*':(x,y)=>Q(x[0]*y[0],x[1]*y[1]),':':(x,y)=>Q(x[0]*y[1],x[1]*y[0])};
const ZE={'+':'+','-':'−','*':'·',':':':'};
const gl=(x,y)=>x[0]*y[1]===y[0]*x[1];
/* ---------- Zufall ---------- */
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const prim=(d,max)=>{const l=[];for(let i=1;i<=max;i++)if(ggt(i,d)===1)l.push(i);return l;};
const echt=d=>pick(prim(d,d-1));                     // Zähler für einen echten, gekürzten Bruch
const unecht=(d,m)=>pick(prim(d,m*d).filter(n=>n>d)); // Zähler für einen Bruch größer als 1
/* ---------- Darstellung ---------- */
const F=(n,d)=>`<span class="fr"><span>${n}</span><span>${d}</span></span>`;
const M=(w,n,d)=>`<span class="gem">${w}${F(n,d)}</span>`;
const roh=(n,d)=>d===1?`${n}`:F(n,d);
const H=x=>roh(x[0],x[1]);
const gemischt=x=>{const w=Math.floor(x[0]/x[1]),r=x[0]%x[1];return r?(w?M(w,r,x[1]):F(r,x[1])):`${w}`;};
const txt=x=>x[1]===1?`${x[0]}`:`${x[0]}/${x[1]}`;
const LK='<span class="leer">□</span>';
const KL=s=>`<span class="kl"><i>(</i>${s}<i>)</i></span>`;   // Klammern so hoch wie die Brüche
function balken(n,d,o){o=o||{};const W=o.w||300,h=o.h||32,g=Math.max(1,Math.ceil(n/d));let s='';
  for(let k=0;k<g;k++)for(let i=0;i<d;i++)s+=`<rect x="${(1+i*W/d).toFixed(1)}" y="${1+k*(h+7)}" width="${(W/d).toFixed(1)}" height="${h}" fill="${k*d+i<n?(o.f||'#e2a83a'):'#fffdf6'}" stroke="#7a5230" stroke-width="${d>16?1:1.6}"/>`;
  return `<svg class="bild" viewBox="0 0 ${W+2} ${g*(h+7)-5}" style="max-width:${W+2}px" role="img" aria-label="${n} von ${d} Teilen gefärbt">${s}</svg>`;}
function rechteck(a,b,c,d){const W=216,h=150,w=W/b,v=h/d;let s='';for(let i=0;i<b;i++)for(let j=0;j<d;j++)s+=`<rect x="${(1+i*w).toFixed(1)}" y="${(1+j*v).toFixed(1)}" width="${w.toFixed(1)}" height="${v.toFixed(1)}" fill="${i<a&&j<c?'#5da544':i<a?'#f6dfae':j<c?'#cfe3f6':'#fffdf6'}" stroke="#7a5230" stroke-width="1.4"/>`;
  return `<svg class="bild" viewBox="0 0 ${W+2} ${h+2}" style="max-width:${W+2}px" role="img" aria-label="Rechteck mit ${b} Spalten und ${d} Zeilen, ${a*c} Felder grün">${s}</svg>`;}

/* ---------- Bausteine für Rechenwege ----------
   Z(Text, Rechnung): die Rechnung steht immer in einer eigenen Zeile. Ein Doppelpunkt vor einer Zahl
   würde sonst wie „geteilt“ aussehen. */
const Z=(t,m)=>`${t}<span class="rz">${m}</span>`;
function kuerz(steps,z,n){const t=ggt(z,n),e=Q(z,n);if(n>1)steps.push(t>1?Z(`Kürzen durch ${t}.`,`${F(z,n)} = ${H(e)}`):'Kürzen geht hier nicht mehr.');gross(steps,e);}
function gross(steps,e){if(e[1]>1&&e[0]>e[1])steps.push(Z('Als gemischte Zahl (beides ist richtig)',`${H(e)} = ${gemischt(e)}`));}
/* ein Rechenschritt in Kurzform: 3/8 − 1/6 = 9/24 − 4/24 = 5/24 */
function rechne(x,op,y){const a=x[0],b=x[1],c=y[0],d=y[1];let z,n,m='';
  if(op==='+'||op==='-'){n=kgv(b,d);const A=a*n/b,C=c*n/d;z=op==='+'?A+C:A-C;if(b!==d)m=` = ${roh(A,n)} ${ZE[op]} ${roh(C,n)}`;}
  else if(op==='*'){z=a*c;n=b*d;}else{z=a*d;n=b*c;m=` = ${H(x)} · ${roh(d,c)}`;}
  const e=Q(z,n);return `${H(x)} ${ZE[op]} ${H(y)}${m} = ${roh(z,n)}${ggt(z,n)>1&&n>1?` = ${H(e)}`:''}`;}
/* fertige Aufgabe: unmögliche „Fehler“ aussortieren */
function auf(t){if(t.fe)t.fe=t.fe.filter(f=>Array.isArray(f[0])?f[0][0]>0&&isFinite(f[0][1])&&f[0][1]>0&&!gl(f[0],t.a):f[0]>0&&f[0]!==t.a);return t;}

/* ================= 1 Kürz-Mühle ================= */
function gKuerz(sp){const R=sp==='R';for(;;){const d=pick(R?[4,5,6,7,8,9,10,11,12,15]:[2,3,4,5,6,7,8,9]),n=echt(d),k=pick(R?[4,6,7,8,9,12,15]:[2,3,4,5,6,10]),N=n*k,D=d*k;
  if(N>(R?130:60)||D>(R?180:80))continue;
  const p=[2,3,5,7].find(x=>k%x===0);
  const tip=N%2===0&&D%2===0?'Beide Zahlen sind gerade. Durch 2 geht also auf jeden Fall.':N%5===0&&D%5===0?'Beide Zahlen enden auf 0 oder 5. Durch 5 geht also auf jeden Fall.':N%3===0&&D%3===0?'Bilde die Quersummen. Beide sind durch 3 teilbar, also geht 3.':'Probiere die 7er-Reihe.';
  return auf({kind:'bru',st:'kuerz',q:'Kürze vollständig.',term:F(N,D),a:[n,d],orig:[N,D],
    steps:[Z(`Beide Zahlen sind durch ${k} teilbar.`,`${N} : ${k} = ${n} und ${D} : ${k} = ${d}`),`${F(N,D)} = <b>${F(n,d)}</b>`].concat(k!==p?[k/p===p?`In kleinen Schritten geht es auch: zweimal durch ${p}.`:`In kleinen Schritten geht es auch: erst durch ${p}, dann durch ${k/p}.`]:[]),
    tips:['Suche eine Zahl, durch die du <b>beide</b> teilen kannst, oben und unten.',tip,`Die größte Zahl, die in beide passt, ist ${k}.`],
    fe:[[Q(n,D),'einseitig','Du hast nur den Zähler geteilt. Beim Kürzen teilst du oben und unten durch dieselbe Zahl.'],[Q(N,d),'einseitig','Du hast nur den Nenner geteilt. Beim Kürzen teilst du oben und unten durch dieselbe Zahl.']],chk:`${N}/${D}`});}}
function gErw(sp){const R=sp==='R',d=pick(R?[4,6,7,8,9,12,15]:[2,3,4,5,6,7]),n=echt(d),k=pick(R?[3,4,5,6,7,8]:[2,3,4,5]),D=d*k;
  return auf({kind:'zahl',st:'kuerz',q:'Erweitere. Welche Zahl gehört in die Lücke?',term:`${F(n,d)} = ${F('§',D)}`,a:n*k,
    steps:[`Aus ${d} wird ${D}, das ist mal ${k}.`,Z(`Also auch den Zähler mal ${k}.`,`${n} · ${k} = <b>${n*k}</b>`)],
    tips:[`Womit musst du ${d} malnehmen, damit ${D} herauskommt?`,`${d} · ${k} = ${D}. Mach mit dem Zähler dasselbe.`],
    fe:[[n+D-d,'erweitern','Du hast plus gerechnet. Erweitern heißt: oben und unten mit derselben Zahl malnehmen.'],[k,'erweitern',`Du hast die Zahl gefunden, mit der du erweiterst. Nimm jetzt noch den Zähler mal ${k}.`],[n,'erweitern','Du hast den Zähler so gelassen. Wenn sich der Nenner ändert, muss sich der Zähler auch ändern.']],chk:`${n}/${d} = X/${D}`});}
function gUnecht(sp){const R=sp==='R',d=pick(R?[3,4,5,6,7,8,9]:[2,3,4,5,6]),w=ri(1,R?8:4),r=echt(d),n=w*d+r;
  return auf({kind:'bru',st:'kuerz',form:'gem',q:'Schreib als gemischte Zahl.',term:F(n,d),a:[n,d],
    steps:[`Wie oft passt die ${d} in die ${n}? ${w}-mal, denn ${w} · ${d} = ${w*d}.`,`Es bleiben ${n} − ${w*d} = ${r} übrig, also ${F(r,d)}.`,`${F(n,d)} = <b>${M(w,r,d)}</b>`],
    tips:[`${F(d,d)} sind ein Ganzes. Wie viele Ganze stecken in ${F(n,d)}?`,`${w} · ${d} = ${w*d}. Wie viel bleibt bis ${n} übrig?`],
    fe:[[Q((w+1)*d+r,d),'umwandeln','Das ist ein Ganzes zu viel.'],[Q((w-1)*d+r,d),'umwandeln','Da passt noch ein Ganzes hinein.']],chk:`${n}/${d}`});}
function gGem(sp){const R=sp==='R',d=pick(R?[4,5,6,7,8,9,10]:[2,3,4,5]),w=ri(1,R?7:4),r=echt(d),n=w*d+r;
  return auf({kind:'bru',st:'kuerz',form:'unecht',q:'Schreib als einen einzigen Bruch (ohne Ganze davor).',term:M(w,r,d),a:[n,d],
    steps:[`${w} ${w===1?'Ganzes ist':'Ganze sind'} ${F(w*d,d)}, denn ${w} · ${d} = ${w*d}.`,Z(`Dazu kommen noch ${F(r,d)}.`,`${w*d} + ${r} = ${n}, also <b>${F(n,d)}</b>`)],
    tips:[`Verwandle zuerst die ${w} in einen Bruch mit dem Nenner ${d}.`,`${w} = ${F(w*d,d)}. Jetzt noch ${F(r,d)} dazu.`],
    fe:[[Q(w+r,d),'umwandeln',`Du hast ${w} und ${r} einfach addiert. Die ${w} ${w===1?'ist ein Ganzes, das sind':'sind Ganze, zusammen'} ${F(w*d,d)}.`],[Q(w*r,d),'umwandeln','Hier wird nicht mit dem Zähler malgenommen, sondern mit dem Nenner. Danach kommt der Zähler dazu.']],chk:`${w}_${r}/${d}`});}
function gBild(){const d=pick([4,5,6,8,9,10,12]),n=ri(1,d-1),s=[Z(`${n} von ${d} gleich großen Teilen sind gefärbt.`,F(n,d))];kuerz(s,n,d);
  return auf({kind:'bru',st:'kuerz',q:'Welcher Bruch ist gefärbt? Kürze, wenn es geht.',term:balken(n,d),a:Q(n,d),steps:s,tips:['Unten steht, wie viele Teile es insgesamt sind. Oben steht, wie viele gefärbt sind.','Zähle nach und schau dann, ob du kürzen kannst.'],
    fe:[[Q(d-n,d),'bild','Das ist der Teil, der nicht gefärbt ist.'],[Q(n,d-n),'bild','Unten steht die Zahl aller Teile, nicht nur der weißen.']],chk:`${n}/${d}`});}

/* ================= 2 Heuwaage: plus und minus ================= */
function addT(a,b,c,d,op,o){o=o||{};const plus=op==='+',k=kgv(b,d),A=a*k/b,C=c*k/d,z=plus?A+C:A-C,w=plus?'addieren':'subtrahieren',steps=(o.vor||[]).slice(),tips=(o.vorT||[]).slice(),x=[a,b],y=[c,d];
  if(b===d){steps.push(`Die Nenner sind gleich, der Nenner bleibt ${b}.`,Z(`Nur die Zähler ${w}.`,`${a} ${ZE[op]} ${c} = ${z}, also ${F(z,b)}`));
    tips.push('Die Nenner sind schon gleich. Welcher Nenner steht dann im Ergebnis?',`Der Nenner bleibt ${b}. Rechne nur ${a} ${ZE[op]} ${c}.`);}
  else{const e=(p,q,P)=>q===k?`${F(p,q)} bleibt`:`${F(p,q)} = ${F(P,k)} (mal ${k/q})`;
    steps.push(`Der gemeinsame Nenner ist ${k}, denn ${k} ist durch ${b} und durch ${d} teilbar.`,Z('Beide Brüche auf diesen Nenner bringen.',`${e(a,b,A)}<br>${e(c,d,C)}`),Z(`Nur die Zähler ${w}.`,`${F(A,k)} ${ZE[op]} ${F(C,k)} = ${F(z,k)}`));
    tips.push(`Die Nenner ${b} und ${d} sind verschieden. Suche die kleinste Zahl, die durch beide teilbar ist.`,`Der gemeinsame Nenner ist ${k}. Erweitere beide Brüche auf ${k}.`,`${F(a,b)} = ${F(A,k)} und ${F(c,d)} = ${F(C,k)}. Jetzt nur noch die Zähler ${w}.`);}
  kuerz(steps,z,k);
  const fe=[];
  if(plus)fe.push([Q(a+c,b+d),'nenner','Du hast auch die Nenner addiert. Der Nenner sagt nur, wie groß die Stücke sind. Zusammengezählt werden nur die Zähler.']);
  else if(b!==d)fe.push([Q(Math.abs(a-c),Math.abs(b-d)),'nenner','Du hast auch die Nenner voneinander abgezogen. Mach die Brüche erst gleichnamig, dann rechnest du nur mit den Zählern.']);
  if(b!==d)[k,b*d].forEach(n=>fe.push([Q(Math.abs(plus?a+c:a-c),n),'zaehler','Du hast die Zähler nicht mit erweitert. Der gemeinsame Nenner passt, aber die Zähler musst du genauso malnehmen.']));
  fe.push([OP[plus?'-':'+'](x,y),'zeichen',`Schau noch einmal auf das Rechenzeichen: Hier steht ${plus?'plus':'minus'}.`],[OP['*'](x,y),'zeichen',`Du hast malgenommen. Hier steht aber ${plus?'plus':'minus'}.`]);
  const bild=k<=20&&A<=k&&C<=k&&z<=k?`<div class="bilder">${balken(A,k,{w:200,h:18})}<b>${ZE[op]}</b>${balken(C,k,{w:200,h:18,f:'#3d8ccf'})}<b>=</b>${balken(z,k,{w:200,h:18,f:'#5da544'})}</div>`:'';
  return auf({kind:'bru',st:'add',q:plus?'Addiere.':'Subtrahiere.',term:`${o.zx||F(a,b)} ${ZE[op]} ${o.zy||F(c,d)}`,a:Q(z,k),steps,tips,fe,bild,chk:`${o.cx||txt(x)} ${op} ${o.cy||txt(y)}`});}
function gAddGleich(op){op=op||pick('+-');for(;;){const d=pick([5,7,8,9,10,11,12]),a=echt(d),c=echt(d);if(op==='-'?a<=c:a+c>=d)continue;return addT(a,d,c,d,op);}}
function paar(P,op,kleiner1){op=op||pick('+-');for(;;){const p=pick(P),s=Math.random()<.5,b=p[s?1:0],d=p[s?0:1],a=echt(b),c=echt(d),v=OP[op]([a,b],[c,d]);if(v[0]<=0||(kleiner1&&v[0]>=v[1]))continue;return addT(a,b,c,d,op);}}
const PV=[[2,4],[2,6],[2,8],[2,10],[3,6],[3,9],[3,12],[4,8],[4,12],[5,10],[5,15],[6,12]],PF=[[2,3],[2,5],[3,4],[3,5],[2,7],[3,7],[4,5],[5,7],[3,8]],PG=[[4,6],[6,8],[6,9],[4,10],[6,10],[8,12],[9,12],[10,15]],PGR=[[12,15],[8,20],[12,18],[10,12],[8,10],[15,20],[12,20],[9,15],[14,21]];
const gAddViel=op=>paar(PV,op,true),gAddFremd=op=>paar(PF,op,true),gAddGem=op=>paar(PG,op,true),gAddGross=op=>paar(PGR,op,false);
function gAddUnecht(){for(;;){const p=pick([[2,5],[3,4],[2,3],[4,5],[2,7],[3,5],[4,6]]),op=pick('+-'),a=unecht(p[0],3),c=pick([echt(p[1]),unecht(p[1],2)]),v=OP[op]([a,p[0]],[c,p[1]]);if(v[0]<=0)continue;return addT(a,p[0],c,p[1],op);}}
function gAddMix(){for(;;){const p=pick(PV.concat(PF.slice(0,5))),op=pick('+-'),w=ri(1,3),n=echt(p[0]),c=echt(p[1]),a=w*p[0]+n;if(OP[op]([a,p[0]],[c,p[1]])[0]<=0)continue;
  return addT(a,p[0],c,p[1],op,{zx:M(w,n,p[0]),cx:`${w}_${n}/${p[0]}`,vor:[Z('Gemischte Zahl umwandeln.',`${M(w,n,p[0])} = ${F(a,p[0])}`)],vorT:[`Verwandle zuerst ${M(w,n,p[0])} in einen Bruch.`]});}}

/* ================= 3 Breitopf: mal ================= */
/* Zähler mal Zähler, Nenner mal Nenner, vorher über Kreuz kürzen */
function malWeg(steps,a,b,c,d){const g1=ggt(a,d),g2=ggt(c,b),A=a/g1,D=d/g1,C=c/g2,B=b/g2;
  if(g1>1||g2>1){const w=[];if(g1>1)w.push(`${a} und ${d} durch ${g1}`);if(g2>1)w.push(`${c} und ${b} durch ${g2}`);
    steps.push(Z(`Vor dem Rechnen über Kreuz kürzen (${w.join(', ')}).`,`${F(`${A} · ${C}`,`${B} · ${D}`)} = ${roh(A*C,B*D)}`));}
  else steps.push(Z('Zähler mal Zähler, Nenner mal Nenner.',`${F(`${a} · ${c}`,`${b} · ${d}`)} = ${roh(a*c,b*d)}`));
  gross(steps,Q(a*c,b*d));return g1>1||g2>1;}
function malT(a,b,c,d,o){o=o||{};const x=[a,b],y=[c,d],ganz=b===1?a:d===1?c:0,br=b===1?y:x,steps=(o.vor||[]).slice(),tips=(o.vorT||[]).slice();
  if(ganz)steps.push(Z(`Schreib die ${ganz} als Bruch. So wird nur der Zähler malgenommen.`,`${ganz} = ${F(ganz,1)}`));
  const vk=steps.length,kr=malWeg(steps,a,b,c,d);
  tips.push(ganz?`Beim Malnehmen mit einer ganzen Zahl ändert sich nur der Zähler. Denk dir die ${ganz} als ${F(ganz,1)}.`:'Beim Malnehmen brauchst du keinen gemeinsamen Nenner. Zähler mal Zähler, Nenner mal Nenner.');
  if(kr)tips.push('Kürze vor dem Rechnen: Hat ein Zähler mit dem anderen Nenner einen gemeinsamen Teiler?',steps[vk]);
  else tips.push(`Oben steht ${a} · ${c}, unten steht ${b} · ${d}.`);
  const fe=[];
  if(ganz)fe.push([br,'beide',`Du hast Zähler und Nenner mal ${ganz} genommen. Damit hast du nur erweitert, der Wert ist gleich geblieben.`],[Q(br[0],br[1]*ganz),'beide',`Du hast den Nenner mal ${ganz} genommen. Dann werden die Stücke kleiner, das wäre geteilt durch ${ganz}.`]);
  else{fe.push([Q(a*d,b*c),'kehrwert','Du hast den Kehrwert benutzt. Den brauchst du nur beim Teilen.'],[Q(b*c,a*d),'kehrwert','Du hast den Kehrwert benutzt. Den brauchst du nur beim Teilen.']);
    if(b===d)fe.push([Q(a*c,b),'nennermal','Du hast den Nenner stehen gelassen. Beim Malnehmen heißt es aber Nenner mal Nenner, auch wenn sie gleich sind.']);
    else{const k=kgv(b,d);fe.push([Q(a*k/b*c*k/d,k),'nennermal','Du hast gleichnamig gemacht und den Nenner stehen gelassen. Das brauchst du nur bei plus und minus. Beim Malnehmen heißt es Nenner mal Nenner.'],[Q(a*c,b+d),'nennermal','Du hast die Nenner addiert. Beim Malnehmen heißt es aber Nenner mal Nenner.']);}}
  fe.push([OP['+'](x,y),'zeichen','Du hast addiert. Hier steht ein Malpunkt.']);
  const bild=!ganz&&a<b&&c<d&&b<=8&&d<=8?`<div class="bilder">${rechteck(a,b,c,d)}<span class="small muted">Gelb: ${F(a,b)} der Spalten, blau: ${F(c,d)} der Zeilen. Grün ist beides zusammen: ${a*c} von ${b*d} Feldern.</span></div>`:'';
  return auf({kind:'bru',st:'mal',q:'Multipliziere. Kürze vollständig.',term:`${o.zx||roh(a,b)} · ${o.zy||roh(c,d)}`,a:Q(a*c,b*d),steps,tips,fe,bild,chk:`${o.cx||txt(x)} * ${o.cy||txt(y)}`});}
function gMal(mitKuerzen){for(;;){const b=ri(2,8),d=ri(2,8),a=echt(b),c=echt(d),k=ggt(a,d)>1||ggt(c,b)>1;if(k!==!!mitKuerzen||(a===1&&c===1&&Math.random()<.7))continue;return malT(a,b,c,d);}}
function gMalGanz(sp){const R=sp==='R';for(;;){const b=R?ri(6,24):ri(4,12),a=echt(b),n=R?ri(3,15):ri(2,8),g=ggt(n,b);if(R&&(g===1||g===b)&&Math.random()<.85)continue;if(a*n/ggt(n,b)>60)continue;return Math.random()<.5?malT(a,b,n,1):malT(n,1,a,b);}}
function gMalKreuz(){for(;;){const p=ri(2,9),q=ri(2,9),a=p*ri(1,3),d=p*ri(1,4),c=q*ri(1,3),b=q*ri(1,4);if(ggt(a,b)>1||ggt(c,d)>1||b<=a||d<=c||Math.max(a,b,c,d)>48||p===q)continue;return malT(a,b,c,d);}}
function gMalUnecht(){for(;;){const p=ri(2,6),q=ri(2,6),a=p*ri(1,4),d=p*ri(1,2),c=q*ri(1,4),b=q*ri(1,2);if(ggt(a,b)>1||ggt(c,d)>1||b<2||d<2||a<=b||a>30||c>30||a*c/(b*d)>12)continue;return malT(a,b,c,d);}}
function gMalMix(){for(;;){const b=pick([2,3,4,5]),w=ri(1,3),n=echt(b),d=pick([3,4,5,6,7,8]),c=echt(d),a=w*b+n;return malT(a,b,c,d,{zx:M(w,n,b),cx:`${w}_${n}/${b}`,vor:[Z('Gemischte Zahl umwandeln.',`${M(w,n,b)} = ${F(a,b)}`)],vorT:[`Verwandle zuerst ${M(w,n,b)} in einen Bruch.`]});}}

/* ================= 4 Futterschüsseln: geteilt ================= */
function divT(a,b,c,d,o){o=o||{};const x=[a,b],y=[c,d],steps=(o.vor||[]).slice(),tips=(o.vorT||[]).slice(),ganz=d===1?c:0;
  if(b===1)steps.push(Z(`Schreib die ${a} als Bruch.`,`${a} = ${F(a,1)}`));
  steps.push(ganz?`${c} ist dasselbe wie ${F(c,1)}. Der Kehrwert davon ist ${F(1,c)}.`:`Bilde den Kehrwert vom zweiten Bruch. Aus ${F(c,d)} wird ${F(d,c)}.`,Z('Jetzt malnehmen.',`${roh(a,b)} · ${F(d,c)}`));
  malWeg(steps,a,b,d,c);
  if(ganz&&a%c===0)steps.push(Z(`Schneller Weg, weil ${a} durch ${c} teilbar ist. Teile nur den Zähler.`,`${a} : ${c} = ${a/c}`));
  tips.push('Durch einen Bruch teilen heißt: mit dem Kehrwert malnehmen. Beim Kehrwert tauschen Zähler und Nenner die Plätze.',ganz?`${c} ist ${F(c,1)}. Der Kehrwert ist ${F(1,c)}.`:Z('Dreh nur den zweiten Bruch um.',F(d,c)),`Rechne ${roh(a,b)} · ${F(d,c)} und kürze.`);
  const fe=[[Q(a*c,b*d),'ohnekehr',ganz?`Du hast mal ${c} gerechnet. Hier wird aber durch ${c} geteilt.`:'Du hast malgenommen, aber vorher den Kehrwert vergessen. Dreh den zweiten Bruch um.'],[Q(b*c,a*d),'falschkehr','Du hast den ersten Bruch umgedreht. Nur der zweite Bruch, durch den geteilt wird, bekommt den Kehrwert.']];
  if(b===d&&!ganz)fe.push([Q(a,b*c),'ohnekehr','Du hast die Zähler geteilt und den Nenner stehen gelassen. Nimm lieber mit dem Kehrwert vom zweiten Bruch mal.']);
  return auf({kind:'bru',st:'div',q:'Dividiere. Kürze vollständig.',term:`${o.zx||roh(a,b)} : ${o.zy||roh(c,d)}`,a:Q(a*d,b*c),steps,tips,fe,chk:`${o.cx||txt(x)} : ${o.cy||txt(y)}`});}
function gDiv(){for(;;){const b=ri(2,8),d=ri(2,8),a=echt(b),c=echt(d),e=Q(a*d,b*c);if((a===c&&b===d)||e[1]===1||e[1]>40||e[0]>40||(a===1&&c===1&&Math.random()<.6))continue;return divT(a,b,c,d);}}
function gDivGanz(art){for(;;){const b=ri(3,13),n=ri(2,12);let a=echt(b);const g=ggt(a,n);if(art==='geht'?!(g===n):art==='teils'?!(g>1&&g<n):g>1)continue;if(n>6&&art!=='teils')continue;return divT(a,b,n,1);}}
function gDivKreuz(){for(;;){const p=ri(2,7),q=ri(2,5),a=p*ri(1,3),c=p*ri(1,3),b=q*ri(1,5),d=q*ri(1,5);if(ggt(a,b)>1||ggt(c,d)>1||b<=a||d<=c||Math.max(b,d)>30||(a===c&&b===d)||Q(a*d,b*c)[1]===1)continue;return divT(a,b,c,d);}}
function gDivMix(){for(;;){const d=pick([2,3,4,5]),w=ri(1,3),n=echt(d),c=w*d+n,vor={zy:M(w,n,d),cy:`${w}_${n}/${d}`,vor:[Z('Gemischte Zahl umwandeln.',`${M(w,n,d)} = ${F(c,d)}`)],vorT:[`Verwandle zuerst ${M(w,n,d)} in einen Bruch.`]};
  const b=Math.random()<.6?1:pick([2,3,4,5,6,8]),a=b===1?ri(2,8):echt(b),e=Q(a*d,b*c);if(!SCHOEN.has(e[1])||e[0]>30)continue;return divT(a,b,c,d,vor);}}
function gDivMix2(){for(;;){const b=pick([2,3,4,5]),w=ri(1,4),n=echt(b),a=w*b+n,d=pick([2,3,4,5,6,8]),c=echt(d),e=Q(a*d,b*c);if(e[0]>40||!SCHOEN.has(e[1]))continue;return divT(a,b,c,d,{zx:M(w,n,b),cx:`${w}_${n}/${b}`,vor:[Z('Gemischte Zahl umwandeln.',`${M(w,n,b)} = ${F(a,b)}`)],vorT:[`Verwandle zuerst ${M(w,n,b)} in einen Bruch.`]});}}

/* ================= Rechenausdrücke als Baum: ['+', links, rechts], Blätter sind Brüche ================= */
const istQ=t=>typeof t[0]==='number',wert=t=>istQ(t)?t:OP[t[0]](wert(t[1]),wert(t[2]));
const strich=t=>!istQ(t)&&'+-'.includes(t[0]),punkt=t=>!istQ(t)&&'*:'.includes(t[0]);
/* (a · b) : (c − d) wird wie im Schulbuch mit beiden Klammern geschrieben, auch wenn die erste nicht nötig wäre */
const klammer=(t,k,rechts)=>strich(k)?punkt(t)||rechts:punkt(k)&&(rechts?punkt(t):t[0]===':'&&k[0]==='*');
function zeig(t){if(istQ(t))return H(t);const k=(e,r)=>klammer(t,e,r)?KL(zeig(e)):zeig(e);return `${k(t[1],false)} ${ZE[t[0]]} ${k(t[2],true)}`;}
function alsText(t){if(istQ(t))return txt(t);const k=(e,r)=>klammer(t,e,r)?`( ${alsText(e)} )`:alsText(e);return `${k(t[1],false)} ${t[0]} ${k(t[2],true)}`;}
function weg(t){const s=[];(function geh(k,v,r){if(istQ(k))return k;const x=geh(k[1],k,false),y=geh(k[2],k,true);
    s.push({art:v?(klammer(v,k,r)?0:punkt(k)&&strich(v)?1:2):3,h:rechne(x,k[0],y),k:`${H(x)} ${ZE[k[0]]} ${H(y)}`});return OP[k[0]](x,y);})(t,null,false);
  return s.map((x,i)=>[x,i]).sort((a,b)=>a[0].art-b[0].art||a[1]-b[1]).map(x=>x[0]);}
const flach=t=>istQ(t)?[t]:[...flach(t[1]),t[0],...flach(t[2])];
const linksrechts=l=>{let v=l[0];for(let i=1;i<l.length;i+=2)v=OP[l[i]](v,l[i+1]);return v;};
const ohneKlammer=l=>{l=l.slice();for(let i=1;i<l.length;)if(l[i]==='*'||l[i]===':')l.splice(i-1,3,OP[l[i]](l[i-1],l[i+1]));else i+=2;return linksrechts(l);};
const ohneKehr=t=>istQ(t)?t:[t[0]===':'?'*':t[0],ohneKehr(t[1]),ohneKehr(t[2])];
function termT(t,o){const s=weg(t),e=wert(t),l=flach(t),fe=[],steps=(o.vor||[]).slice(),tips=(o.vorT||[]).slice();let k=0,p=0;
  s.forEach(x=>{steps.push(Z(x.art===0?(k++?'Dann die zweite Klammer.':'Die Klammer kommt zuerst.'):x.art===1?(p++?'Dann die zweite Punktrechnung.':k?'Dann Punkt vor Strich.':'Punkt vor Strich, also das hier zuerst.'):x.art===3?'Zum Schluss':'Dann',x.h));});gross(steps,e);
  tips.push('Erst die Klammer, dann Punkt (mal und geteilt), dann Strich (plus und minus).',Z('Rechne das hier zuerst.',s[0].k),s[0].h);
  fe.push([ohneKlammer(l),'klammer','Du hast die Klammer übersehen. Sie kommt immer zuerst dran.'],[linksrechts(l),'punkt','Du hast einfach von links nach rechts gerechnet. Es gilt Punkt vor Strich, also erst mal und geteilt, dann plus und minus.']);
  const m=wert(ohneKehr(t));if(l.includes(':'))fe.push([m,'ohnekehr','Du hast beim Teilen den Kehrwert vergessen. Dreh den zweiten Bruch um und nimm dann mal.']);
  return auf({kind:'bru',st:o.st,q:o.q,term:o.ohneTerm?'':zeig(t),a:e,steps,tips,fe,chk:alsText(t)});}
const BR=(ns,extra)=>ns.reduce((l,d)=>l.concat(prim(d,d-1).map(n=>[n,d])),[]).concat(extra||[]);
const POOL={L:BR([2,3,4,5,6,8,10],[[3,2],[3,2],[5,2],[4,3],[5,4]]),R:BR([2,3,4,5,6,7,8,9,10,12,15],[[3,2],[9,4],[7,3],[7,4],[8,5],[5,3],[1,20],[7,20],[9,20],[1,30],[7,30]])};
const GR={L:{hn:24,n:30,z:30,en:20,ez:21},R:{hn:60,n:60,z:60,en:30,ez:40}};
/* übliche Nenner im Ergebnis, damit nicht 6/17 oder 18/19 herauskommt */
const SCHOEN=new Set([1,2,3,4,5,6,7,8,9,10,12,14,15,16,18,20,21,24,25,27,28,30]);
/* passende Zahlen suchen: keine negativen Zwischenergebnisse, keine riesigen Nenner */
function gut(t,G){let ok=true;const e=(function geh(k){if(istQ(k))return k;const x=geh(k[1]),y=geh(k[2]);if(!ok)return [1,1];if(strich(k)&&kgv(x[1],y[1])>G.hn)ok=false;const v=OP[k[0]](x,y);if(v[0]<=0||v[1]>G.n||v[0]>G.z)ok=false;return v;})(t);return ok&&SCHOEN.has(e[1])&&e[1]<=G.en&&e[0]<=G.ez&&e[0]/e[1]<=8;}
function finde(f,n,sp,extra){for(let i=0;i<60000;i++){const x=[];while(x.length<n){const c=pick(POOL[sp]);if(!x.some(y=>gl(y,c)))x.push(c);}const t=f(...x);if(gut(t,GR[sp])&&(!extra||extra(...x))&&!SEITE.has(alsText(t)))return {t,x};}throw new Error('keine passenden Zahlen');}

/* ================= 5 Stall-Regeln: Reihenfolge ================= */
const RE={L:[[3,(a,b,c)=>['-',a,['*',b,c]]],[3,(a,b,c)=>[':',a,['+',b,c]]],[3,(a,b,c)=>['*',['+',a,b],c]],[3,(a,b,c)=>['+',a,['*',b,c]]],[3,(a,b,c)=>['*',['-',a,b],c]],[3,(a,b,c)=>['+',a,[':',b,c]]]],
  R:[[3,(a,b,c)=>[':',['-',a,b],c]],[4,(a,b,c,d)=>['+',['*',a,b],['*',c,d]]],[4,(a,b,c,d)=>['*',['+',a,b],['-',c,d]]],[3,(a,b,c)=>['-',a,[':',b,c]]],[4,(a,b,c,d)=>['-',a,['*',b,['+',c,d]]]],[3,(a,b,c)=>[':',a,['-',b,c]]]]};
const gReihe=(sp,i)=>{const r=RE[sp][i===undefined?ri(0,RE[sp].length-1):i];return termT(finde(r[1],r[0],sp).t,{st:'reihe',q:'Achte auf die Reihenfolge.'});};
function gZuerst(sp){const r=pick(RE[sp].filter(x=>x[0]===3)),t=finde(r[1],3,sp).t,l=flach(t),s=weg(t),falsch=gl(l[0],istQ(t[1])?t[1]:[0,1])?`${H(l[0])} ${ZE[l[1]]} ${H(l[2])}`:`${H(l[2])} ${ZE[l[3]]} ${H(l[4])}`,kl=s[0].art===0;
  return mc('Was rechnest du zuerst?',zeig(t),[s[0].k,falsch,'Die Reihenfolge ist egal.'],[Z(kl?'Die Klammer kommt immer zuerst.':'Es gibt keine Klammer, also Punkt vor Strich.',s[0].h),Z('Dann',s[1].h)],'reihe',['Erst Klammer, dann Punkt, dann Strich.']);}
function mc(q,term,ch,steps,st,tips){const i=shuffle(ch.map((_,k)=>k));return {kind:'mc',st,q,term,choices:i.map(k=>ch[k]),correct:i.indexOf(0),steps,tips:tips||[]};}

/* ================= 6 Mauselöcher: Lücken ================= */
function gLueckeGleich(){const d=pick([5,7,8,9,10,11,12]),op=pick('+-');for(;;){const a=ri(1,d-1),c=ri(1,d-1),e=op==='+'?a+c:a-c;if(e<1||e>d||e===d&&Math.random()<.8)continue;const v=Math.random()<.5,x=v?a:c,un=op==='+'?`${e} − ${v?c:a}`:v?`${e} + ${c}`:`${a} − ${e}`;
  return auf({kind:'zahl',st:'luecke',q:'Welche Zahl gehört in die Lücke?',term:`${F(v?'§':a,d)} ${ZE[op]} ${F(v?c:'§',d)} = ${F(e,d)}`,a:x,
    steps:[Z(`Alle Nenner sind ${d}. Rechne nur mit den Zählern.`,`${v?'□':a} ${ZE[op]} ${v?c:'□'} = ${e}`),Z('Jetzt rückwärts.',`${un} = <b>${x}</b>`)],tips:['Die Nenner sind alle gleich. Schau nur auf die Zähler.',Z('Rechne rückwärts.',`${v?'□':a} ${ZE[op]} ${v?c:'□'} = ${e}`)],
    fe:[[op==='+'?e+(v?c:a):v?Math.abs(e-c):a+e,'umkehr','Rechne rückwärts und setz dein Ergebnis zur Probe ein.']],chk:`${v?'X':a}/${d} ${op} ${v?c:'X'}/${d} = ${e}/${d}`});}}
function gLueckeErw(){for(;;){const p=pick([[2,4],[2,6],[2,8],[2,10],[3,6],[3,9],[3,12],[3,15],[4,8],[4,12],[5,10],[5,15],[6,12]]),b=p[0],d=p[1],k=d/b,a=echt(b),op=pick('+-'),e=ri(1,d-1),x=op==='+'?e-a*k:a*k-e;if(x<1||ggt(e,d)>1||x===a*k)continue;
  return auf({kind:'zahl',st:'luecke',q:'Welche Zahl gehört in die Lücke?',term:`${F(a,b)} ${ZE[op]} ${F('§',d)} = ${F(e,d)}`,a:x,
    steps:[Z(`Erweitere auf den Nenner ${d}.`,`${F(a,b)} = ${F(a*k,d)}`),Z('Jetzt nur die Zähler.',`${a*k} ${ZE[op]} □ = ${e}`),op==='+'?`□ = ${e} − ${a*k} = <b>${x}</b>`:`□ = ${a*k} − ${e} = <b>${x}</b>`],
    tips:[`Mach zuerst alle Nenner gleich. ${F(a,b)} kannst du auf ${d} erweitern.`,Z(`${F(a,b)} = ${F(a*k,d)}, also gilt für die Zähler`,`${a*k} ${ZE[op]} □ = ${e}`)],
    fe:[[Math.abs(e-a),'zaehler',`Du hast mit der ${a} gerechnet. ${F(a,b)} sind aber ${F(a*k,d)}.`],[op==='+'?e+a*k:a*k+e,'umkehr','Rechne rückwärts und setz dein Ergebnis zur Probe ein.']],chk:`${a}/${b} ${op} X/${d} = ${e}/${d}`});}}
function gLueckeMal(){for(;;){const oben=Math.random()<.4,x=ri(2,9),o=ri(oben?2:1,oben?9:5),n=oben?o:x,z=oben?x:o;if(ggt(z,n)>1||(oben&&z>=n))continue;const d=ri(2,7),c=echt(d),R=Q(z*c,n*d);if(R[1]>40||R[1]===1)continue;
  return auf({kind:'zahl',st:'luecke',q:'Welche Zahl gehört in die Lücke?',term:`${oben?F('§',n):F(z,'§')} · ${F(c,d)} = ${H(R)}`,a:x,
    steps:[Z('Rechne rückwärts. Das Gegenteil von mal ist geteilt.',`${oben?F('□',n):F(z,'□')} = ${H(R)} : ${F(c,d)}`),rechne(R,':',[c,d]),`${F(z,n)}, also gehört die <b>${x}</b> in die Lücke.`],
    tips:['Rechne rückwärts. Das Gegenteil von mal ist geteilt.',Z('Rechne',`${H(R)} : ${F(c,d)}`),`Mach die Probe. Setz deine Zahl ein und prüfe, ob ${H(R)} herauskommt.`],
    fe:[],chk:`${oben?'X':z}/${oben?n:'X'} * ${c}/${d} = ${txt(R)}`});}}
function gLueckeGeteilt(){for(;;){const x=ri(2,9),c=ri(1,5),b=ri(2,7),a=echt(b);if(ggt(c,x)>1)continue;const R=Q(a*x,b*c);if(R[1]>30||R[1]===1||R[0]>30)continue;
  return auf({kind:'zahl',st:'luecke',q:'Welche Zahl gehört in die Lücke?',term:`${F(a,b)} : ${F(c,'§')} = ${H(R)}`,a:x,
    steps:[Z(`Geteilt durch ${F(c,'□')} heißt mal Kehrwert.`,`${F(a,b)} · ${roh('□',c)} = ${H(R)}`),Z('Jetzt rückwärts.',`${roh('□',c)} = ${rechne(R,':',[a,b])}`),`${c===1?'':`${F(x,c)}, also gehört`}${c===1?'Also gehört':''} die <b>${x}</b> in die Lücke.`],
    tips:[Z('Schreib zuerst mit dem Kehrwert.',`${F(a,b)} · ${roh('□',c)} = ${H(R)}`),Z('Rechne jetzt rückwärts.',`${H(R)} : ${F(a,b)}`)],
    fe:[],chk:`${a}/${b} : ${c}/X = ${txt(R)}`});}}
const GEG={'+':'minus','-':'plus','*':'geteilt',':':'mal'},UM={'+':'-','-':'+','*':':',':':'*'},WO={'+':'plus','-':'minus','*':'mal',':':'geteilt'};
function gLueckeBruch(op,vorn){op=op||pick('+-*:');if(vorn===undefined)vorn=Math.random()<.5;for(;;){const x=pick(POOL.R),y=pick(POOL.R);if(gl(x,y))continue;const R=vorn?OP[op](x,y):OP[op](y,x);if(R[0]<=0||R[1]>36||R[0]>40||R[1]===1||x[1]>12||y[1]>12||x[0]>12)continue;
  if('+-'.includes(op)&&kgv(R[1],y[1])>36)continue;
  /* vorn: □ op y = R, sonst y op □ = R */
  const gleich=!vorn&&(op==='-'||op===':'),li=gleich?y:R,re=gleich?R:y,uo=gleich?op:UM[op],term=vorn?`${LK} ${ZE[op]} ${H(y)} = ${H(R)}`:`${H(y)} ${ZE[op]} ${LK} = ${H(R)}`;
  const falsch=vorn?OP[op](R,y):gleich?OP[UM[op]](y,R):OP[op](y,R),steps=[Z(gleich?`Gesucht ist der ${op==='-'?'Teil, der abgezogen wird':'Bruch, durch den geteilt wird'}.`:`Rechne rückwärts, aus ${WO[op]} wird ${GEG[op]}.`,`${LK} = ${H(li)} ${ZE[uo]} ${H(re)}`),rechne(li,uo,re)];gross(steps,x);
  return auf({kind:'bru',st:'luecke',q:'Welcher Bruch gehört in die Lücke?',term,vor:LK,a:x,steps,tips:[gleich?Z('Überlege mit einfachen Zahlen. Wie rechnest du hier die Lücke aus?',op==='-'?'8 − □ = 3':'12 : □ = 4'):`Rechne rückwärts. Das Gegenteil von ${WO[op]} ist ${GEG[op]}.`,Z('So rechnest du die Lücke aus.',`${LK} = ${H(li)} ${ZE[uo]} ${H(re)}`)],
    fe:[[[Math.abs(falsch[0]),falsch[1]],'umkehr',gleich?Z('Schau dir das Beispiel mit einfachen Zahlen an.',op==='-'?'8 − □ = 3, also □ = 8 − 3':'12 : □ = 4, also □ = 12 : 4'):`Du musst rückwärts rechnen. Das Gegenteil von ${WO[op]} ist ${GEG[op]}.`]],chk:vorn?`X ${op} ${txt(y)} = ${txt(R)}`:`${txt(y)} ${op} X = ${txt(R)}`});}}

/* ================= 7 Rezeptbuch: Fachwörter und Rechenausdrücke ================= */
const WT={L:[
  [3,(a,b,c)=>[':',['+',a,b],c],(a,b,c)=>`Bilde die <b>Summe</b> aus ${a} und ${b}. <b>Dividiere</b> sie durch ${c}.`,(a,b,c)=>[['+',a,[':',b,c]],[':',['-',a,b],c],['*',['+',a,b],c]]],
  [3,(a,b,c)=>['*',['-',a,b],c],(a,b,c)=>`<b>Multipliziere</b> die <b>Differenz</b> aus ${a} und ${b} mit ${c}.`,(a,b,c)=>[['-',a,['*',b,c]],['*',['+',a,b],c],[':',['-',a,b],c]]],
  [3,(a,b,c)=>[':',['-',a,b],c],(a,b,c)=>`Bilde die <b>Differenz</b> aus ${a} und ${b}. <b>Dividiere</b> sie durch ${c}.`,(a,b,c)=>[['-',a,[':',b,c]],[':',['+',a,b],c],['*',['-',a,b],c]]],
  [3,(a,b,c)=>['*',['+',a,b],c],(a,b,c)=>`<b>Multipliziere</b> die <b>Summe</b> aus ${a} und ${b} mit ${c}.`,(a,b,c)=>[['+',a,['*',b,c]],['*',['-',a,b],c],[':',['+',a,b],c]]],
  [3,(a,b,c)=>['+',['*',a,b],c],(a,b,c)=>`<b>Addiere</b> zum <b>Produkt</b> aus ${a} und ${b} den Bruch ${c}.`,(a,b,c)=>[['*',a,['+',b,c]],['+',[':',a,b],c],['-',['*',a,b],c]]],
  [3,(a,b,c)=>['-',a,['*',b,c]],(a,b,c)=>`<b>Subtrahiere</b> von ${a} das <b>Produkt</b> aus ${b} und ${c}.`,(a,b,c)=>[['-',['*',b,c],a],['*',['-',a,b],c],['-',a,[':',b,c]]]]],
 R:[
  [4,(a,b,c,d)=>['+',[':',a,b],['+',c,d]],(a,b,c,d)=>`<b>Addiere</b> zum <b>Quotienten</b> aus ${a} und ${b} die <b>Summe</b> aus ${c} und ${d}.`,(a,b,c,d)=>[['+',['*',a,b],['+',c,d]],[':',a,['+',b,['+',c,d]]],['-',[':',a,b],['+',c,d]]]],
  [4,(a,b,c,d)=>[':',['*',a,b],['-',c,d]],(a,b,c,d)=>`<b>Dividiere</b> das <b>Produkt</b> aus ${a} und ${b} durch die <b>Differenz</b> aus ${c} und ${d}.`,(a,b,c,d)=>[['-',[':',['*',a,b],c],d],[':',['+',a,b],['-',c,d]],['*',['*',a,b],['-',c,d]]]],
  [4,(a,b,c,d)=>['-',['*',a,b],[':',c,d]],(a,b,c,d)=>`<b>Subtrahiere</b> vom <b>Produkt</b> aus ${a} und ${b} den <b>Quotienten</b> aus ${c} und ${d}.`,(a,b,c,d)=>[['-',[':',c,d],['*',a,b]],['-',['+',a,b],[':',c,d]],['-',['*',a,b],['*',c,d]]]],
  [4,(a,b,c,d)=>['*',['+',a,b],['-',c,d]],(a,b,c,d)=>`<b>Multipliziere</b> die <b>Summe</b> aus ${a} und ${b} mit der <b>Differenz</b> aus ${c} und ${d}.`,(a,b,c,d)=>[['-',['+',a,['*',b,c]],d],['*',['*',a,b],['-',c,d]],[':',['+',a,b],['-',c,d]]]],
  [4,(a,b,c,d)=>[':',['+',a,b],['*',c,d]],(a,b,c,d)=>`<b>Dividiere</b> die <b>Summe</b> aus ${a} und ${b} durch das <b>Produkt</b> aus ${c} und ${d}.`,(a,b,c,d)=>[['+',a,[':',b,['*',c,d]]],['*',['+',a,b],['*',c,d]],[':',['+',a,b],['+',c,d]]]]]};
const wortFinde=(sp,w)=>finde(w[1],w[0],sp,(a,b,c,d)=>a[0]*b[1]>b[0]*a[1]&&(!d||c[0]*d[1]>d[0]*c[1]));
const FACH='Summe = plus, Differenz = minus, Produkt = mal, Quotient = geteilt.';
function gWort(sp,i){const w=i===undefined?pick(WT[sp]):WT[sp][i],f=wortFinde(sp,w);return termT(f.t,{st:'wort',q:`${w[2](...f.x.map(H))}<br><span class="small muted">Schreib den Rechenausdruck auf und berechne ihn.</span>`,ohneTerm:1,vor:[Z('Schreib zuerst den Rechenausdruck auf.',zeig(f.t))],vorT:[FACH,Z('So heißt der Rechenausdruck.',zeig(f.t))]});}
function gWortMc(sp){const w=pick(WT[sp]),f=wortFinde(sp,w);return mc(`Welcher Rechenausdruck passt?<div class="zitat">${w[2](...f.x.map(H))}</div>`,'',[zeig(f.t)].concat(w[3](...f.x).map(zeig)),[FACH,Z('Richtig ist',zeig(f.t))],'wort',[FACH,'Muss eine Klammer gesetzt werden? Was als Erstes gebildet wird, gehört in die Klammer, wenn es plus oder minus ist.']);}
function gFach(){const p=shuffle([['Summe','+','addieren'],['Differenz','−','subtrahieren'],['Produkt','·','multiplizieren'],['Quotient',':','dividieren']]),v=Math.random()<.5,o=['+','−','·',':'];
  return {kind:'match',st:'wort',q:'Welches Rechenzeichen gehört dazu?',term:'',rows:p.map(x=>({l:v?x[0]:x[2],a:o.indexOf(x[1])})),opts:o,steps:['Summe → addieren (+)','Differenz → subtrahieren (−)','Produkt → multiplizieren (·)','Quotient → dividieren (:)'],tips:['„Summe“ kennst du vom Kassenzettel: alles zusammengezählt.']};}
/* möglichst großes oder kleines Ergebnis */
const KT=[['({0} + {1}) · {2}',(a,b,c)=>['*',['+',a,b],c]],['{0} − {1} · {2}',(a,b,c)=>['-',a,['*',b,c]]],['{0} + {1} · {2}',(a,b,c)=>['+',a,['*',b,c]]],['({0} + {1}) : {2}',(a,b,c)=>[':',['+',a,b],c]]];
const PERM=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function gGroesste(sp,i){const S=sp==='R'?[[[2,3],[1,2],[3,4]],[[2,5],[1,2],[3,4]],[[2,3],[3,5],[1,2]],[[5,6],[1,3],[1,2]],[[3,4],[2,3],[1,6]]]:[[[1,2],[1,3],[1,5]],[[1,2],[1,4],[1,5]],[[2,3],[1,2],[1,4]],[[3,4],[1,2],[1,3]],[[1,2],[1,3],[1,6]],[[1,2],[1,4],[1,6]],[[3,4],[1,4],[1,2]]];
  for(;;){const k=shuffle(pick(S)),ti=i===undefined?ri(0,sp==='R'?3:2):i,kt=KT[ti],klein=Math.random()<.25,v=PERM.map(p=>wert(kt[1](k[p[0]],k[p[1]],k[p[2]])));if(v.some(x=>x[0]<=0))continue;
    const cmp=(x,y)=>x[0]*y[1]-y[0]*x[1],best=v.reduce((m,x)=>(klein?cmp(x,m)<0:cmp(x,m)>0)?x:m),verschieden=[];PERM.forEach((p,j)=>{if(!verschieden.some(w=>gl(w.v,v[j])))verschieden.push({p,v:v[j]});});if(verschieden.length<3)continue;
    const n=verschieden.reduce((m,x)=>kgv(m,x.v[1]),1);if(n>120)continue;verschieden.sort((x,y)=>klein?cmp(x.v,y.v):cmp(y.v,x.v));
    return {kind:'karten',st:'wort',klein,q:`Setz die drei Karten so ein, dass ein möglichst <b>${klein?'kleines':'großes'}</b> Ergebnis entsteht.`,term:'',vorl:kt[0],ti,karten:k,a:best,
      steps:[`Es gibt ${['','','','drei','vier','fünf','sechs'][verschieden.length]} verschiedene Ergebnisse. Bring sie zum Vergleichen auf denselben Nenner.`].concat(verschieden.map((x,j)=>`${j?'':'<b>'}${zeig(kt[1](k[x.p[0]],k[x.p[1]],k[x.p[2]]))} = ${H(x.v)}${x.v[1]===n?'':` = ${F(x.v[0]*n/x.v[1],n)}`}${j?'':'</b>'}`)),
      tips:[klein?'Das Ergebnis soll klein werden. Probiere aus, welche Karte an die Stelle mit der größten Wirkung kommt.':ti===0?'Mit der letzten Karte wird alles malgenommen. Welche Karte sollte da stehen?':ti===3?'Durch welche Karte solltest du teilen? Teilen durch eine kleine Zahl macht das Ergebnis groß.':ti===1?'Vorn soll viel stehen, und abgezogen werden soll möglichst wenig.':'Die erste Karte zählt ganz. Die beiden anderen werden malgenommen und dadurch kleiner.','Rechne zwei Möglichkeiten aus und vergleiche.']};}}

/* ================= 8 Futterplan: Sachaufgaben ================= */
const EINH={kg:'Kilogramm',l:'Liter'};
const REZ=[
  {n:'Pony-Müsli',f:4,ein:'Pony',viele:'Ponys',z:[['Äpfel',[3,1],''],['Haferflocken',[3,4],'kg'],['Kleie',[1,2],'kg'],['Leinöl',[1,5],'l'],['warmes Wasser',[3,10],'l']],nL:[6,10,2,12],nR:[3,5,7,9]},
  {n:'Hasen-Salat',f:6,ein:'Hasen',viele:'Hasen',z:[['Möhren',[3,1],''],['Fenchel',[1,4],'kg'],['Gurke',[2,5],'kg'],['Löwenzahn',[3,10],'kg'],['Petersilie',[1,10],'kg']],nL:[12,3,9,15],nR:[4,8,10,14]},
  {n:'Hunde-Kekse',f:4,ein:'Hund',viele:'Hunde',z:[['Eier',[2,1],''],['Haferflocken',[2,5],'kg'],['Quark',[1,4],'kg'],['geriebene Möhren',[3,20],'kg'],['Öl',[1,10],'l']],nL:[6,10,2,8],nR:[3,5,7,14]},
  {n:'Stallfest-Punsch',f:4,ein:'Gast',viele:'Gäste',z:[['Orangen',[2,1],''],['Traubensaft',[3,4],'l'],['Kirschsaft',[3,10],'l'],['Früchtetee',[1,2],'l'],['Holundersirup',[1,20],'l']],nL:[6,10,12,8],nR:[5,7,9,15]}];
function karteRezept(r){return `<div class="rezept"><b>${r.n}</b> <span class="small">für ${r.f} ${r.viele}</span><br>${r.z.map(z=>z[1][1]===1?`${z[1][0]} ${z[0]}`:`${H(z[1])} ${z[2]} ${z[0]}`).join('<br>')}</div>`;}
function gRezept(sp,r,n,i){r=r||pick(REZ);n=n||pick(sp==='R'?r.nR:r.nL);if(i===undefined)i=ri(0,r.z.length-1);const z=r.z[i],f=Q(n,r.f),e=OP['*'](z[1],f),steps=[Z(`Mit welcher Zahl wird aus ${r.f} die ${n}?`,`${n} : ${r.f} = ${F(n,r.f)}${ggt(n,r.f)>1?` = ${H(f)}`:''}`),Z(`Also jede Menge mal ${H(f)}.`,rechne(z[1],'*',f))];gross(steps,e);
  return auf({kind:'bru',st:'sach',q:`${karteRezept(r)}${z[2]?`Wie viel ${EINH[z[2]]}`:'Wie viele'} <b>${z[0]}</b> braucht man für <b>${n} ${r.viele}</b>?`,term:'',einheit:z[2]||z[0],a:e,steps,
    tips:[`Das Rezept reicht für ${r.f} ${r.viele}. Mit welcher Zahl musst du ${r.f} malnehmen, damit ${n} herauskommt?`,Z(`Nimm die Menge mal ${H(f)}, denn`,`${n} : ${r.f} = ${H(f)}`)],
    fe:[[OP['*'](z[1],[n,1]),'rezept',`Du hast mal ${n} gerechnet. Die Menge im Rezept reicht aber schon für ${r.f} ${r.viele}.`],[OP[':'](z[1],f),'rezept',`Genau andersherum. Für ${n} ${r.viele} brauchst du ${n>r.f?'mehr':'weniger'} als für ${r.f}.`],[OP[':'](z[1],[r.f,1]),'rezept',`So viel ist es für eine Portion. Jetzt noch mal ${n}.`],[OP['+'](z[1],[Math.abs(n-r.f),1]),'rezept','Du hast addiert. Beim Umrechnen wird aber jede Menge malgenommen.']],chk:`${txt(z[1])} * ${n}/${r.f}`});}
const VON=[['Im Wasserfass sind','Liter Wasser','Die Kühe trinken','davon. Wie viele Liter trinken sie?','l'],['In der Scheune liegen','Heuballen','Im Winter werden','davon verfüttert. Wie viele Ballen sind das?','Ballen'],['Auf dem Hof leben','Hühner','Heute haben','davon ein Ei gelegt. Wie viele Hühner sind das?','Hühner'],['Der Reitstall hat','Boxen','Gerade sind','davon belegt. Wie viele Boxen sind das?','Boxen']];
function gVon(){const v=pick(VON),b=pick([3,4,5,6,8,10]),a=pick(prim(b,b-1).filter(x=>x>1||b<4)),k=ri(3,12),N=b*k;
  return auf({kind:'bru',st:'sach',q:`${v[0]} <b>${N}</b> ${v[1]}. ${v[2]} ${F(a,b)} ${v[3]}`,term:'',einheit:v[4],a:[a*k,1],steps:[Z('„Von“ bedeutet hier mal.',`${F(a,b)} · ${N}`),Z(`Zuerst ${F(1,b)} davon ausrechnen.`,`${N} : ${b} = ${k}`),Z(`Dann ${F(a,b)}.`,`${a} · ${k} = <b>${a*k}</b>`)],tips:['Das Wort „von“ bedeutet hier mal.',`Rechne zuerst aus, wie viel ${F(1,b)} von ${N} ist.`],
    fe:[[[k,1],'anteil',`Das ist erst ${F(1,b)}. Gesucht sind ${F(a,b)}.`],[[N-a*k,1],'anteil','Das ist der Rest. Gefragt ist der andere Teil.'],[Q(N*b,a),'ohnekehr','Du hast geteilt. „Von“ bedeutet aber mal.']],chk:`${a}/${b} * ${N}`});}
const PASST=[['Die Kiste enthält','kg Körner','Jedes Huhn bekommt','kg. Für wie viele Hühner reicht das?','Hühner'],['Der Eimer enthält','l Milch','Eine Flasche fasst','l. Wie viele Flaschen werden voll?','Flaschen'],['Die Dose enthält','kg Leckerlis','Ein Pony bekommt am Tag','kg. Für wie viele Tage reicht die Dose?','Tage'],['Der Sack enthält','kg Hafer','Ein Pony frisst am Tag','kg. Für wie viele Tage reicht der Sack?','Tage']];
function gPasst(sp){for(;;){const p=pick(sp==='R'?[PASST[0],PASST[1],PASST[3]]:PASST.slice(0,3)),d=pick(sp==='R'?[4,5,6,8,10]:[4,6,8,10,12]),c=sp==='R'?echt(d):1,n=ri(3,sp==='R'?16:10),A=Q(n*c,d);if(c/d>.8||A[1]===1&&sp!=='R'||A[1]===d&&c===1&&Math.random()<.7||A[0]/A[1]>12||(sp!=='R'&&A[0]>A[1]))continue;const anz=A[0]>A[1]?gemischt(A):H(A),ca=A[0]>A[1]&&A[1]>1?`${Math.floor(A[0]/A[1])}_${A[0]%A[1]}/${A[1]}`:txt(A);
  const steps=[Z(`Wie oft passt ${F(c,d)} hinein? Das ist geteilt.`,`${anz} : ${F(c,d)}`)];if(A[0]>A[1]&&A[1]>1)steps.push(Z('Gemischte Zahl umwandeln.',`${anz} = ${H(A)}`));steps.push(rechne(A,':',[c,d]));
  return auf({kind:'bru',st:'sach',q:`${p[0]} ${anz} ${p[1]}. ${p[2]} ${F(c,d)} ${p[3]}`,term:'',einheit:p[4],a:[n,1],steps,tips:['Überlege: Wie oft passt die kleine Menge in die große? Das ist geteilt.',Z('Denk an den Kehrwert und rechne',`${anz} : ${F(c,d)}`)],
    fe:[[OP['*'](A,[c,d]),'ohnekehr','Du hast malgenommen. Hier wird aber geteilt: Wie oft passt die kleine Menge in die große?'],[OP[':']([c,d],A),'falschkehr','Du hast andersherum geteilt. Die große Menge wird durch die kleine geteilt.']],chk:`${ca} : ${c}/${d}`});}}
const REST=[['Pia hat','kg Hafer','Das Pferd frisst','kg. Wie viel Hafer ist noch da?','kg'],['Pia hat','l Milch','Die Kätzchen bekommen','l. Wie viel Milch bleibt übrig?','l']],MEHR=[['Pia mischt','kg Hafer','mit','kg Gerste. Wie viel wiegt die Mischung?','kg'],['Der Wassertrog wird erst zu','gefüllt','Dann kommt noch','dazu. Wie voll ist er jetzt?','']];
function gPlusMinus(){const plus=Math.random()<.5,r=plus?pick(MEHR):pick(REST);for(;;){const p=pick(PV.concat(PF.slice(0,6),PG.slice(0,4))),s=Math.random()<.5,b=p[s?1:0],d=p[s?0:1],a=echt(b),c=echt(d),v=OP[plus?'+':'-']([a,b],[c,d]);if(v[0]<=0||v[0]>=v[1])continue;const t=addT(a,b,c,d,plus?'+':'-');
  t.st='sach';t.q=plus?(r[1]==='gefüllt'?`${r[0]} ${F(a,b)} gefüllt. ${r[2]} ${F(c,d)} ${r[3]}`:`${r[0]} ${F(a,b)} ${r[1]} ${r[2]} ${F(c,d)} ${r[3]}`):`${r[0]} ${F(a,b)} ${r[1]}. ${r[2]} ${F(c,d)} ${r[3]}`;t.term='';t.einheit=r[4];t.steps.unshift(Z(`Das ist eine ${plus?'Plus':'Minus'}-Aufgabe.`,`${F(a,b)} ${plus?'+':'−'} ${F(c,d)}`));t.tips.unshift(plus?'Hier kommt etwas zusammen. Welches Rechenzeichen passt?':'Hier wird etwas weggenommen. Welches Rechenzeichen passt?');return t;}}
function gVerteilen(){for(;;){const b=pick([2,3,4,5,6,8]),a=echt(b),n=ri(2,6),w=pick([['Möhren','Ponys'],['Heu','Schafe'],['Körner','Enten'],['Äpfel','Ziegen']]);if(a===1&&Math.random()<.5)continue;const t=divT(a,b,n,1);t.st='sach';t.q=`${F(a,b)} kg ${w[0]} werden gerecht auf <b>${n} ${w[1]}</b> verteilt. Wie viel Kilogramm bekommt jedes Tier?`;t.term='';t.einheit='kg';t.steps.unshift(Z('Gerecht verteilen heißt teilen.',`${F(a,b)} : ${n}`));t.tips.unshift('Gerecht verteilen heißt teilen.');return t;}}
/* drei Anteile und ein Rest */
const AN=[[[[1,3],[1,4],[1,6]],[12,24,36,48,60]],[[[1,2],[1,5],[1,10]],[40,60,80,100,120]],[[[2,5],[1,4],[1,10]],[40,60,80,100,120]],[[[1,3],[1,5],[1,6]],[60,90,120,150]],[[[3,8],[1,4],[1,6]],[48,72,96,120]],[[[1,2],[1,8],[1,4]],[40,56,64,80,120]],[[[1,4],[2,5],[1,5]],[40,60,80,100]],[[[1,3],[2,9],[1,6]],[54,72,90,108]]];
const AK=[['der Reitkinder',['mit dem Fahrrad','mit dem Bus','mit dem Auto'],'Kinder gehen zu Fuß','kommen',['Fahrrad','Bus','Auto']],['der Tiere auf dem Hof',['Hühner','Schafe','Ziegen'],'Tiere sind Ponys','sind',['Hühner','Schafe','Ziegen']],['der Eier',['auf dem Markt verkauft','im Hofladen verkauft','für Kuchen gebraucht'],'Eier bleiben übrig','werden',['Markt','Hofladen','Kuchen']]];
function gAnteile(){const s=pick(AN),k=pick(AK),p=shuffle(s[0]),T=pick(s[1]),sum=p.reduce((x,y)=>OP['+'](x,y)),r=OP['-']([1,1],sum),rest=T*r[0]/r[1],n=p.reduce((m,x)=>kgv(m,x[1]),1),a=p.map(x=>T*x[0]/x[1]);
  return {kind:'zahlen',st:'sach',q:`${F(p[0][0],p[0][1])} ${k[0]} ${k[3]} ${k[1][0]}, ${F(p[1][0],p[1][1])} ${k[3]} ${k[1][1]} und ${F(p[2][0],p[2][1])} ${k[3]} ${k[1][2]}. Die restlichen <b>${rest}</b> ${k[2]}. Wie viele sind es jeweils?`,term:'',felder:k[4],a,
    steps:[Z('Addiere die drei Anteile.',`${p.map(x=>F(x[0]*n/x[1],n)).join(' + ')} = ${F(sum[0]*n/sum[1],n)}${sum[1]!==n?` = ${H(sum)}`:''}`),Z(`Wie viel fehlt bis zum Ganzen? Das sind die restlichen ${rest}.`,`1 − ${H(sum)} = ${H(r)}`),r[0]===1?Z(`${H(r)} sind ${rest}. Wie viele sind es insgesamt?`,`${r[1]} · ${rest} = ${T}`):Z(`${H(r)} sind ${rest}. Rechne zuerst ${F(1,r[1])} aus, dann das Ganze.`,`${rest} : ${r[0]} = ${rest/r[0]} und ${r[1]} · ${rest/r[0]} = ${T}`),Z('Jetzt jeden Anteil ausrechnen.',p.map((x,i)=>`${H(x)} · ${T} = <b>${a[i]}</b> (${k[4][i]})`).join('<br>'))],
    tips:['Addiere zuerst alle drei Anteile. Wie viel fehlt bis zum Ganzen?',`Der Rest ist ${H(r)}. Das sind genau ${rest}.`,`Insgesamt sind es ${T}. Rechne jetzt jeden Anteil davon aus.`],chk:p.map(x=>`${T} * ${txt(x)}`),chkRest:`1 - ( ${p.map(txt).join(' + ')} ) = ${rest}/${T}`};}

/* ================= Stationen ================= */
/* die Aufgaben aus dem Buch: kommen in der App nicht vor */
const SEITE=new Set(['1/7 + 3/7','4/5 - 3/5','1/10 + 1/5','3/8 - 1/6','4/7 + 2/5','5/9 + 1/6','1/6 * 1/2','1/3 * 5/6','3/4 * 3/5','1/4 : 1/3','2/5 : 1/2','2/3 : 5/7','7/8 - 3/4 * 1/6','3/4 : ( 3/2 + 1/2 )','( 3/10 + 2/5 ) * 5/7','1/7 * 3','2/9 * 4','5/8 * 6','10/13 : 5','3/4 : 2','8/9 : 12','X/9 - 2/9 = 5/9','2/3 : 3/X = 10/9','1/3 + X/12 = 11/12','3/X * 1/3 = 1/4','( 1/3 + 2/5 ) : 4/5','( 5/6 - 1/12 ) * 4/9','7/12 : 14/15','5 * 13/20','3 : 1_2/3','8/27 * 9/16','12/25 : 4/5','5/2 - 2/5','10/3 * 9/5','8/15 + 7/12','15/32 * 16/45','5/6 * X = 1/4','X : 3/8 = 4/3','X + 7/12 = 9/4','8/9 - X = 3/4','2/5 : 4/7 + ( 2/15 + 1/30 )','( 9/4 * 2/3 ) : ( 9/20 - 1/5 )']);
function neu(g,da){for(let i=0;i<200;i++){const t=g();const s=JSON.stringify([t.q,t.term,t.karten||0]);if(SEITE.has(t.chk)||(da&&da.has(s)))continue;if(da)da.add(s);t.g=g;return t;}return g();}
const STATION=[
 {id:'kuerz',name:'Kürz-Mühle',icon:'🌾',topic:'Kürzen, erweitern, gemischte Zahlen',L:[gBild,()=>gKuerz('L'),()=>gErw('L'),()=>gKuerz('L'),()=>gUnecht('L'),()=>gGem('L')],R:[()=>gKuerz('R'),()=>gErw('R'),()=>gKuerz('R'),()=>gUnecht('R'),()=>gGem('R'),()=>gKuerz('R')]},
 {id:'add',name:'Heuwaage',icon:'⚖️',topic:'Brüche addieren und subtrahieren',L:[()=>gAddGleich(),()=>gAddViel(),()=>gAddViel(),()=>gAddFremd(),()=>gAddGem('-'),()=>gAddGem('+')],R:[()=>gAddGem(),()=>gAddGross(),()=>gAddUnecht(),()=>gAddGross(),()=>gAddMix(),()=>gAddUnecht()]},
 {id:'mal',name:'Breitopf',icon:'🍲',topic:'Brüche multiplizieren, vorher kürzen',L:[()=>gMal(false),()=>gMal(false),()=>gMalGanz('L'),()=>gMal(true),()=>gMalGanz('L'),()=>gMal(true)],R:[gMalKreuz,()=>gMalGanz('R'),gMalKreuz,gMalUnecht,()=>gMalGanz('R'),gMalMix]},
 {id:'div',name:'Futterschüsseln',icon:'🥣',topic:'Brüche dividieren mit dem Kehrwert',L:[gDiv,gDiv,()=>gDivGanz('geht'),gDiv,()=>gDivGanz('nicht'),()=>gDivGanz('teils')],R:[gDivKreuz,gDivMix,gDivKreuz,()=>gDivGanz('teils'),gDivMix2,gDivKreuz]},
 {id:'reihe',name:'Stall-Regeln',icon:'🚦',topic:'Klammer vor Punkt vor Strich',L:[()=>gZuerst('L'),()=>gReihe('L',0),()=>gReihe('L',2),()=>gReihe('L',pick([3,5])),()=>gReihe('L',1),()=>gReihe('L',4)],R:[()=>gZuerst('R'),()=>gReihe('R',0),()=>gReihe('R',3),()=>gReihe('R',1),()=>gReihe('R',pick([2,5])),()=>gReihe('R',4)]},
 {id:'luecke',name:'Mauselöcher',icon:'🐭',topic:'Lücken ergänzen, rückwärts rechnen',L:[gLueckeGleich,gLueckeErw,gLueckeGleich,gLueckeMal,gLueckeErw,gLueckeGeteilt],R:[()=>gLueckeBruch('*'),()=>gLueckeBruch(':',true),()=>gLueckeBruch('+'),()=>gLueckeBruch('-',false),()=>gLueckeBruch(pick('*:')),()=>gLueckeBruch(pick('+-'))]},
 {id:'wort',name:'Rezeptbuch',icon:'📖',topic:'Summe, Differenz, Produkt, Quotient und das größte Ergebnis',L:[gFach,()=>gWortMc('L'),()=>gWort('L'),()=>gGroesste('L',0),()=>gWort('L'),()=>gGroesste('L',pick([1,2]))],R:[()=>gWortMc('R'),()=>gWort('L'),()=>gWort('R'),()=>gGroesste('R'),()=>gWortMc('R'),()=>gWort('R')]},
 {id:'sach',name:'Futterplan',icon:'🐴',topic:'Sachaufgaben: Rezepte umrechnen, Anteile und Reste',L:[()=>gRezept('L'),gVon,()=>gRezept('L'),()=>gPasst('L'),gPlusMinus,gVerteilen],R:[gAnteile,()=>gRezept('R'),()=>gPasst('R'),gAnteile,()=>gRezept('R'),gVon]}];
function runde(id,sp){const s=STATION.find(x=>x.id===id),da=new Set();return s[sp].map(g=>neu(g,da));}
function boss(sp){const da=new Set(),g=STATION.map(s=>neu(pick(s[sp].slice(1)),da));['add','div'].forEach(id=>g.push(neu(pick(STATION.find(x=>x.id===id)[sp]),da)));return shuffle(g);}
/* Probearbeit: aufgebaut wie die Seite im Buch. L = linke Spalte, R = rechte Spalte, M = ganze Seite (beide Spalten) */
function probe(sp){const da=new Set(),A=[],n=(nr,titel,l)=>l.forEach((g,i)=>{const t=neu(g,da);delete t.g;t.nr=nr+(l.length>1?' '+'abcdef'[i]+')':'');t.gr=nr;t.titel=titel;A.push(t);}),L=sp==='L';
  if(sp==='M'){
    n(1,'Addieren und subtrahieren',[()=>gAddViel(),()=>gAddFremd('+'),()=>gAddGem('-')]);
    n(2,'Multiplizieren und dividieren',[()=>gMal(true),gDiv,gDiv]);
    n(3,'Reihenfolge',[()=>gReihe('L',pick([0,1,2])),()=>gReihe('R',pick([0,2,4]))]);
    n(4,'Berechnen und kürzen',[()=>gMalGanz('L'),()=>gDivGanz('teils'),gMalKreuz,gDivMix,()=>gAddGross()]);
    n(5,'Lücken ergänzen',[pick([gLueckeErw,gLueckeMal,gLueckeGeteilt]),()=>gLueckeBruch(pick('*:'),true),()=>gLueckeBruch(pick('+-'))]);
    n(6,'Rechenausdruck aufschreiben',[()=>gWort('L'),()=>gWort('R')]);
    n(7,'Größtes Ergebnis',[()=>gGroesste('L')]);
    n(8,'Rezept umrechnen',[()=>gRezept('L')]);
    n(9,'Anteile und Rest',[gAnteile]);
    return A;}
  n(1,'Addieren und subtrahieren',L?[()=>gAddGleich('+'),()=>gAddViel('-'),()=>gAddFremd('+'),()=>gAddGem('-')]:[()=>gAddViel(),()=>gAddFremd(),()=>gAddGem()]);
  n(2,'Multiplizieren und dividieren',L?[()=>gMal(false),()=>gMal(true),gDiv,gDiv]:[()=>gMal(true),gDiv,gDiv]);
  n(3,'Reihenfolge',L?[()=>gReihe('L',0),()=>gReihe('L',pick([1,2]))]:[()=>gReihe('L',1),()=>gReihe('R',0)]);
  n(4,'Berechnen und kürzen',L?[()=>gMalGanz('L'),()=>gDivGanz('geht'),()=>gDivGanz('teils')]:[gDivKreuz,()=>gMalGanz('R'),gDivMix,gMalKreuz,()=>gAddGross()]);
  n(5,'Lücken ergänzen',L?[pick([gLueckeGleich,gLueckeErw]),pick([gLueckeMal,gLueckeGeteilt])]:[()=>gLueckeBruch('*'),()=>gLueckeBruch(':',true),()=>gLueckeBruch(pick('+-'))]);
  n(6,'Rechenausdruck aufschreiben',L?[()=>gWort('L')]:[()=>gWort('R')]);
  if(L){n(7,'Größtes Ergebnis',[()=>gGroesste('L')]);const r=pick(REZ),k=pick(r.nL),z=shuffle([1,2,3,4]);n(8,'Rezept umrechnen',[()=>gRezept('L',r,k,0),()=>gRezept('L',r,k,z[0])]);}
  else n(7,'Anteile und Rest',[gAnteile]);
  return A;}

/* ================= Auswertung =================
   ant: {w,z,n} beim Bruch (Texte, w = Ganze), {x} bei einer Zahl, {x0,x1,x2} bei mehreren, {i} Auswahl, {s:[…]} zuordnen und Karten
   Ergebnis st: 'leer' (es fehlt etwas) | 'nochmal' (Wert stimmt, Form noch nicht) | 'ok' | 'falsch'; teil = Anteil der Punkte in der Probearbeit */
const zif=x=>x===undefined||x===null||x===''?null:+x;
function bewerte(t,ant){
  const leer=msg=>({st:'leer',teil:0,msg}),nochmal=(code,msg)=>({st:'nochmal',teil:.5,code,msg}),ok={st:'ok',teil:1},falsch=(o)=>Object.assign({st:'falsch',teil:0},o||{});
  if(t.kind==='bru'){
    const w=zif(ant.w),z=zif(ant.z),n=zif(ant.n);
    if(w===null&&z===null&&n===null)return leer('Tipp zuerst dein Ergebnis ein.');
    if(n!==null&&z===null)return leer('Da fehlt noch der Zähler.');
    if(n===null&&z!==null&&w!==null)return leer('Da fehlt noch der Nenner.');
    if(n===0)return leer('Der Nenner kann nicht 0 sein.');
    const v=n===null?[z!==null?z:w,1]:[(w||0)*n+z,n],hier=n===null?`${v[0]}`:w?M(w,z,n):F(z,n);
    if(gl(v,t.a)){
      if(t.form==='gem'&&!w)return nochmal('umwandeln','Der Wert stimmt, das ist aber noch keine gemischte Zahl. Schreib die Ganzen in das Feld links.');
      if(w&&n!==null&&z===0)return nochmal('umwandeln','Fast fertig. Den Bruch mit der 0 kannst du weglassen.');
      if(w&&n!==null&&z>=n)return nochmal('umwandeln','Fast fertig. Der Bruch hinter den Ganzen muss kleiner als 1 sein.');
      if(n!==null&&ggt(z,n)>1){const g=ggt(z,n),p=[2,3,5,7,11,13].find(x=>g%x===0);
        return t.orig&&!w&&z===t.orig[0]?nochmal('kuerz','Das ist noch derselbe Bruch wie oben. Teile Zähler und Nenner durch dieselbe Zahl.'):Object.assign(nochmal('kuerz',`Richtig gerechnet: ${hier}. Den Bruch kannst du aber noch kürzen.`),{mehr:`Teile oben und unten durch ${p}.`});}
      return ok;}
    const f=(t.fe||[]).find(f=>gl(f[0],v));if(f)return falsch({code:f[1],msg:f[2]});
    if(v[0]&&gl([v[1],v[0]],t.a))return falsch({code:'kipp',msg:'Zähler und Nenner sind vertauscht. Sonst stimmt alles.'});
    return falsch();}
  if(t.kind==='zahl'){const x=zif(ant.x);if(x===null)return leer('Tipp zuerst eine Zahl ein.');if(x===t.a)return ok;const f=(t.fe||[]).find(f=>f[0]===x);return falsch(f?{code:f[1],msg:f[2]}:null);}
  if(t.kind==='zahlen'){const x=t.a.map((_,i)=>zif(ant['x'+i]));if(x.includes(null))return Object.assign(leer('Fülle alle drei Felder aus.'),{teil:x.filter((v,i)=>v===t.a[i]).length/x.length});
    const r=x.filter((v,i)=>v===t.a[i]).length;if(r===x.length)return ok;return falsch({teil:r/x.length,code:'anteil',msg:r?`${r===1?'Ein Ergebnis stimmt':'Zwei Ergebnisse stimmen'} schon.`:''});}
  if(t.kind==='mc'){if(ant.i===undefined||ant.i===null)return leer('Tippe eine Antwort an.');return ant.i===t.correct?ok:falsch();}
  if(t.kind==='match'){const s=ant.s||[];if(t.rows.some((_,i)=>zif(s[i])===null))return leer('Wähle in jeder Zeile ein Zeichen aus.');const r=t.rows.filter((x,i)=>s[i]===x.a).length;return r===t.rows.length?ok:falsch({teil:r/t.rows.length,code:'fach',msg:`${r} von ${t.rows.length} sind richtig.`});}
  if(t.kind==='karten'){const s=ant.s||[];if([0,1,2].some(i=>zif(s[i])===null))return leer('Setz alle drei Karten ein.');const v=wert(KT[t.ti][1](...s.map(i=>t.karten[i])));return gl(v,t.a)?ok:falsch({code:'karten',msg:`Deine Karten ergeben ${H(v)}. Es geht noch ${t.klein?'kleiner':'größer'}.`});}
  return falsch();}
/* richtige Lösung als Text */
function loesung(t){return t.kind==='bru'?`${t.form==='gem'?gemischt(t.a):H(t.a)}${t.einheit?' '+t.einheit:''}`:t.kind==='zahl'?`${t.a}`:t.kind==='zahlen'?t.a.map((x,i)=>`${t.felder[i]} ${x}`).join(', '):t.kind==='mc'?t.choices[t.correct]:t.kind==='match'?t.rows.map(r=>`${r.l} ${t.opts[r.a]}`).join(', '):`${t.steps[1]}`;}
/* Antwort des Kindes als Text (für die Probearbeit) */
function alsAntwort(t,a){const w=zif(a.w),z=zif(a.z),n=zif(a.n);if(t.kind==='bru')return n!==null&&z!==null?(w?M(w,z,n):F(z,n)):z!==null||w!==null||n!==null?`${[w,z,n].filter(x=>x!==null).join(' ')}`:'';if(t.kind==='zahl')return zif(a.x)===null?'':`${a.x}`;if(t.kind==='zahlen')return t.a.some((_,i)=>zif(a['x'+i])!==null)?t.a.map((_,i)=>`${t.felder[i]} ${zif(a['x'+i])===null?'–':a['x'+i]}`).join(', '):'';
  if(t.kind==='mc')return zif(a.i)===null?'':t.choices[a.i];if(t.kind==='karten')return (a.s||[]).filter(x=>zif(x)!==null).length===3?zeig(KT[t.ti][1](...a.s.map(i=>t.karten[i]))):'';return '';}
const punkte=t=>t.kind==='zahlen'?3:t.kind==='karten'||t.st==='reihe'&&t.kind==='bru'||t.st==='wort'&&t.kind==='bru'?2:1;

/* ================= Regeln (Lernzettel) ================= */
const REGEL={
 kuerz:['Kürzen und erweitern',`<p><b>Kürzen:</b> Zähler und Nenner durch dieselbe Zahl teilen. Der Bruch bleibt gleich groß.</p><p class="bsp">${F(12,18)} = ${F('12 : 6','18 : 6')} = ${F(2,3)}</p>${balken(12,18,{w:240,h:20})}${balken(2,3,{w:240,h:20})}<p class="small">Durch 2 geht es, wenn beide gerade sind. Durch 5, wenn beide auf 0 oder 5 enden. Durch 3, wenn beide Quersummen durch 3 teilbar sind.</p><p><b>Erweitern</b> ist das Gegenteil: oben und unten mit derselben Zahl malnehmen.</p><p><b>Gemischte Zahl:</b> Bei ${F(15,4)} passt die 4 genau 3-mal in die 15, Rest 3.</p><p class="bsp">${F(15,4)} = ${M(3,3,4)}</p>`],
 add:['Plus und minus',`<p><b>Nenner gleich?</b> Dann nur die Zähler rechnen, der Nenner bleibt.</p><p class="bsp">${F(2,9)} + ${F(5,9)} = ${F(7,9)}</p><p><b>Nenner verschieden?</b> Erst einen gemeinsamen Nenner suchen (der kleinste heißt Hauptnenner) und erweitern.</p><p class="bsp">${F(3,4)} − ${F(1,6)} = ${F(9,12)} − ${F(2,12)} = ${F(7,12)}</p><div class="bilder">${balken(9,12,{w:200,h:18})}<b>−</b>${balken(2,12,{w:200,h:18,f:'#3d8ccf'})}<b>=</b>${balken(7,12,{w:200,h:18,f:'#5da544'})}</div><p class="small">Die Nenner werden nie addiert.</p>`],
 mal:['Mal',`<p>Zähler mal Zähler, Nenner mal Nenner. Ein gemeinsamer Nenner ist nicht nötig.</p><p class="bsp">${F(2,3)} · ${F(3,4)} = ${F('2 · 3','3 · 4')} = ${F(6,12)} = ${F(1,2)}</p>${rechteck(2,3,3,4)}<p><b>Schneller:</b> vorher über Kreuz kürzen, dann bleiben die Zahlen klein.</p><p><b>Ganze Zahl:</b> nur der Zähler wird malgenommen.</p><p class="bsp">${F(2,7)} · 3 = ${F('2 · 3',7)} = ${F(6,7)}</p>`],
 div:['Geteilt',`<p>Mit dem <b>Kehrwert</b> malnehmen (heißt auch Kehrbruch): Dreh den <b>zweiten</b> Bruch um, dann rechne mal.</p><p class="bsp">${F(3,5)} : ${F(2,3)} = ${F(3,5)} · ${F(3,2)} = ${F(9,10)}</p><p><b>Durch eine ganze Zahl:</b> 4 ist ${F(4,1)}, der Kehrwert ist ${F(1,4)}.</p><p class="bsp">${F(3,5)} : 4 = ${F(3,5)} · ${F(1,4)} = ${F(3,20)}</p><p class="small">Gemischte Zahlen verwandelst du vorher in einen Bruch.</p>`],
 reihe:['Reihenfolge',`<ol><li><b>Klammer</b></li><li><b>Punkt</b> (mal und geteilt)</li><li><b>Strich</b> (plus und minus)</li></ol><p class="bsp">${F(1,2)} + ${F(1,3)} · ${F(3,4)} = ${F(1,2)} + ${F(1,4)} = ${F(3,4)}</p><p class="bsp">${KL(`${F(1,2)} + ${F(1,3)}`)} · ${F(3,4)} = ${F(5,6)} · ${F(3,4)} = ${F(5,8)}</p><p class="small">Die Klammer verändert das Ergebnis.</p>`],
 luecke:['Lücken',`<p>Rechne <b>rückwärts</b>: Aus plus wird minus, aus mal wird geteilt, und umgekehrt.</p><p class="bsp">${LK} · ${F(2,3)} = ${F(1,2)}</p><p class="bsp">${LK} = ${F(1,2)} : ${F(2,3)} = ${F(1,2)} · ${F(3,2)} = ${F(3,4)}</p><p class="small">Mach immer die Probe: Setz dein Ergebnis ein und rechne nach.</p>`],
 wort:['Fachwörter',`<table class="fach"><tr><td><b>Summe</b></td><td>addieren</td><td>+</td></tr><tr><td><b>Differenz</b></td><td>subtrahieren</td><td>−</td></tr><tr><td><b>Produkt</b></td><td>multiplizieren</td><td>·</td></tr><tr><td><b>Quotient</b></td><td>dividieren</td><td>:</td></tr></table><p>„Multipliziere die Summe aus ${F(1,2)} und ${F(1,3)} mit ${F(3,4)}“ heißt:</p><p class="bsp">${KL(`${F(1,2)} + ${F(1,3)}`)} · ${F(3,4)}</p>`],
 sach:['Sachaufgaben',`<p><b>Rezept umrechnen:</b> Von 4 auf 6 Tiere ist mal ${F(6,4)} = ${F(3,2)}. Jede Menge mal ${F(3,2)}.</p><p><b>„von“</b> heißt mal: ${F(3,4)} von 20 = 15.</p><p><b>„Wie oft passt …?“</b> heißt geteilt.</p><p><b>Anteile und Rest:</b> Anteile addieren, dann schauen, wie viel bis 1 fehlt. Aus dem Rest rechnest du das Ganze aus.</p>`]};
/* Kürzel der typischen Fehler, für das Lernprotokoll */
const FEHL={nenner:'Nenner mit addiert oder abgezogen',zaehler:'beim Erweitern den Zähler vergessen',zeichen:'Rechenzeichen verwechselt',kehrwert:'Kehrwert beim Malnehmen benutzt',ohnekehr:'Kehrwert beim Teilen vergessen',falschkehr:'den falschen Bruch umgedreht',beide:'ganze Zahl falsch malgenommen',nennermal:'beim Malnehmen den Nenner falsch behandelt',einseitig:'nur Zähler oder nur Nenner gekürzt',erweitern:'falsch erweitert',umwandeln:'gemischte Zahl falsch umgewandelt',bild:'Bild falsch abgelesen',klammer:'Klammer übersehen',punkt:'Punkt vor Strich nicht beachtet',umkehr:'bei Lücken nicht rückwärts gerechnet',rezept:'Rezept falsch umgerechnet',anteil:'falschen Anteil ausgerechnet',kuerz:'nicht vollständig gekürzt',kipp:'Zähler und Nenner vertauscht',fach:'Fachwörter verwechselt',karten:'nicht das größte oder kleinste Ergebnis gefunden'};

const API={ggt,kgv,Q,OP,gl,F,M,H,LK,KL,zeig,gemischt,balken,STATION,REGEL,FEHL,KT,runde,boss,probe,neu,wert,shuffle,pick,bewerte,loesung,alsAntwort,punkte,
  _alle:{gBild,gKuerz,gErw,gUnecht,gGem,gAddGleich,gAddViel,gAddFremd,gAddGem,gAddGross,gAddUnecht,gAddMix,gMal,gMalGanz,gMalKreuz,gMalUnecht,gMalMix,gDiv,gDivGanz,gDivKreuz,gDivMix,gDivMix2,gReihe,gZuerst,gLueckeGleich,gLueckeErw,gLueckeMal,gLueckeGeteilt,gLueckeBruch,gWort,gWortMc,gFach,gGroesste,gRezept,gVon,gPasst,gPlusMinus,gVerteilen,gAnteile}};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else root.BRUCH=API;
})(typeof window!=='undefined'?window:this);
