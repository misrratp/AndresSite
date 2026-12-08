const header=document.getElementById('siteHeader'),menu=document.querySelector('.menu-toggle'),nav=document.getElementById('mainNav');
function updateHeader(){header.classList.toggle('scrolled',window.scrollY>35)}
window.addEventListener('scroll',updateHeader,{passive:true});updateHeader();
function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');}
menu.addEventListener('click',(event)=>{event.preventDefault();event.stopPropagation();setMenu(menu.getAttribute('aria-expanded')!=='true');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',event=>{if(event.key==='Escape')setMenu(false)});
document.addEventListener('click',event=>{if(nav.classList.contains('open')&&!header.contains(event.target))setMenu(false)});
window.addEventListener('resize',()=>{if(window.innerWidth>760)setMenu(false)});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));document.querySelectorAll('.faq-list details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('.faq-list details').forEach(x=>{if(x!==d)x.open=false})}));// CONFIGURACIÓN DEL FORMULARIO
// Cuando tengan su correo definitivo, cambien únicamente este valor.
// El dominio .com es provisional: antes de publicar, sustitúyanlo por el correo real
// y completen la verificación inicial que solicita FormSubmit.
const CONTACT_EMAIL = 'contacto@andresyasociados.com';
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

const contactForm = document.getElementById('contactForm');
if (contactForm) {
 contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const submitButton = contactForm.querySelector('.send-button');
  const status = document.getElementById('formStatus');
  const originalButton = submitButton.innerHTML;
  const data = new FormData(contactForm);

  const payload = {
   nombre: data.get('nombre'),
   correo: data.get('correo'),
   servicio: data.get('servicio'),
   mensaje: data.get('mensaje'),
   _subject: 'Nueva solicitud desde el sitio web | Andrés y Asociados',
   _template: 'table'
  };

  submitButton.disabled = true;
  submitButton.textContent = 'Enviando solicitud…';
  status.textContent = 'Estamos enviando tu solicitud.';
  status.classList.add('is-visible');

  try {
   const response = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify(payload)
   });
   const result = await response.json();

   if (!response.ok || result.success === 'false' || result.success === false) {
    throw new Error(result.message || 'No fue posible enviar el formulario.');
   }

   status.textContent = '¡Listo! Tu solicitud fue enviada. Andrés y Asociados se pondrá en contacto contigo.';
   status.classList.add('is-visible');
   contactForm.reset();
  } catch (error) {
   status.textContent = 'No pudimos enviar tu solicitud en este momento. Inténtalo de nuevo o escríbenos por WhatsApp desde el botón de contacto.';
   status.classList.add('is-visible');
  } finally {
   submitButton.disabled = false;
   submitButton.innerHTML = originalButton;
  }
 });
}
// Cinematic 12-second motion-commercials for the three main services.
(()=>{
 const modal=document.getElementById('motionModal'); if(!modal)return;
 const stage=document.getElementById('motionStage'),title=document.getElementById('motionTitle'),
 eyebrow=document.getElementById('motionEyebrow'),description=document.getElementById('motionDescription'),
 counter=document.getElementById('motionCounter'),caption=document.getElementById('motionStageCaption'),
 steps=document.getElementById('motionSteps'),replay=document.getElementById('motionReplay'),
 contact=document.getElementById('motionContact'),overline=document.getElementById('sceneOverline'),
 headline=document.getElementById('sceneHeadline'),visual=document.getElementById('sceneVisual'),
 subline=document.getElementById('sceneSubline'),progress=document.getElementById('commercialProgress'),
 timeLabel=document.getElementById('commercialTime'),endline=document.getElementById('commercialEndline');
 const duration=16000, sceneDuration=4000;
 let startedAt=0, timer=null, currentKind='contabilidad', isPlaying=false, narrationEnabled=true, selectedVoice=null;
 const voiceToggle=document.getElementById('voiceToggle');
 const canSpeak=('speechSynthesis' in window)&&('SpeechSynthesisUtterance' in window);
 function loadVoice(){
  if(!canSpeak)return;
  const voices=window.speechSynthesis.getVoices().filter(v=>/^es/i.test(v.lang));
  const score=v=>{
   const n=(v.name+' '+v.lang).toLowerCase();let s=0;
   if(/^es-mx/i.test(v.lang))s+=12;
   if(/natural|neural|online|enhanced/.test(n))s+=12;
   if(/google/.test(n))s+=8;
   if(/microsoft/.test(n))s+=5;
   if(/dalia|jorge|monica|paulina|lucia|andrea/.test(n))s+=3;
   if(/compact|legacy|desktop/.test(n))s-=5;
   return s;
  };
  voices.sort((a,b)=>score(b)-score(a));
  selectedVoice=voices[0]||null;
 }
 if(canSpeak){loadVoice();window.speechSynthesis.onvoiceschanged=loadVoice;}else{narrationEnabled=false;if(voiceToggle){voiceToggle.disabled=true;voiceToggle.textContent='Voz no disponible';voiceToggle.setAttribute('aria-pressed','false');}}
 function stopVoice(){if(canSpeak)window.speechSynthesis.cancel();}
 function speakScene(index){if(!canSpeak||!narrationEnabled)return;loadVoice();const line=data[currentKind].scenes[index].voice;if(!line)return;stopVoice();const utterance=new SpeechSynthesisUtterance(line);utterance.lang=selectedVoice?.lang||'es-MX';if(selectedVoice)utterance.voice=selectedVoice;utterance.rate=1.12;utterance.pitch=1.02;utterance.volume=1;window.speechSynthesis.speak(utterance);}
 if(voiceToggle){voiceToggle.addEventListener('click',()=>{narrationEnabled=!narrationEnabled;voiceToggle.setAttribute('aria-pressed',String(narrationEnabled));voiceToggle.textContent=narrationEnabled?'🔊 Narración activada':'Narración desactivada';if(!narrationEnabled)stopVoice();else if(modal.classList.contains('open')){const elapsed=Math.min(Date.now()-startedAt,duration);speakScene(Math.min(3,Math.floor(elapsed/sceneDuration)));}});}
 const data={
  contabilidad:{
   number:'01',label:'CONTABILIDAD',title:'Tus números,|en orden.',
   description:'Registramos y revisamos las operaciones de tu negocio para mantener la información financiera organizada y ayudarte a entender cómo va tu actividad.',
   caption:'REGISTRAR · REVISAR · ENTENDER',items:['Registro de ingresos y gastos','Revisión y organización de movimientos','Reportes para tomar decisiones'],
   scenes:[
    {over:'TODO NEGOCIO COMIENZA CON MOVIMIENTOS',voice:'Cada negocio genera movimientos todos los días.',head:'Cada número<br>cuenta una historia.',sub:'Ingresos, gastos y operaciones: cada dato tiene un lugar.',tag:'INGRESOS · GASTOS',visual:'ledger'},
    {over:'PONEMOS ORDEN A LA INFORMACIÓN',voice:'En Andrés y Asociados, organizamos cada registro.',head:'Organizamos<br>cada movimiento.',sub:'Clasificamos y revisamos la información para darle sentido.',tag:'REGISTRO · REVISIÓN',visual:'organize'},
    {over:'LA INFORMACIÓN SE VUELVE CLARIDAD',voice:'Convertimos tus datos en información fácil de entender.',head:'Entiende cómo<br>va tu negocio.',sub:'Reportes claros te ayudan a ver el panorama completo.',tag:'REPORTES · CONTROL',visual:'report'},
    {over:'TÚ CONCENTRADO EN LO QUE SIGUE',voice:'Para que avances con claridad y confianza.',head:'Crece con bases<br>más claras.',sub:'Andrés y Asociados te acompaña a mantener tus cuentas en orden.',tag:'ANDRÉS Y ASOCIADOS',visual:'success'}
   ]},
  fiscal:{
   number:'02',label:'ASESORÍA FISCAL',title:'Cumple con claridad.|Avanza con confianza.',
   description:'Te orientamos sobre tus obligaciones fiscales y los pasos que corresponden a tu situación, para que sepas qué necesitas atender y cuándo.',
   caption:'IDENTIFICAR · PLANEAR · CUMPLIR',items:['Revisión de tu situación fiscal','Identificación de obligaciones y fechas','Acompañamiento en declaraciones y trámites'],
   scenes:[
    {over:'CADA ACTIVIDAD TIENE OBLIGACIONES',voice:'Tus obligaciones fiscales merecen atención y claridad.',head:'¿Qué necesitas<br>tener al día?',sub:'Identificamos los compromisos fiscales que corresponden a tu actividad.',tag:'TU SITUACIÓN FISCAL',visual:'tax'},
    {over:'LAS FECHAS IMPORTAN',voice:'Identificamos fechas y pendientes importantes.',head:'Planea antes<br>de que llegue el plazo.',sub:'Ponemos en perspectiva obligaciones y fechas importantes.',tag:'FECHAS · PRIORIDADES',visual:'calendar'},
    {over:'CUMPLIR PUEDE SER MÁS CLARO',voice:'Te orientamos en cada paso del proceso.',head:'Cada paso,<br>con orientación.',sub:'Te acompañamos con información y seguimiento de tus trámites.',tag:'ORIENTACIÓN · SEGUIMIENTO',visual:'check'},
    {over:'MÁS CLARIDAD PARA SEGUIR',voice:'Andrés y Asociados. Claridad para cumplir y crecer.',head:'Atiende lo fiscal.<br>Enfócate en crecer.',sub:'Cuenta con un equipo que te ayude a entender qué sigue.',tag:'ANDRÉS Y ASOCIADOS',visual:'success'}
   ]},
  nomina:{
   number:'03',label:'NÓMINA',title:'Tu equipo bien cuidado.|Tu operación en orden.',
   description:'Apoyamos la organización de los procesos de nómina y la información relacionada con tu personal, con seguimiento y atención a cada periodo.',
   caption:'CALCULAR · REVISAR · DAR SEGUIMIENTO',items:['Organización de incidencias y datos','Revisión de información de cada periodo','Seguimiento de recibos y reportes'],
   scenes:[
    {over:'DETRÁS DE CADA NEGOCIO HAY PERSONAS',voice:'Tu equipo es una parte esencial de tu empresa.',head:'Tu equipo hace<br>que todo avance.',sub:'Cada periodo reúne datos, incidencias y detalles importantes.',tag:'PERSONAS · PERIODOS',visual:'team'},
    {over:'LA INFORMACIÓN DEBE ESTAR ORGANIZADA',voice:'Organizamos los datos de cada periodo de nómina.',head:'Ordenamos los<br>datos de nómina.',sub:'Reunimos la información necesaria para revisar cada periodo.',tag:'DATOS · INCIDENCIAS',visual:'organize'},
    {over:'REVISAR ES PARTE DEL PROCESO',voice:'Revisamos incidencias, cálculos y reportes.',head:'Cada detalle<br>en su lugar.',sub:'Apoyamos el seguimiento de cálculos, recibos y reportes.',tag:'REVISIÓN · REPORTES',visual:'payroll'},
    {over:'UN EQUIPO BIEN ATENDIDO',voice:'Andrés y Asociados. Tu operación en orden.',head:'Tu gente importa.<br>Tu tiempo también.',sub:'Organización para que puedas enfocarte en dirigir tu empresa.',tag:'ANDRÉS Y ASOCIADOS',visual:'success'}
   ]}
 };
 const visuals={
  ledger:'<div class="scene-paper"><span>A&amp;A</span><b>REGISTRO CONTABLE</b><i></i><i></i><i></i></div><div class="scene-orbit-dot"></div>',
  organize:'<div class="scene-stack"><i>INGRESOS</i><i>GASTOS</i><i>FACTURAS</i></div><div class="scene-arrow">↘</div><div class="scene-sort-check">✓</div>',
  report:'<div class="scene-report"><b>RESUMEN</b><div class="scene-bars"><i></i><i></i><i></i><i></i><i></i><i></i></div><small>INFORMACIÓN ORGANIZADA</small></div><div class="scene-orbit-dot"></div>',
  tax:'<div class="scene-tax-sheet"><b>MX</b><span>OBLIGACIONES FISCALES</span><i></i><i></i><i></i></div><div class="scene-percent">%</div>',
  calendar:'<div class="scene-calendar"><b>FECHAS IMPORTANTES</b><div class="calendar-grid">'+Array.from({length:12},(_,i)=>'<i class="'+([2,6,9].includes(i)?'marked':'')+'"></i>').join('')+'</div></div><div class="scene-date-check">✓</div>',
  check:'<div class="scene-checklist"><b>SEGUIMIENTO</b><i>Revisión de obligaciones <strong>✓</strong></i><i>Declaraciones <strong>✓</strong></i><i>Próximos pasos <strong>✓</strong></i></div>',
  team:'<div class="scene-people"><i>●</i><i>●</i><i>●</i><i>●</i></div><div class="scene-team-card"><b>EQUIPO</b><span>PERSONAS · TALENTO · TRABAJO</span></div>',
  payroll:'<div class="scene-payroll"><b>RESUMEN DE NÓMINA</b><span>PERIODO</span><strong>01 — 15</strong><i></i><i></i><i></i></div><div class="scene-payroll-check">✓</div>',
  success:'<div class="scene-success-mark">✓</div><div class="scene-success-card"><b>A&amp;A</b><span>CLARIDAD PARA AVANZAR</span><i></i><i></i></div>'
 };
 function paintScene(index){
  const d=data[currentKind],s=d.scenes[index];
  stage.dataset.scene=String(index);stage.classList.remove('scene-enter');void stage.offsetWidth;stage.classList.add('scene-enter');
  overline.textContent=s.over;headline.innerHTML=s.head;subline.textContent=s.sub;
  visual.innerHTML=visuals[s.visual]+'<div class="scene-tag">'+s.tag+'</div>';
  caption.textContent=d.caption;speakScene(index);
  [...steps.children].forEach((row,i)=>row.classList.toggle('active',i===Math.min(index,2)));
 }
 function stop(){if(timer)clearInterval(timer);timer=null;isPlaying=false;stopVoice()}
 function play(){
  stop();startedAt=Date.now();isPlaying=true;progress.style.width='0%';paintScene(0);
  timer=setInterval(()=>{
   const elapsed=Math.min(Date.now()-startedAt,duration),pct=elapsed/duration*100;
   progress.style.width=pct+'%';
   const secs=Math.floor(elapsed/1000);
   timeLabel.textContent='00:'+String(secs).padStart(2,'0')+' / 00:16';
   const scene=Math.min(3,Math.floor(elapsed/sceneDuration));
   if(stage.dataset.scene!==String(scene))paintScene(scene);
   if(elapsed>=duration){stop();progress.style.width='100%';timeLabel.textContent='00:16 / 00:16';endline.classList.add('show')}
  },80);
  endline.classList.remove('show');
 }
 function open(kind){
  const d=data[kind];if(!d)return;currentKind=kind;
  stage.dataset.kind=kind;eyebrow.textContent=d.number+' / '+d.label;
  title.innerHTML=d.title.split('|').map((s,i)=>i?'<em>'+s+'</em>':s).join('<br>');
  description.textContent=d.description;counter.textContent=d.number+' / 03';
  steps.innerHTML=d.items.map((item,i)=>'<div class="motion-step"><b>0'+(i+1)+'</b><span>'+item+'</span></div>').join('');
  contact.href='#contacto';modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');
  endline.textContent='ANDRÉS Y ASOCIADOS · CLARIDAD PARA AVANZAR';play();modal.querySelector('.motion-close').focus();
 }
 function close(){stop();modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open')}
 document.querySelectorAll('.motion-trigger').forEach(card=>{
  card.addEventListener('click',e=>{if(e.target.closest('a'))return;open(card.dataset.motion)});
  card.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target===card){e.preventDefault();open(card.dataset.motion)}});
 });
 modal.querySelectorAll('[data-close-motion]').forEach(el=>el.addEventListener('click',close));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))close()});
 replay.addEventListener('click',play);contact.addEventListener('click',close);
})();
