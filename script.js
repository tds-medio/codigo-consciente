const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];
const get = key => {try{return JSON.parse(localStorage.getItem(key)||'[]')}catch{return []}};
const set = (key,val)=>localStorage.setItem(key,JSON.stringify(val));
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2600)}
function updateCounts(){ $('#surveyCount').textContent=get('ef-surveys').length; $('#suggestionCount').textContent=get('ef-suggestions').length; }
$('#menuToggle').addEventListener('click',()=>{const nav=$('#mainNav');nav.classList.toggle('open');$('#menuToggle').setAttribute('aria-expanded',nav.classList.contains('open'))});
$$('#mainNav a').forEach(a=>a.addEventListener('click',()=>$('#mainNav').classList.remove('open')));
$('#surveyForm').addEventListener('submit',e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget).entries());const rows=get('ef-surveys');rows.push({...data,date:new Date().toISOString()});set('ef-surveys',rows);e.currentTarget.reset();$('#surveyFeedback').textContent='Resposta registrada neste navegador. Obrigado por participar!';updateCounts();toast('Resposta registrada!')});
$('#anonymous').addEventListener('change',e=>{$('#suggestName').disabled=e.target.checked;if(e.target.checked)$('#suggestName').value=''});
$('#suggestMessage').addEventListener('input',e=>$('#charCount').textContent=e.target.value.length);
function renderWall(filter='Todas'){const all=get('ef-suggestions');const list=filter==='Todas'?all:all.filter(x=>x.tema===filter);$('#wallCount').textContent=all.length;$('#suggestionWall').innerHTML=list.length?list.slice().reverse().map(x=>`<article class="suggestion-item"><small>${escapeHtml(x.tema)} · ${escapeHtml(x.tipo)}</small><p>${escapeHtml(x.mensagem)}</p><span class="muted">${x.anonimo?'Comunidade':'Participante'} · ${new Date(x.date).toLocaleDateString('pt-BR')}</span></article>`).join(''):'<p class="muted">Nenhuma contribuição publicada nesta categoria.</p>'}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('#suggestionForm').addEventListener('submit',e=>{e.preventDefault();const anon=$('#anonymous').checked;const message=$('#suggestMessage').value.trim();if(!message)return;const item={nome:anon?'':$('#suggestName').value.trim(),anonimo:anon,vinculo:$('#suggestLink').value,tema:$('#suggestTopic').value,tipo:$('input[name="tipo"]:checked').value,mensagem:message,date:new Date().toISOString()};const all=get('ef-suggestions');all.push(item);set('ef-suggestions',all);e.currentTarget.reset();$('#suggestName').disabled=false;$('#charCount').textContent='0';$('#suggestFeedback').textContent='Contribuição registrada neste navegador. Obrigado por colaborar!';renderWall();updateCounts();toast('Contribuição registrada!')});
$$('.filter').forEach(b=>b.addEventListener('click',()=>{$$('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderWall(b.dataset.filter)}));
const tips={
 casa:[['Pergunte sobre o dia','Mais do que “como foi a prova?”, pergunte: “O que você aprendeu de legal hoje?” ou “Com quem você conversou no recreio?”.'],['Cantinho de estudos','Reserve um horário fixo e um local tranquilo, longe de distrações, para leitura e revisão das tarefas escolares.'],['Valorize o esforço','Celebre cada avanço, a dedicação e a curiosidade, mostrando que errar faz parte do processo de aprender.']],
 escola:[['Participe das reuniões','Compareça às reuniões e aos plantões pedagógicos para acompanhar o desenvolvimento do estudante.'],['Mantenha o diálogo','Converse com professores e equipe escolar, compartilhe dúvidas e acompanhe os canais oficiais.'],['Esteja presente','Participe das atividades, apresentações e projetos realizados pela escola.']],
 comunidade:[['Participe do Conselho','Acompanhe as reuniões abertas e contribua com ideias para melhorar a escola.'],['Apoie os projetos','Colabore com iniciativas culturais, esportivas e de sustentabilidade da comunidade escolar.'],['Cuide do espaço coletivo','Incentive o respeito, a cultura de paz e a preservação do patrimônio escolar.']]
};
function renderTips(key){$('#familyTips').innerHTML=tips[key].map((t,i)=>`<article class="tip"><b>${i+1}</b><h3>${t[0]}</h3><p>${t[1]}</p></article>`).join('')}
$$('.tab').forEach(b=>b.addEventListener('click',()=>{$$('.tab').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderTips(b.dataset.tab)}));
renderTips('casa');renderWall();updateCounts();
// O QR demonstrativo não codifica um endereço real; use o link acima ou gere um QR a partir do endereço publicado do portal.
