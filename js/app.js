const ROOMS = [
  {
    "name": "Angélica Liddell",
    "type": "ordinary"
  },
  {
    "name": "Victorina Durán",
    "type": "ordinary"
  },
  {
    "name": "Tía Norica",
    "type": "special"
  },
  {
    "name": "Fabiá",
    "type": "special"
  },
  {
    "name": "Molière",
    "type": "ordinary"
  },
  {
    "name": "Beckett",
    "type": "ordinary"
  },
  {
    "name": "Brecht",
    "type": "ordinary"
  },
  {
    "name": "Meyerhold",
    "type": "ordinary"
  },
  {
    "name": "Lorca",
    "type": "special"
  },
  {
    "name": "Lope de Vega",
    "type": "ordinary"
  },
  {
    "name": "Lope de Rueda",
    "type": "special"
  },
  {
    "name": "Valle Inclán",
    "type": "ordinary"
  },
  {
    "name": "Gades",
    "type": "ordinary"
  },
  {
    "name": "Chéjov",
    "type": "ordinary"
  },
  {
    "name": "Shakespeare",
    "type": "ordinary"
  },
  {
    "name": "Grotowski",
    "type": "ordinary"
  },
  {
    "name": "Biblioteca Justo Ruiz",
    "type": "special"
  },
  {
    "name": "Falla",
    "type": "ordinary"
  },
  {
    "name": "Távora",
    "type": "ordinary"
  },
  {
    "name": "Nieva",
    "type": "ordinary"
  },
  {
    "name": "Calderón",
    "type": "ordinary"
  },
  {
    "name": "Stanislavski",
    "type": "special"
  },
  {
    "name": "Victoria de los Ángeles",
    "type": "ordinary"
  },
  {
    "name": "Svoboda",
    "type": "ordinary"
  },
  {
    "name": "Fernando de Rojas",
    "type": "special"
  },
  {
    "name": "Anexo I de Vestuario",
    "type": "special"
  }
];

const roomList = document.getElementById('roomList');
const requestRoom = document.getElementById('requestRoom');
const dialog = document.getElementById('requestDialog');
const reservations = [];
let weekOffset = 0;

function renderRooms(){
  const q = document.getElementById('roomSearch').value.toLocaleLowerCase('es');
  const type = document.getElementById('roomType').value;
  const filtered = ROOMS.filter(r => r.name.toLocaleLowerCase('es').includes(q) && (type==='all'||r.type===type));
  roomList.innerHTML = filtered.map(r => `<article class="room-card">
    <div><h3>${r.name}</h3><div class="room-meta">${r.type==='special'?'Autorización especial':'Préstamo ordinario'}</div></div>
    <div style="display:flex;align-items:center;gap:9px"><span class="tag ${r.type==='special'?'special':''}">${r.type==='special'?'Visto bueno':'Ordinario'}</span><button data-room="${r.name}">Solicitar</button></div>
  </article>`).join('') || '<div class="empty-state">No se han encontrado espacios.</div>';
  roomList.querySelectorAll('button[data-room]').forEach(b=>b.addEventListener('click',()=>openRequest(b.dataset.room)));
  requestRoom.innerHTML = ROOMS.map(r=>`<option value="${r.name}">${r.name}${r.type==='special'?' · visto bueno':''}</option>`).join('');
}
function mondayOf(date){const d=new Date(date);const day=(d.getDay()+6)%7;d.setDate(d.getDate()-day+weekOffset*7);d.setHours(0,0,0,0);return d}
function updateWeek(){
  const start=mondayOf(new Date());const end=new Date(start);end.setDate(start.getDate()+4);
  const fmt=d=>d.toLocaleDateString('es-ES',{day:'numeric',month:'short'});
  document.getElementById('weekLabel').textContent=`${fmt(start)} – ${fmt(end)}`;
}
function openRequest(room){
  if(room) requestRoom.value=room;
  const today=new Date();const date=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
  document.getElementById('requestDate').min=date;
  document.getElementById('requestDate').value=date;
  updateSpecialHint();dialog.showModal();
}
function updateSpecialHint(){
  const room=ROOMS.find(r=>r.name===requestRoom.value);
  const hint=document.getElementById('specialHint');
  hint.classList.toggle('hidden',!room||room.type!=='special');
  if(room&&room.type==='special') hint.textContent='Este espacio requiere el visto bueno de uno de sus profesores responsables. Secretaría podrá autorizar directamente. La autorización definitiva corresponde a Secretaría o Conserjería.';
}
function toast(message){const el=document.getElementById('toast');el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2600)}
function showView(view){
  document.querySelectorAll('.view').forEach(v=>v.classList.add('hidden'));
  document.getElementById(view+'View').classList.remove('hidden');
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active',t.dataset.view===view));
  if(view==='my') renderReservations();
  if(view==='admin') renderAdmin();
}
function reservationCard(r,admin=false){
 return `<article class="reservation"><div><strong>${r.room}</strong><div class="room-meta">${r.date} · ${r.start}–${r.end} · ${r.reason}</div><div class="room-meta">${r.special?'Requiere visto bueno del profesor':'Préstamo ordinario'}</div></div><span class="status">${r.status}</span></article>`;
}
function renderReservations(){
 const el=document.getElementById('myReservations');
 el.classList.toggle('empty-state',reservations.length===0);
 el.innerHTML=reservations.length?reservations.map(r=>reservationCard(r)).join(''):'Todavía no has enviado solicitudes.';
}
function renderAdmin(){
 const el=document.getElementById('adminReservations');
 el.classList.toggle('empty-state',reservations.length===0);
 el.innerHTML=reservations.length?reservations.map(r=>reservationCard(r,true)).join(''):'No hay solicitudes pendientes.';
}
document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>showView(t.dataset.view)));
['newRequestTop','newRequestMine'].forEach(id=>document.getElementById(id).addEventListener('click',()=>openRequest()));
['roomSearch','roomType'].forEach(id=>document.getElementById(id).addEventListener('input',renderRooms));
document.getElementById('closeDialog').addEventListener('click',()=>dialog.close());
document.getElementById('cancelDialog').addEventListener('click',()=>dialog.close());
requestRoom.addEventListener('change',updateSpecialHint);
document.getElementById('requestShift').addEventListener('change',e=>{
 document.getElementById('startTime').value=e.target.value==='morning'?'09:00':'15:30';
 document.getElementById('endTime').value=e.target.value==='morning'?'11:00':'17:30';
});
document.getElementById('requestForm').addEventListener('submit',e=>{
 e.preventDefault();
 const room=ROOMS.find(r=>r.name===requestRoom.value);
 const start=document.getElementById('startTime').value,end=document.getElementById('endTime').value;
 if(start>=end){toast('La hora de fin debe ser posterior a la de inicio.');return}
 if(start<'09:00'||(start>='15:00'&&start<'15:30')||end>'21:30'||(start<'15:30'&&end>'15:00')){toast('El horario debe respetar las franjas de apertura y el descanso.');return}
 const date=document.getElementById('requestDate').value;
 const day=new Date(date+'T12:00:00').getDay();
 if(day===0||day===6){toast('No se pueden solicitar espacios en fin de semana.');return}
 reservations.unshift({room:room.name,date,start,end,reason:document.getElementById('requestReason').value,special:room.type==='special',status:'Pendiente (demo)'});
 dialog.close();e.target.reset();renderReservations();toast('Solicitud de prueba creada. No se ha enviado al centro.');
});
document.getElementById('prevWeek').addEventListener('click',()=>{weekOffset--;updateWeek()});
document.getElementById('nextWeek').addEventListener('click',()=>{weekOffset++;updateWeek()});
renderRooms();updateWeek();
