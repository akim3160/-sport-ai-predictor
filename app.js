// SPORT AI PREDICTOR — moteur statistique local de démonstration.
// Les probabilités utilisent une distribution de Poisson et les moyennes saisies.
// Ce prototype ne récupère pas encore automatiquement les données du monde réel.
const $ = id => document.getElementById(id);
const clamp = (x,a,b) => Math.max(a,Math.min(b,x));
const fact = n => n<=1 ? 1 : n*fact(n-1);
function poisson(k,lambda){return Math.exp(-lambda)*Math.pow(lambda,k)/fact(k)}
function pct(x){return (100*x).toFixed(1)+'%'}
function formScore(s){
  if(!s) return 0;
  const vals=s.toUpperCase().split(/[-,\s]+/).filter(Boolean).slice(0,5);
  if(!vals.length)return 0;
  const pts=vals.reduce((a,v)=>a+(v==='V'||v==='W'?3:v==='N'||v==='D'?1:0),0);
  return (pts/ (vals.length*3)-.5)*.24;
}
function analyze(){
 const home=$('home').value.trim(),away=$('away').value.trim();
 if(!home||!away){alert('Renseigne les deux équipes avant de lancer l’analyse.');return}
 let hGF=Number($('homeGF').value)||1.45,hGA=Number($('homeGA').value)||1.15;
 let aGF=Number($('awayGF').value)||1.25,aGA=Number($('awayGA').value)||1.35;
 // Modèle simple : attaque d'une équipe combinée à la défense adverse.
 let hForm=formScore($('homeForm').value),aForm=formScore($('awayForm').value);
 let lh=clamp(((hGF+aGA)/2)*(1+hForm-aForm*.35)*1.08,.2,3.8);
 let la=clamp(((aGF+hGA)/2)*(1+aForm-hForm*.35)*.94,.2,3.8);
 const hp=Array.from({length:9},(_,i)=>poisson(i,lh));
 const ap=Array.from({length:9},(_,i)=>poisson(i,la));
 let win=0,draw=0,loss=0,btts=0,over={1.5:0,2.5:0,3.5:0},scores=[];
 for(let i=0;i<9;i++)for(let j=0;j<9;j++){
  const p=hp[i]*ap[j]; if(i>j)win+=p;else if(i===j)draw+=p;else loss+=p;
  if(i>0&&j>0)btts+=p;
  if(i+j>1.5)over[1.5]+=p;if(i+j>2.5)over[2.5]+=p;if(i+j>3.5)over[3.5]+=p;
  scores.push({s:`${i} – ${j}`,p});
 }
 scores.sort((a,b)=>b.p-a.p);
 $('matchTitle').textContent=`${home} — ${away}`;
 $('pHome').textContent=pct(win);$('pDraw').textContent=pct(draw);$('pAway').textContent=pct(loss);
 $('scores').innerHTML=scores.slice(0,5).map(x=>`<div class="score-row"><span>Score ${x.s}</span><strong>${pct(x.p)}</strong></div>`).join('');
 $('totals').innerHTML=Object.entries(over).map(([k,v])=>`<div class="market-row"><span>Plus de ${k} buts</span><b>${pct(v)}</b></div><div class="market-row"><span>Moins de ${k} buts</span><b>${pct(1-v)}</b></div>`).join('');
 $('btts').innerHTML=`<div class="market-row"><span>Oui</span><b>${pct(btts)}</b></div><div class="market-row"><span>Non</span><b>${pct(1-btts)}</b></div>`;
 const factors=[];
 factors.push(`Buts attendus estimés : ${home} ${lh.toFixed(2)} · ${away} ${la.toFixed(2)}.`);
 factors.push(`Forme saisie : ${$('homeForm').value||'non renseignée'} / ${$('awayForm').value||'non renseignée'}.`);
 factors.push(`Absences : ${$('absences').value.trim()||'non renseignées'}.`);
 factors.push(`Météo : ${$('weather').value.trim()||'non renseignée'}.`);
 factors.push(`Compositions / contexte : ${$('lineups').value.trim()||'non renseignés'}.`);
 factors.push('Attention : dans cette version, absences, météo et compositions sont signalées mais pas encore pondérées mathématiquement.');
 $('factors').innerHTML=factors.map(x=>`<div class="factor">${escapeHtml(x)}</div>`).join('');
 $('results').classList.remove('hidden');
 $('results').scrollIntoView({behavior:'smooth',block:'start'});
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('analyze').addEventListener('click',analyze);
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
