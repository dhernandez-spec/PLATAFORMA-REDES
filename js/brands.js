// ══════════════════════════════════════════════
// CONFIGURACIÓN DE MARCAS
// ══════════════════════════════════════════════
const BRANDS = {
  zuma: {
    id:'zuma', name:'Zuma Talent', tagline:'Agencia de actores y talento artístico',
    accent:'#C8F04A', accentDim:'rgba(200,240,74,.1)', accentBorder:'rgba(200,240,74,.25)', accentText:'#111',
    secondary:'#A8CC30',
    canvaTemplates:[
      {id:'EAHMTHBxMgs', name:'Copia de ESTRENOS', desc:'Post para estrenos', icon:'ti-brand-instagram'},
      {id:'EAHMTHf32eE', name:'* EN/ES *',          desc:'Plantilla EN/ES',   icon:'ti-brand-instagram'},
    ],
    responsables:['Noemi Fernández','Desire Hernández','Claudia Domínguez','María Fernanda García'],
    categorias:['TALENTO ZUMA','ESTRENOS/ FINAL','GRÁFICOS','CUMPLEAÑOS','GET TO KNOW','TODAS LAS CARAS DE','CASTING','EQUIPO ZUMA','TRAILER','TEMPORALIDAD','BIENVENIDA','REALITY FORO','HABLANDO DE','REFLEXION','DEMO','DINAMICAS','INSIDE ZUMA'],
  },
  escena: {
    id:'escena', name:'Escena Live', tagline:'Agencia de entretenimiento y producción',
    accent:'#4DD9C0', accentDim:'rgba(77,217,192,.1)', accentBorder:'rgba(77,217,192,.25)', accentText:'#111',
    secondary:'#E05555',
    canvaTemplates:[
      {id:'EAHMTLwIJio', name:'ESCENA Live',       desc:'Post Instagram',  icon:'ti-brand-instagram'},
      {id:'EAHMTJkhdr4', name:'ESCENA Live Story',  desc:'Instagram Story', icon:'ti-device-mobile'},
    ],
    responsables:['Noemi Fernández','Desire Hernández','Claudia Domínguez','María Fernanda García'],
    categorias:['TALENTO ESCENA','ESTRENOS','GRÁFICOS','CUMPLEAÑOS','GET TO KNOW','CASTING','EQUIPO ESCENA','TRAILER','TEMPORALIDAD','REFLEXION','DEMO','EVENTOS','BACKSTAGE'],
  },
  seedz: {
    id:'seedz', name:'Seedz Talent', tagline:'Talent Developer',
    accent:'#F47B20', accentDim:'rgba(244,123,32,.1)', accentBorder:'rgba(244,123,32,.25)', accentText:'#fff',
    secondary:'#3BA8D4',
    canvaTemplates:[],
    responsables:['Noemi Fernández','Desire Hernández','Claudia Domínguez','María Fernanda García'],
    categorias:['TALENTO SEEDZ','ESTRENOS','GRÁFICOS','CUMPLEAÑOS','GET TO KNOW','CASTING','EQUIPO SEEDZ','TRAILER','TEMPORALIDAD','REFLEXION','DEMO','DESARROLLO DE TALENTO'],
  },
};

// ══════════════════════════════════════════════
// LOGOS SVG POR EMPRESA
// ══════════════════════════════════════════════
function getLogoHTML(id, size) {
  const sm = size === 'sm';
  if (id === 'zuma') {
    const w = sm ? 100 : 130, h = sm ? 28 : 36;
    return `<svg width="${w}" height="${h}" viewBox="0 0 220 80" fill="none">
      <path d="M8 14 L50 14 L8 66 L50 66" stroke="#C8F04A" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M11 18 L50 18 L11 62 L50 62" stroke="#C8F04A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/>
      <path d="M63 14 L63 52 Q63 68 79 68 Q95 68 95 52 L95 14" stroke="#C8F04A" stroke-width="9" stroke-linecap="round" fill="none"/>
      <path d="M67 14 L67 51 Q67 64 79 64 Q91 64 91 51 L91 14" stroke="#C8F04A" stroke-width="3" stroke-linecap="round" fill="none" opacity=".4"/>
      <path d="M108 68 L108 14 L126 46 L144 14 L144 68" stroke="#C8F04A" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M112 68 L112 18 L126 46 L140 18 L140 68" stroke="#C8F04A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".4"/>
      <path d="M157 68 L174 14 L191 68" stroke="#C8F04A" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M160 68 L174 18 L188 68" stroke="#C8F04A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".4"/>
      <line x1="164" y1="50" x2="184" y2="50" stroke="#C8F04A" stroke-width="9" stroke-linecap="round"/>
      <line x1="165" y1="46" x2="183" y2="46" stroke="#C8F04A" stroke-width="3" stroke-linecap="round" opacity=".4"/>
      <text x="202" y="${sm?44:46}" font-family="Inter,sans-serif" font-size="${sm?10:11}" font-weight="700" fill="#C8F04A" letter-spacing="3">TALENT</text>
    </svg>`;
  }
  if (id === 'escena') {
    const fs = sm ? 11 : 14;
    return `<div style="font-family:'Playfair Display',Georgia,serif;font-size:${fs}px;white-space:nowrap;line-height:1">
      <span style="color:#fff;font-weight:700">ESCENA</span>
      <span style="color:#E05555;font-weight:700"> •</span>
      <span style="color:#4DD9C0;font-style:italic;font-weight:700"> LIVE</span>
    </div>`;
  }
  if (id === 'seedz') {
    const fs = sm ? 13 : 17, fz = sm ? 17 : 22;
    return `<div style="display:flex;align-items:baseline;font-family:'Inter',sans-serif;font-weight:800;line-height:1;white-space:nowrap">
      <span style="color:#F47B20;font-size:${fs}px">seed</span>
      <span style="color:#3BA8D4;font-size:${fz}px">Z</span>
    </div>`;
  }
  return `<span style="font-weight:800;color:#fff;font-size:15px">${id.toUpperCase()}</span>`;
}

// ══════════════════════════════════════════════
// AUTH
// ══════════════════════════════════════════════
function requireAuth() {
  const raw = localStorage.getItem('zuma_session');
  if (!raw) { window.location.href = 'index.html'; return null; }
  try {
    const s = JSON.parse(raw);
    if (Date.now() - s.ts > 8 * 60 * 60 * 1000) { localStorage.removeItem('zuma_session'); window.location.href = 'index.html'; return null; }
    return s;
  } catch(e) { localStorage.removeItem('zuma_session'); window.location.href = 'index.html'; return null; }
}
function logout() { localStorage.removeItem('zuma_session'); window.location.href = 'index.html'; }
function switchEmpresa(emp) {
  const s = JSON.parse(localStorage.getItem('zuma_session') || '{}');
  s.empresa = emp; s.ts = Date.now();
  localStorage.setItem('zuma_session', JSON.stringify(s));
  window.location.reload();
}

// ══════════════════════════════════════════════
// SIDEBAR BUILDER
// ══════════════════════════════════════════════
function buildSidebar(user, brand, activePage) {
  const initials = user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const pages = [
    { id:'dashboard', label:'Inicio',     icon:'ti-home',     href:'dashboard.html' },
    { id:'parrilla',  label:'Parrilla',   icon:'ti-calendar', href:'parrilla.html'  },
    { id:'graficos',  label:'Gráficos IG',icon:'ti-photo',    href:'graficos.html'  },
    { id:'metricas',  label:'Métricas',   icon:'ti-chart-bar', href:'metricas.html'  },
  ];

  // NAV: blanco puro, item activo toma color de la marca
  const navHTML = pages.map(p => {
    const isActive = activePage === p.id;
    const activeStyle = isActive ? `background:${brand.accentDim};color:${brand.accent};opacity:1;font-weight:600` : '';
    const activeIconStyle = isActive ? `color:${brand.accent}` : 'color:#FFFFFF';
    return `<a href="${p.href}" class="nav-item${isActive ? ' active' : ''}" style="${activeStyle}">
      <i class="ti ${p.icon}" style="font-size:17px;flex-shrink:0;${activeIconStyle}"></i>
      <span>${p.label}</span>
    </a>`;
  }).join('');

  // EMPRESA SWITCHER
  const empHTML = Object.values(BRANDS).map(b => {
    const isActive = b.id === brand.id;
    const cardStyle = isActive ? `background:${b.accentDim};border-color:${b.accentBorder};border-width:2px` : '';
    const checkStyle = isActive ? `background:${b.accent};border-color:${b.accent};color:${b.accentText}` : '';
    // mini logo para el switcher
    let miniLogo = '';
    if (b.id === 'zuma') {
      miniLogo = `<svg width="22" height="14" viewBox="0 0 44 28" fill="none">
        <path d="M2 2 L14 2 L2 26 L14 26" stroke="#C8F04A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M18 2 L18 18 Q18 26 25 26 Q32 26 32 18 L32 2" stroke="#C8F04A" stroke-width="3" stroke-linecap="round" fill="none"/>
        <path d="M36 26 L40 2 L40 26" stroke="#C8F04A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <line x1="36" y1="17" x2="40" y2="17" stroke="#C8F04A" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
    } else if (b.id === 'escena') {
      miniLogo = `<div style="font-family:'Playfair Display',serif;font-size:8px;text-align:center;line-height:1.2">
        <div style="color:#fff;font-weight:700;font-size:8px">ESCENA</div>
        <div style="color:#4DD9C0;font-style:italic;font-weight:700;font-size:7px">LIVE</div>
      </div>`;
    } else {
      miniLogo = `<div style="display:flex;align-items:baseline;font-family:'Inter',sans-serif;font-weight:800">
        <span style="color:#F47B20;font-size:11px">s</span><span style="color:#3BA8D4;font-size:14px">Z</span>
      </div>`;
    }
    return `<button class="emp-card" onclick="switchEmpresa('${b.id}')" style="${cardStyle}">
      <div class="emp-icon" style="background:${b.accentDim}">${miniLogo}</div>
      <div style="flex:1;overflow:hidden">
        <div class="emp-name">${b.name}</div>
        <div class="emp-tag">${b.tagline.split(' ').slice(0,3).join(' ')}</div>
      </div>
      <div class="emp-check" style="${checkStyle}"><i class="ti ti-check" style="font-size:10px"></i></div>
    </button>`;
  }).join('');

  return `
    <div class="sb-logo">${getLogoHTML(brand.id, 'sm')}</div>
    <nav class="sb-nav">${navHTML}</nav>
    <div class="emp-section">
      <div class="emp-lbl">Empresa activa</div>
      ${empHTML}
    </div>
    <div class="sb-footer">
      <div class="user-chip">
        <div class="user-av" style="background:${brand.accent};color:${brand.accentText}">${initials}</div>
        <div>
          <div class="user-name">${user.name}</div>
          <div class="user-email">${user.email}</div>
        </div>
      </div>
      <button class="logout-btn" onclick="logout()"><i class="ti ti-logout"></i> Salir</button>
    </div>`;
}
