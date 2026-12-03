// ===== Configuración =====
const WHATSAPP = "51981185581";
const USD_RATE = 3.75; // S/ por 1 USD (referencial)
const IGV = 0.18;

const CATS = {
  pisos:     { name: "Pisos y porcelanatos", color: "#eaf1fc", ink: "#1d5fd1", icon: '<path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"/>' },
  banos:     { name: "Sanitarios",           color: "#e2ecef", ink: "#2c5d6f", icon: '<path d="M5 4h6v7H5zM4 11h16a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6zM9 17l-1 4h8l-1-4"/>' },
  griferia:  { name: "Grifería",             color: "#e6e7ea", ink: "#3d4452", icon: '<path d="M4 9h9a4 4 0 0 1 4 4v2M8 9V5h4M17 18v.01M17 21v.01"/>' },
  pinturas:  { name: "Pinturas",             color: "#f3e5e3", ink: "#a33b3b", icon: '<path d="M4 4h12v5H4zM16 6h3v5h-8v3M10 14h2v7h-2z"/>' },
  obra:      { name: "Obra gruesa",          color: "#ebe6df", ink: "#5a4c3e", icon: '<path d="M3 20h18M5 20V10l7-5 7 5v10M9 20v-5h6v5"/>' },
  ferreteria:{ name: "Ferretería",           color: "#e5ede3", ink: "#2f6b45", icon: '<path d="m14 6 4 4-9 9H5v-4zM16 4l4 4"/>' },
  electricos:{ name: "Eléctricos",           color: "#f4ecd8", ink: "#93690f", icon: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>' },
};

// precio en soles; wh = precio mayorista (desde 10 und.)
const PRODUCTS = [
  ["CL-PO-001","pisos","Porcelanato Mármol Blanco Calacatta 60×60","caja 1.44 m²",62.9,56.5,184,98,"Más vendido"],
  ["CL-PO-002","pisos","Porcelanato Madera Roble Natural 20×120","caja 1.44 m²",74.9,68,96,85],
  ["CL-PO-003","pisos","Porcelanato Cemento Gris Mate 60×120","caja 1.44 m²",89.9,82,12,70,"Nuevo"],
  ["CL-CE-004","pisos","Cerámico Piso Beige Rústico 45×45","caja 2.03 m²",32.9,29.5,420,92],
  ["CL-CE-005","pisos","Cerámico Pared Blanco Brillante 30×60","caja 1.62 m²",36.5,33,8,60],
  ["CL-PE-006","pisos","Pegamento para porcelanato Chema 25 kg","bolsa",28.9,26,310,88],
  ["CL-SA-007","banos","Inodoro One Piece Trébol Ecoline","unidad",389,355,22,80,"Oferta"],
  ["CL-SA-008","banos","Lavatorio Ovalín Sobreponer Blanco","unidad",159,142,35,64],
  ["CL-SA-009","banos","Mueble de baño con lavatorio 60 cm","unidad",529,489,4,55],
  ["CL-SA-010","banos","Ducha teléfono + barra cromada","kit",119,104,0,40],
  ["CL-GR-011","griferia","Monocomando Lavatorio Vainsa Cromo","unidad",149,134,48,77],
  ["CL-GR-012","griferia","Mezcladora de Cocina Cuello Alto","unidad",219,198,17,69],
  ["CL-GR-013","griferia","Llave de paso 1/2\" bronce","unidad",24.9,21,260,73],
  ["CL-PI-014","pinturas","Pintura Látex Blanco Mate 4 gl","balde",139,126,75,95,"Más vendido"],
  ["CL-PI-015","pinturas","Esmalte Sintético Gris Perla 1 gl","galón",62,56,40,52],
  ["CL-PI-016","pinturas","Imprimante para muros 4 gl","balde",79.9,72,9,58],
  ["CL-OG-017","obra","Cemento Portland Tipo I Sol 42.5 kg","bolsa",31.5,29.8,1200,99,"Mayorista"],
  ["CL-OG-018","obra","Fierro corrugado 1/2\" × 9 m","varilla",42.9,40.2,640,90],
  ["CL-OG-019","obra","Ladrillo King Kong 18 huecos","millar",780,745,30,83],
  ["CL-OG-020","obra","Yeso bolsa 20 kg","bolsa",13.9,12.5,0,50],
  ["CL-FE-021","ferreteria","Tubo PVC desagüe 4\" × 3 m","unidad",24.5,22,180,74],
  ["CL-FE-022","ferreteria","Set de 6 brochas profesionales","set",29.9,26,55,47],
  ["CL-FE-023","ferreteria","Cinta métrica 8 m Stanley","unidad",34.9,31,6,44],
  ["CL-EL-024","electricos","Cable THW 14 AWG rollo 100 m","rollo",129,118,64,81],
  ["CL-EL-025","electricos","Tomacorriente doble con línea a tierra","unidad",12.9,11,340,66],
  ["CL-EL-026","electricos","Panel LED empotrable 18 W","unidad",27.9,24.5,90,62],
].map(([sku,cat,name,unit,price,wh,stock,pop,tag]) => ({sku,cat,name,unit,price,wh,stock,pop,tag}));

// ===== Estado =====
const state = {
  cur: "PEN", cat: "all", q: "", sort: "pop", inStock: false, wholesale: false,
  quote: load(),
};
function load(){ try { return JSON.parse(localStorage.getItem("cl_quote")) || {}; } catch { return {}; } }
function save(){ try { localStorage.setItem("cl_quote", JSON.stringify(state.quote)); } catch {} }

const $ = s => document.querySelector(s);
const money = v => state.cur === "PEN"
  ? "S/ " + v.toLocaleString("es-PE",{minimumFractionDigits:2,maximumFractionDigits:2})
  : "US$ " + (v/USD_RATE).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const icon = c => `<svg viewBox="0 0 24 24" fill="none" stroke="${CATS[c].ink}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${CATS[c].icon}</svg>`;
const stockInfo = n => n === 0 ? ["out","Agotado"] : n < 15 ? ["low",`Últimas ${n} und.`] : ["ok",`En stock (${n})`];

// ===== Catálogo =====
function renderCats(){
  const counts = PRODUCTS.reduce((a,p)=>(a[p.cat]=(a[p.cat]||0)+1,a),{});
  const items = [["all","Todos",PRODUCTS.length], ...Object.entries(CATS).map(([k,v])=>[k,v.name,counts[k]])];
  $("#cats").innerHTML = items.map(([k,n,c])=>`<li><button data-cat="${k}" class="${state.cat===k?"active":""}">${n}<small>${c}</small></button></li>`).join("");
  $("#chips").innerHTML = items.map(([k,n])=>`<button data-cat="${k}" class="${state.cat===k?"active":""}">${n}</button>`).join("");
}

function renderGrid(){
  const q = state.q.trim().toLowerCase();
  let list = PRODUCTS.filter(p =>
    (state.cat === "all" || p.cat === state.cat) &&
    (!state.inStock || p.stock > 0) &&
    (!state.wholesale || p.wh) &&
    (!q || (p.name + " " + p.sku + " " + CATS[p.cat].name).toLowerCase().includes(q))
  );
  const s = { pop:(a,b)=>b.pop-a.pop, asc:(a,b)=>a.price-b.price, desc:(a,b)=>b.price-a.price, name:(a,b)=>a.name.localeCompare(b.name) };
  list.sort(s[state.sort]);

  $("#catTitle").textContent = state.cat === "all" ? "Todos los productos" : CATS[state.cat].name;
  $("#resCount").textContent = `${list.length} producto${list.length!==1?"s":""} · precios ${state.cur==="PEN"?"en soles":"en dólares"} sin IGV`;
  $("#empty").hidden = list.length > 0;
  $("#grid").innerHTML = list.map(p => {
    const [cls,txt] = stockInfo(p.stock);
    const inQ = state.quote[p.sku];
    return `<article class="card">
      <div class="thumb" style="background:${CATS[p.cat].color}">${p.tag?`<span class="tag">${p.tag}</span>`:""}${icon(p.cat)}</div>
      <div class="card-body">
        <span class="sku">${p.sku}</span>
        <h4>${p.name}</h4>
        <span class="unit">por ${p.unit}</span>
        <span class="stock ${cls}">${txt}</span>
        <div class="price">${money(p.price)}</div>
        <span class="wh">Mayorista: ${money(p.wh)} <small>(10+)</small></span>
        <button class="add ${inQ?"in":""}" data-add="${p.sku}" ${p.stock===0?"disabled":""}>
          ${p.stock===0 ? "Sin stock" : inQ ? `✓ En cotización (${inQ})` : "+ Agregar a cotización"}
        </button>
      </div></article>`;
  }).join("");
}

// ===== Cotización =====
const unitPrice = (p,q) => q >= 10 ? p.wh : p.price;
function totals(){
  let sub = 0;
  for (const [sku,q] of Object.entries(state.quote)) { const p = PRODUCTS.find(x=>x.sku===sku); if (p) sub += unitPrice(p,q)*q; }
  const intl = isIntl();
  const tax = intl ? 0 : sub*IGV;
  return { sub, tax, tot: sub+tax, intl };
}
function isIntl(){ return document.querySelector('input[name="tipo"]:checked')?.value.startsWith("Internacional"); }

function renderQuote(){
  const entries = Object.entries(state.quote);
  const count = entries.reduce((a,[,q])=>a+q,0);
  $("#qCount").textContent = count;
  $("#qEmpty").hidden = entries.length > 0;
  $("#qItems").innerHTML = entries.map(([sku,q]) => {
    const p = PRODUCTS.find(x=>x.sku===sku); if(!p) return "";
    const up = unitPrice(p,q);
    return `<div class="qi">
      <div class="ic" style="background:${CATS[p.cat].color}">${icon(p.cat)}</div>
      <div><h5>${p.name}</h5><small>${money(up)} / ${p.unit}${q>=10?" · mayorista":""}</small>
        <div class="qty"><button data-dec="${sku}">−</button><input data-qty="${sku}" value="${q}" inputmode="numeric"><button data-inc="${sku}">+</button></div></div>
      <div class="r"><b>${money(up*q)}</b><button class="del" data-del="${sku}">Quitar</button></div>
    </div>`;
  }).join("");
  const t = totals();
  $("#sub").textContent = money(t.sub);
  $("#tax").textContent = money(t.tax);
  $("#taxLbl").textContent = t.intl ? "IGV (exportación: 0%)" : "IGV (18%)";
  $("#tot").textContent = money(t.tot);
}

function setQty(sku,q){
  const p = PRODUCTS.find(x=>x.sku===sku);
  q = Math.max(0, Math.min(parseInt(q)||0, p.stock));
  if (q === 0) delete state.quote[sku]; else state.quote[sku] = q;
  save(); renderQuote(); renderGrid();
}

function add(sku){
  const p = PRODUCTS.find(x=>x.sku===sku);
  const cur = state.quote[sku] || 0;
  if (cur >= p.stock) return toast("No hay más stock disponible");
  setQty(sku, cur+1);
  const b = $("#openQuote"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
  toast(`Agregado: ${p.name}`);
}

function openDrawer(){ $("#drawer").classList.add("on"); $("#overlay").classList.add("on"); }
function closeDrawer(){ $("#drawer").classList.remove("on"); $("#overlay").classList.remove("on"); }

function quoteText(id){
  const f = Object.fromEntries(new FormData($("#qForm")));
  const t = totals();
  const lines = Object.entries(state.quote).map(([sku,q])=>{
    const p = PRODUCTS.find(x=>x.sku===sku);
    return `• ${q} × ${p.name} (${sku}) — ${money(unitPrice(p,q)*q)}`;
  });
  return [
    `*Solicitud de proforma ${id||""}* — Casa Linda`,
    "", ...lines, "",
    `Subtotal: ${money(t.sub)}`, `IGV: ${money(t.tax)}`, `*Total referencial: ${money(t.tot)}*`, "",
    `Cliente: ${f.nombre||"-"} | Doc: ${f.doc||"-"} | Cel: ${f.tel||"-"}`,
    `Tipo: ${f.tipo} | Destino: ${f.destino||"-"}`,
    t.intl ? `Incoterm: ${f.incoterm}` : "",
    `Pago: ${f.pago} | Entrega: ${f.entrega}`,
    f.nota ? `Nota: ${f.nota}` : "",
  ].filter(x=>x!=="").join("\n");
}

function sendQuote(){
  if (!Object.keys(state.quote).length) return toast("Agrega al menos un producto");
  const form = $("#qForm");
  if (!form.reportValidity()) return;
  const id = "CL-" + Math.floor(1000 + Math.random()*9000);
  const f = Object.fromEntries(new FormData(form));
  const text = quoteText(id);
  try {
    const hist = JSON.parse(localStorage.getItem("cl_orders")||"[]");
    hist.push({ id, date:new Date().toISOString(), estado:"Cotización enviada", cliente:f.nombre });
    localStorage.setItem("cl_orders", JSON.stringify(hist));
  } catch {}
  showModal(`<div class="ok-ic">✓</div><h3>¡Solicitud enviada!</h3>
    <p>Tu número de proforma es <b>${id}</b>. Un asesor te escribirá al <b>${f.tel}</b> en 30 minutos o menos y recibirás la proforma en 24 horas.</p>
    <p>Puedes consultar el estado en <i>Seguimiento de pedido</i>.</p>
    <a class="btn wa block" target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}">Enviar copia por WhatsApp</a>`);
  state.quote = {}; save(); renderQuote(); renderGrid(); closeDrawer(); form.reset(); syncIntl();
}

function syncIntl(){
  const intl = isIntl();
  document.querySelector(".intl").hidden = !intl;
  $("#pago").innerHTML = intl
    ? "<option>Transferencia internacional (USD)</option><option>Carta de crédito</option>"
    : "<option>Yape / Plin</option><option>Transferencia bancaria</option><option>Efectivo en tienda</option>";
  if (intl && state.cur !== "USD") setCur("USD"); else renderQuote();
}

// ===== Moneda =====
function setCur(c){
  state.cur = c;
  document.querySelectorAll("[data-cur]").forEach(b=>b.classList.toggle("active", b.dataset.cur===c));
  renderGrid(); renderQuote();
}

// ===== Modales =====
const PAGES = {
  track: () => `<h3>Seguimiento de pedido</h3><p>Ingresa tu número de proforma (ej. CL-1234).</p>
    <form id="trackF"><input id="trackId" placeholder="CL-0000" required><button class="btn primary">Consultar</button></form><div id="trackR"></div>`,
  ship: () => `<h3>Envíos y despacho</h3><ul><li>Reparto con movilidad propia en Comas, Independencia, Los Olivos, Carabayllo y Puente Piedra.</li><li>Pedidos confirmados antes de las 2 p.m. salen al día siguiente.</li><li>Ecuador: transporte terrestre por la frontera norte con seguro de carga y código de seguimiento.</li></ul>`,
  returns: () => `<h3>Cambios y devoluciones</h3><p>Tienes 7 días para cambios presentando tu comprobante, con el producto en su empaque original. No aplica a productos cortados o preparados a medida (pinturas entintadas).</p>`,
  privacy: () => `<h3>Política de privacidad</h3><p>Tus datos se usan solo para preparar tu proforma y darte atención postventa, conforme a la Ley N.° 29733 de Protección de Datos Personales.</p>`,
  terms: () => `<h3>Términos y condiciones</h3><p>Los precios mostrados son referenciales y se confirman en la proforma. El stock se valida al momento de emitirla. Los precios en USD usan un tipo de cambio referencial de S/ ${USD_RATE}.</p>`,
  origin: () => `<h3>Certificado de origen (CAN)</h3><p>Para clientes de Ecuador, emitimos el certificado de origen que permite acceder a la preferencia arancelaria de la Comunidad Andina, junto con la factura comercial y la lista de empaque.</p>`,
  claims: () => `<h3>📕 Libro de Reclamaciones</h3><p>Acabados Casa Linda E.I.R.L. · RUC 20601642493. Respuesta en un plazo máximo de 15 días hábiles.</p>
    <form id="claimF"><input required placeholder="Nombre completo"><input required placeholder="DNI / CE"><input required type="email" placeholder="Correo">
    <select><option>Reclamo (disconformidad con el producto o servicio)</option><option>Queja (malestar con la atención)</option></select>
    <textarea required rows="3" placeholder="Detalle"></textarea><button class="btn primary">Registrar</button></form>`,
};

function showModal(html){ $("#modalBody").innerHTML = html; $("#modal").hidden = false; }
function hideModal(){ $("#modal").hidden = true; }

let tt;
function toast(msg){ const t=$("#toast"); t.textContent=msg; t.classList.add("on"); clearTimeout(tt); tt=setTimeout(()=>t.classList.remove("on"),2200); }

// ===== Eventos =====
document.addEventListener("click", e => {
  const t = e.target.closest("button,a"); if(!t) return;
  if (t.dataset.cat){ state.cat = t.dataset.cat; renderCats(); renderGrid(); }
  if (t.dataset.add) add(t.dataset.add);
  if (t.dataset.inc) setQty(t.dataset.inc, state.quote[t.dataset.inc]+1);
  if (t.dataset.dec) setQty(t.dataset.dec, state.quote[t.dataset.dec]-1);
  if (t.dataset.del) setQty(t.dataset.del, 0);
  if (t.dataset.cur) setCur(t.dataset.cur);
  if (t.dataset.modal){ e.preventDefault(); showModal(PAGES[t.dataset.modal]()); }
});
document.addEventListener("change", e => {
  if (e.target.dataset.qty) setQty(e.target.dataset.qty, e.target.value);
  if (e.target.name === "tipo") syncIntl();
});
document.addEventListener("submit", e => {
  if (e.target.id === "trackF"){
    e.preventDefault();
    const id = $("#trackId").value.trim().toUpperCase();
    let o; try { o = JSON.parse(localStorage.getItem("cl_orders")||"[]").find(x=>x.id===id); } catch {}
    $("#trackR").innerHTML = o
      ? `<p style="margin-top:12px">✅ <b>${o.id}</b> — ${o.estado}<br>Cliente: ${o.cliente}<br>Fecha: ${new Date(o.date).toLocaleString("es-PE")}</p>`
      : `<p style="margin-top:12px">No encontramos esa proforma. Escríbenos por WhatsApp al 981 185 581.</p>`;
  }
  if (e.target.id === "claimF"){
    e.preventDefault();
    showModal(`<div class="ok-ic">✓</div><h3>Reclamo registrado</h3><p>Código <b>LR-${Date.now().toString().slice(-6)}</b>. Te responderemos por correo en un máximo de 15 días hábiles.</p>`);
  }
});

$("#q").addEventListener("input", e => { state.q = e.target.value; renderGrid(); });
$("#q").addEventListener("keydown", e => { if(e.key==="Enter") $("#catalogo").scrollIntoView(); });
$("#sort").addEventListener("change", e => { state.sort = e.target.value; renderGrid(); });
$("#inStock").addEventListener("change", e => { state.inStock = e.target.checked; renderGrid(); });
$("#wholesale").addEventListener("change", e => { state.wholesale = e.target.checked; renderGrid(); });
$("#openQuote").addEventListener("click", openDrawer);
$("#closeQuote").addEventListener("click", closeDrawer);
$("#overlay").addEventListener("click", closeDrawer);
$("#closeModal").addEventListener("click", hideModal);
$("#modal").addEventListener("click", e => { if(e.target.id==="modal") hideModal(); });
$("#sendQuote").addEventListener("click", sendQuote);
$("#waQuote").addEventListener("click", () => {
  if (!Object.keys(state.quote).length) return window.open(`https://wa.me/${WHATSAPP}`,"_blank");
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(quoteText())}`,"_blank");
});
$("#b2bBtn").addEventListener("click", () => {
  document.querySelector('input[name="tipo"][value^="Internacional"]').checked = true;
  syncIntl(); openDrawer();
});
document.addEventListener("keydown", e => { if(e.key==="Escape"){ closeDrawer(); hideModal(); } });

renderCats(); renderGrid(); renderQuote();
