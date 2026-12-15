const $=s=>document.querySelector(s),KEY='cm30_v2';
const days=[
['Peito, ombros e tríceps',[['Flexão tradicional ou inclinada','Mantenha o corpo alinhado. Use bancada firme para adaptar.','💪'],['Flexão fechada inclinada','Mãos um pouco mais próximas; controle a descida.','🔥'],['Pike push-up adaptada','Quadril elevado e amplitude confortável.','🙆'],['Prancha alta com toque no ombro','Pés afastados, evite girar o quadril.','🧱'],['Isometria de peitoral','Pressione as palmas uma contra a outra.','🤲'],['Flexão excêntrica','Desça lentamente por 3 segundos; adapte o retorno.','💪']]],
['Pernas e glúteos',[['Agachamento com pausa','Desça até amplitude confortável, pause e suba.','🦵'],['Ponte de glúteos','Eleve o quadril sem arquear a lombar.','🌉'],['Sentar e levantar da cadeira','Use cadeira firme; desça lentamente.','🪑'],['Agachamento isométrico na parede','Sustente uma posição confortável.','🧱'],['Abdução de quadril em pé','Segure em apoio e afaste a perna lateralmente.','↔️'],['Extensão de quadril em pé','Leve a perna para trás sem arquear a lombar.','🦵']]],
['Costas, abdômen e estabilidade',[['Bird-dog','Estenda braço e perna opostos sem girar o tronco.','🐕'],['Dead bug adaptado','Alterne braço e perna mantendo controle abdominal.','🔁'],['Prancha lateral com joelhos','Sustente o quadril alinhado; alterne os lados.','🧱'],['Remada isométrica com toalha','Puxe a toalha com tensão moderada e coluna neutra.','🧣'],['Anjo reverso','Deslize os braços na parede sem forçar o pescoço.','🪽'],['Prancha inclinada','Apoie as mãos em bancada firme e alinhe o corpo.','🧱']]],
['Tornozelos, panturrilhas e pés',[['Mobilidade joelho à parede','Leve o joelho à frente sem tirar o calcanhar do chão.','🦶'],['Panturrilha sentado','Eleve os calcanhares e desça lentamente.','🦵'],['Panturrilha em pé','Com apoio, eleve e desça os calcanhares sem dor.','🦶'],['Elevação da ponta dos pés','Calcanhares no chão; eleve a ponta dos pés.','⬆️'],['Equilíbrio com apoio','Fique em um pé com apoio firme; alterne.','⚖️'],['Abrir os dedos dos pés','Abra e relaxe os dedos em superfície segura.','🦶']]],
['Corpo inteiro e condicionamento',[['Agachamento controlado','Amplitude confortável e ritmo contínuo.','🦵'],['Flexão inclinada ou tradicional','Escolha uma versão com técnica estável.','💪'],['Marcha rápida sem salto','Aumente o ritmo sem impacto.','🚶'],['Ponte de glúteos','Suba e desça com controle.','🌉'],['Bird-dog','Estenda membros opostos lentamente.','🐕'],['Boxe no ar','Golpes moderados, sem travar cotovelos.','🥊']]],
['Força geral e resistência',[['Agachamento até a cadeira','Desça em 3 segundos e levante sem impulso.','🪑'],['Flexão com descida lenta','Desça em 3 segundos; use adaptação adequada.','💪'],['Ponte com pausa','Segure 3 segundos no alto.','🌉'],['Prancha inclinada','Abdômen firme e respiração fluida.','🧱'],['Remada isométrica com toalha','Puxe com tensão moderada sem curvar a coluna.','🧣'],['Passo lateral curto','Passos controlados, sem saltos.','↔️']]],
['Recuperação ativa',[['Caminhada leve em casa','Ritmo confortável, sem impacto.','🚶'],['Mobilidade de ombros','Movimentos suaves e sem dor.','🙆'],['Mobilidade de tornozelos','Flexione e estenda sem forçar.','🦶'],['Mobilidade de quadril','Movimentos pequenos e confortáveis.','🔄'],['Respiração e relaxamento','Respire lentamente e solte a tensão.','🌬️']]]
];
let state={completed:[],metrics:[],day:1};try{state={...state,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
let stages=[],idx=0,remaining=0,running=false,interval=null;
const fmt=n=>`${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;
function save(){localStorage.setItem(KEY,JSON.stringify(state));$('#progressbar').style.width=(state.completed.length/30*100)+'%';$('#progresslabel').textContent=`${state.completed.length} de 30 dias concluídos`}
function stop(){running=false;clearInterval(interval);$('#startpause').textContent='▶ Iniciar'}
function build(day){
 const w=Math.ceil(day/7),[title,items]=days[(day-1)%7],warm={name:'Aquecimento ativo',desc:'3 minutos de marcha progressiva e mobilidade de ombros, quadris e tornozelos.',secs:180,emoji:'🔥'},cool={name:'Volta à calma',desc:'3 minutos caminhando devagar e alongando suavemente, sem dor.',secs:180,emoji:'🧘'};
 let main=[];
 if((day-1)%7===6){items.forEach(([name,desc,emoji])=>main.push({name,desc,emoji,secs:120}));}
 else {
  const work=[35,40,45,50][Math.min(w-1,3)],rest=15;
  for(let r=0;r<2;r++)items.forEach(([name,desc,emoji])=>{main.push({name,desc:`${desc} Faça por ${work} segundos com técnica firme.`,emoji,secs:work});main.push({name:'Descanso e transição',desc:`Recupere por ${rest} segundos.`,emoji:'💧',secs:rest})});
 }
 return {title,stages:[warm,...main,cool]};
}
function render(){
 let s=stages[idx];$('#timer').textContent=fmt(remaining);$('#stageinfo').textContent=`Etapa ${idx+1} de ${stages.length}`;$('#exerciseart').textContent=s.emoji;$('#exercisename').textContent=s.name;$('#exercisedesc').textContent=s.desc;$('#stagebar').style.width=(idx/stages.length*100)+'%';
 $('#stagelist').innerHTML=stages.map((x,i)=>`<button class="stage-item ${i===idx?'selected':''}" data-stage="${i}"><span class="emoji">${x.emoji}</span><span><strong>${x.name}</strong><small>${fmt(x.secs)} · ${x.desc}</small></span></button>`).join('');
 document.querySelectorAll('[data-stage]').forEach(b=>b.onclick=()=>{stop();idx=+b.dataset.stage;remaining=stages[idx].secs;render()});
}
function loadDay(d){stop();state.day=d;let p=build(d);stages=p.stages;idx=0;remaining=stages[0].secs;$('#dayselect').value=d;$('#daytitle').textContent=`Dia ${d}`;$('#workoutname').textContent=p.title;$('#daytype').textContent=p.title==='Recuperação ativa'?'RECUPERAÇÃO':'FORÇA';$('#sessionduration').textContent='20 min de sessão';render();calendar();save()}
function advance(){if(idx<stages.length-1){idx++;remaining=stages[idx].secs;render()}else{stop();$('#timer').textContent='00:00';$('#stageinfo').textContent='Treino concluído! Marque o dia como concluído.';$('#stagebar').style.width='100%'}}
function calendar(){$('#calendar').innerHTML=Array.from({length:30},(_,i)=>{let d=i+1,done=state.completed.includes(d),r=(d-1)%7===6;return `<button class="calday ${done?'done':''} ${r?'rest':''} ${d===state.day?'selected':''}" data-day="${d}"><span>${done?'✓':r?'↻':d}</span><small>${done?'feito':r?'leve':'dia'}</small></button>`}).join('');document.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{loadDay(+b.dataset.day);tab('treino')})}
function tab(n){document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===n));document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('active',p.id===n))}
for(let d=1;d<=30;d++)$('#dayselect').add(new Option('Dia '+d,d));
$('#dayselect').onchange=e=>loadDay(+e.target.value);document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>tab(b.dataset.tab));
$('#startpause').onclick=()=>{if(running){stop();return}running=true;$('#startpause').textContent='Ⅱ Pausar';interval=setInterval(()=>{remaining--;if(remaining<=0)advance();else $('#timer').textContent=fmt(remaining)},1000)};
$('#next').onclick=()=>{stop();advance()};$('#restart').onclick=()=>{stop();remaining=stages[idx].secs;render()};
$('#complete').onclick=()=>{if(!state.completed.includes(state.day))state.completed.push(state.day);save();calendar()};
$('#metrics').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);state.metrics.push({date:new Date().toISOString().slice(0,10),weight:f.get('weight'),waist:f.get('waist'),pushups:f.get('pushups'),plank:f.get('plank'),notes:f.get('notes')});save();$('#savemessage').textContent='Registro salvo.';e.target.reset()};
$('#export').onclick=()=>{let a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));a.href=u;a.download='calistenia-militar-30-dados.json';a.click();URL.revokeObjectURL(u)};
$('#clear').onclick=()=>{if(confirm('Apagar os dados deste dispositivo?')){state={completed:[],metrics:[],day:1};loadDay(1)}};
loadDay(Math.min(30,Math.max(1,+state.day||1)));
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));