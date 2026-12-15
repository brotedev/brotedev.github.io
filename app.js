{
const WA = { mateo: '523329630006', rodrigo: '523328279850' };
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const waLink = (who, text) => `https://wa.me/${WA[who] || WA.mateo}${text ? '?text=' + encodeURIComponent(text) : ''}`;

// Menú en celular
const burger = $('.burger'), menu = $('.menu');
if (burger) burger.addEventListener('click', () => { const o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });

// Año
document.querySelectorAll('[data-year]').forEach(e => e.textContent = new Date().getFullYear());

// Links de WhatsApp con mensaje
document.querySelectorAll('[data-wa]').forEach(a => { a.href = waLink(a.dataset.wa, a.dataset.msg || 'Hola, Bröte 🌱 Quiero información sobre una página web.'); a.target = '_blank'; a.rel = 'noopener'; });

// ---------- Vista previa del hero (Inicio)
if ($('#biz')) {
  const giros = [
    {id:'cafe', name:'Cafetería', c:'#9A3412', s:'#FFF4EC', t:'El café de tu colonia, hecho con calma.', sub:'Desayunos, pan dulce y café de especialidad.', cta:'Ver el menú', menu:['Menú','Ubicación','Contacto'], cards:[['Horario','Lun a sáb, 8 a 20 h'],['Pedidos','Por WhatsApp'],['Ubicación','Mapa y cómo llegar']],
     art:'<path d="M28 44h44v18a18 18 0 0 1-18 18h-8a18 18 0 0 1-18-18Z" fill="#fff"/><path d="M72 50h5a8 8 0 0 1 0 16h-6" stroke="#fff" stroke-width="5" fill="none"/><rect x="22" y="82" width="56" height="5" rx="2.5" fill="#fff" opacity=".8"/><path d="M42 30c0-6 6-6 6-12M54 32c0-6 6-6 6-12" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>'},
    {id:'estetica', name:'Estética', c:'#BE185D', s:'#FFF0F6', t:'Tu mejor versión empieza aquí.', sub:'Cortes, color, uñas y tratamientos.', cta:'Agenda tu cita', menu:['Servicios','Precios','Citas'], cards:[['Servicios','Corte, color, uñas'],['Citas','Agenda por WhatsApp'],['Galería','Trabajos recientes']],
     art:'<circle cx="36" cy="66" r="12" stroke="#fff" stroke-width="5" fill="none"/><circle cx="64" cy="66" r="12" stroke="#fff" stroke-width="5" fill="none"/><path d="M44 58L72 20M56 58L28 20" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'},
    {id:'taller', name:'Taller', c:'#1D4ED8', s:'#EEF4FF', t:'Tu auto en buenas manos.', sub:'Servicio, afinación, frenos y diagnóstico.', cta:'Cotiza tu servicio', menu:['Servicios','Taller','Contacto'], cards:[['Servicios','Afinación y frenos'],['Garantía','En cada trabajo'],['Horario','Lun a sáb']],
     art:'<path d="M64 18a16 16 0 0 0-20 20L22 60a7 7 0 0 0 10 10l22-22a16 16 0 0 0 20-20l-9 9-9-2-2-9Z" fill="#fff"/>'},
    {id:'tienda', name:'Tienda', c:'#0F766E', s:'#ECFDF8', t:'Lo que buscas, a un mensaje.', sub:'Catálogo en línea y pedidos por WhatsApp.', cta:'Ver catálogo', menu:['Catálogo','Envíos','Contacto'], cards:[['Catálogo','Fotos y precios'],['Envíos','A toda la ciudad'],['Pagos','Transferencia o efectivo']],
     art:'<path d="M26 38h48l-5 40H31Z" fill="#fff"/><path d="M38 42v-8a12 12 0 0 1 24 0v8" stroke="#fff" stroke-width="5" fill="none"/>'},
    {id:'consultorio', name:'Consultorio', c:'#0369A1', s:'#EEF7FD', t:'Atención cercana, citas sin vueltas.', sub:'Consulta general, seguimiento y estudios.', cta:'Agenda tu consulta', menu:['Servicios','Doctor','Citas'], cards:[['Consultas','Lun a vie'],['Citas','Por WhatsApp'],['Ubicación','Mapa y estacionamiento']],
     art:'<rect x="40" y="22" width="20" height="56" rx="4" fill="#fff"/><rect x="22" y="40" width="56" height="20" rx="4" fill="#fff"/>'},
    {id:'comida', name:'Comida', c:'#B45309', s:'#FFF8E6', t:'Sabor de casa, directo a tu mesa.', sub:'Comida corrida, antojitos y pedidos para llevar.', cta:'Haz tu pedido', menu:['Menú','Pedidos','Ubicación'], cards:[['Menú del día','Cambia diario'],['Para llevar','Pide por WhatsApp'],['Eventos','Pedidos grandes']],
     art:'<ellipse cx="50" cy="64" rx="30" ry="10" fill="#fff"/><path d="M22 62a28 22 0 0 1 56 0Z" fill="#fff" opacity=".85"/><path d="M50 28v10" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'}
  ];
  let giro = giros[0];
  const slug = s => (s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'') || 'tunegocio');
  const render = () => {
    const name = $('#biz').value.trim() || 'Tu negocio', site = $('#site');
    site.style.setProperty('--c', giro.c); site.style.setProperty('--s', giro.s);
    const tld = $('#domX') && $('#domX').checked ? '.com' : '.github.io';
    $('#sName').textContent = name; $('#dom').textContent = slug(name) + tld;
    if ($('#termDom')) $('#termDom').textContent = 'https://' + slug(name) + tld;
    $('#sTitle').textContent = giro.t; $('#sSub').textContent = giro.sub; $('#sCta').textContent = giro.cta;
    $('#sMenu').innerHTML = giro.menu.map(m => `<i>${esc(m)}</i>`).join('');
    $('#sCards').innerHTML = giro.cards.map(([a,b]) => `<div><b>${esc(a)}</b>${esc(b)}</div>`).join('');
    $('#sArt').innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="84" cy="16" r="30" fill="#fff" opacity=".12"/>${giro.art}</svg>`;
    $('#giros').innerHTML = giros.map(g => `<button type="button" data-g="${g.id}" aria-pressed="${g.id===giro.id}">${esc(g.name)}</button>`).join('');
  };
  $('#biz').addEventListener('input', render);
  if ($('#domX')) $('#domX').addEventListener('change', render);
  $('#giros').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; giro = giros.find(g => g.id === b.dataset.g); render(); });
  render();
}

// ---------- Calculadora (Servicios)
if ($('#rent')) {
  let years = 3;
  const money = n => '$' + Math.round(n).toLocaleString('es-MX');
  $('#yrs').innerHTML = [1,2,3,5].map(y => `<button type="button" data-y="${y}" aria-pressed="${y===years}">${y} ${y===1?'año':'años'}</button>`).join('');
  const calc = () => {
    const rent = +$('#rent').value, total = rent * 12 * years, ours = 1000, max = Math.max(total, ours, 1);
    $('#rentOut').textContent = money(rent) + '/mes';
    $('#barR').style.width = Math.max(total / max * 100, 14) + '%'; $('#barR').textContent = money(total);
    $('#barG').style.width = Math.max(ours / max * 100, 14) + '%'; $('#barG').textContent = money(ours);
    const d = total - ours;
    $('#save').innerHTML = d > 0 ? `En ${years} ${years===1?'año':'años'} te ahorras <span>${money(d)}</span>.` : 'Con una renta baja y poco tiempo la diferencia es menor; con los años, el pago único gana.';
  };
  $('#rent').addEventListener('input', calc);
  $('#yrs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; years = +b.dataset.y; $('#yrs').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); calc(); });
  calc();
}

// ---------- Cotizador (Contacto)
if ($('#quote')) {
  const q = new URLSearchParams(location.search);
  let plan = ['Semilla','Bröte'].includes(q.get('paquete')) ? q.get('paquete') : 'Bröte';
  let who = 'mateo';
  const plans = ['Semilla · $800','Bröte · $1,000','Aún no sé'];
  const people = [['mateo','Mateo'],['rodrigo','Rodrigo']];
  const pick = () => {
    $('#qPlan').innerHTML = plans.map(p => { const k = p.split(' ·')[0]; return `<button type="button" data-p="${esc(k)}" aria-pressed="${k===plan}">${esc(p)}</button>`; }).join('');
    $('#qWho').innerHTML = people.map(([k,n]) => `<button type="button" data-w="${k}" aria-pressed="${k===who}">${n}</button>`).join('');
  };
  const msg = () => {
    const n = $('#qName').value.trim(), b = $('#qBiz').value.trim(), g = $('#qGiro').value, m = $('#qMsg').value.trim();
    return `Hola, Bröte 🌱\nSoy ${n || '(tu nombre)'}.\nMi negocio: ${b || '(nombre del negocio)'}${g ? ' (' + g + ')' : ''}\nMe interesa: ${plan === 'Aún no sé' ? 'que me recomienden un paquete' : 'el paquete ' + plan}` + ($('#qDom').checked ? '\nMe interesa el dominio propio (.com).' : '') + (m ? `\nDetalles: ${m}` : '');
  };
  const tips = ['Escribe tu nombre para plantar la semilla.', '¡Ya germinó! Ahora el nombre de tu negocio.', 'Va creciendo. Elige tu giro.', '¡Tu página está lista para brotar! Mándala por WhatsApp.', '¡Brotó! Abriendo WhatsApp…'];
  const grow = () => {
    const g = $('#garden'); if (!g) return;
    if (g.dataset.stage === '4') return;
    const st = [$('#qName').value.trim(), $('#qBiz').value.trim(), $('#qGiro').value].filter(Boolean).length;
    g.dataset.stage = st;
    $('#gPct').textContent = Math.round(st / 3 * 100) + '%';
    $('#gTxt').textContent = tips[st];
    $('#gBar').style.width = (st / 3 * 100) + '%';
  };
  const prev = () => { $('#qPrev').textContent = msg(); $('#qSend').textContent = `Enviar a ${who === 'mateo' ? 'Mateo' : 'Rodrigo'} por WhatsApp`; grow(); };
  $('#qPlan').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; plan = b.dataset.p; pick(); prev(); });
  $('#qWho').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; who = b.dataset.w; pick(); prev(); });
  ['#qName','#qBiz','#qGiro','#qMsg','#qDom'].forEach(s => $(s).addEventListener('input', prev));
  $('#quote').addEventListener('submit', e => {
    e.preventDefault();
    if (!$('#qName').value.trim() || !$('#qBiz').value.trim()) { $('#qStatus').textContent = 'Pon tu nombre y el de tu negocio para armar el mensaje.'; return; }
    const url = waLink(who, msg());
    const g = $('#garden');
    if (g) { g.dataset.stage = '4'; g.classList.remove('bloom'); void g.offsetWidth; g.classList.add('bloom'); $('#gPct').textContent = '100%'; $('#gBar').style.width = '100%'; $('#gTxt').textContent = tips[4]; }
    $('#qStatus').innerHTML = `Abriendo WhatsApp… Si no se abre, <a href="${esc(url)}" target="_blank" rel="noopener">toca aquí</a>.`;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => { location.href = url; }, calm ? 0 : 900);
  });
  pick(); prev();
}
}
