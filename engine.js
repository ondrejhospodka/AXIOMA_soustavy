// ── AXIOMA LITE — Soustavy rovnic ────────────────────────────────
// Zjednodušená verze bez SIM, hintů a feedbacků.
// Zachován vizuál, XP, levely, baterie, achievementy, lockdown→karanténa.
// S variantami A/B/C/D a Google Sheets trackingem.

// ── ULOŽENÍ: localStorage (bez Firebase) ─────────────────────────

// ── VARIANTA A/B/C/D z URL ──────────────────────────────────────
const URL_PARAMS = new URLSearchParams(window.location.search);
const VARIANT = (['A','B','C','D'].includes((URL_PARAMS.get('variant')||'').toUpperCase()))
  ? URL_PARAMS.get('variant').toUpperCase() : 'A';

// ── TRACKING: Google Sheets webhook ─────────────────────────────
const TRACKING_URL = 'https://script.google.com/macros/s/AKfycbwruhAm4_KZBBsIJ1dWdokgkujjOcm18Lc4q1oOC8RacfBRkwM9KnRtCwCqf5beSZH0qA/exec' || '';
function trackEvent(eventType, data) {
  if (!TRACKING_URL) return;
  const payload = {
    timestamp: new Date().toISOString(),
    student: Engine.studentName || 'anonym',
    variant: VARIANT,
    event: eventType,
    ...data
  };
  try {
    fetch(TRACKING_URL, {
      method: 'POST', mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).catch(() => {});
  } catch(e) {}
}

// ── HELPER: Vrátí formuli a řešení pro aktuální variantu ────────
function getVariantData(question) {
  if (question.variants && question.variants[VARIANT]) {
    return question.variants[VARIANT];
  }
  return { formula: question.formula, solution: question.solution };
}

// ── LEVELS (přeškálované pro ~25 příkladů, ~660 XP max) ─────────
const LEVELS = [
  { level: 0, name: 'GUEST',       xp: 0   },
  { level: 1, name: 'SCRIPT_KID',  xp: 40  },
  { level: 2, name: 'INFILTRATOR', xp: 100 },
  { level: 3, name: 'ANALYST',     xp: 200 },
  { level: 4, name: 'CRACKER',     xp: 350 },
  { level: 5, name: 'HACKER',      xp: 530 },
];

// ── ACHIEVEMENTS ─────────────────────────────────────────────────
const ACHIEVEMENTS = [
  {
    id: 'ACH_FIRST', name: 'FIRST_BREACH', secret: false,
    flavor: 'Přístup povolen. Systém kompromitován.',
    condition: 'Vstup do své první arény.',
    reward: { type: 'battery', amount: 1, label: '+1 Recharge Battery (+3 energie)' },
    color: '#00d2ff',
    icon: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <rect x="8" y="20" width="24" height="16" rx="3"/>
      <path d="M14 20v-5a6 6 0 0 1 12 0v1"/>
      <circle cx="20" cy="28" r="2" fill="currentColor" stroke="none"/>
      <line x1="20" y1="30" x2="20" y2="33"/>
    </svg>`,
  },
  {
    id: 'ACH_FIRST_CORRECT', name: 'ACCESS_GRANTED', secret: false,
    flavor: 'Průnik potvrzen. Cesta do systému otevřena.',
    condition: 'Správně vyřeš svůj první firewall.',
    reward: { type: 'xp', amount: 10, label: '+10 XP' },
    color: '#2ecc8a',
    icon: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="4" y="4" width="32" height="32" rx="3"/>
      <polyline points="11,20 17,27 29,13" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'ACH_BUY_LIFE', name: 'RESOURCE_ALLOCATION', secret: false,
    flavor: 'Přesměrování zdrojů schváleno.',
    condition: 'Nakup si nový pokus za XP.',
    reward: { type: 'xp', amount: 5, label: '+5 XP cashback' },
    color: '#00d2ff',
    icon: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="20,4 33,11 33,25 20,32 7,25 7,11"/>
      <text x="20" y="22" font-family="monospace" font-size="11" fill="currentColor" stroke="none" text-anchor="middle">¤</text>
    </svg>`,
  },
  {
    id: 'ACH_LAST_STAND', name: 'LAST_STAND', secret: false,
    flavor: 'Jeden pokus. Jeden průnik. Stačilo.',
    condition: 'Správně odpověz, když ti zbývá právě 1 pokus.',
    reward: { type: 'xp', amount: 15, label: '+15 XP' },
    color: '#ff3b6a',
    icon: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 4 L34 10 L34 22 Q34 32 20 37 Q6 32 6 22 L6 10 Z"/>
      <text x="20" y="27" font-family="monospace" font-size="16" font-weight="bold" fill="currentColor" stroke="none" text-anchor="middle">1</text>
    </svg>`,
  },
  {
    id: 'ACH_PERSISTENCE', name: 'PERSISTENCE', secret: false,
    flavor: 'Systém testoval tvou vůli. Prošels.',
    condition: 'Správně vyřeš příklad, na kterém jsi předtím dvakrát selhal.',
    reward: { type: 'xp', amount: 15, label: '+15 XP' },
    color: '#f7b84f',
    icon: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M32 12 A13 13 0 1 0 35 22"/>
      <polyline points="35,12 35,22 25,22"/>
      <polyline points="22,23 25,27 31,21" stroke="#2ecc8a" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'ACH_STREAK', name: 'ZERO_RESISTANCE', secret: false,
    flavor: 'Firewall se vzdal. Odpor = 0.',
    condition: 'Vyřeš 10 příkladů za sebou správně bez jediné chyby.',
    reward: { type: 'xp', amount: 10, label: '+10 XP' },
    color: '#f7b84f',
    icon: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="22,4 14,20 20,20 18,36 26,20 20,20 22,4"/>
    </svg>`,
  },
  {
    id: 'ACH_SECTOR', name: 'SECTOR_CLEAR', secret: false,
    flavor: 'Sektor pod kontrolou.',
    condition: 'Vyřeš všechny firewally v jedné sekci.',
    reward: { type: 'xp', amount: 20, label: '+20 XP' },
    color: '#00d2ff',
    icon: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <rect x="4" y="4" width="14" height="14" rx="1"/>
      <rect x="22" y="4" width="14" height="14" rx="1"/>
      <rect x="4" y="22" width="14" height="14" rx="1"/>
      <rect x="22" y="22" width="14" height="14" rx="1"/>
      <polyline points="25,29 28,32 34,26" stroke="#2ecc8a" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'ACH_PHOENIX', name: 'PHOENIX', secret: true,
    flavor: 'Po pádu — 3 průniky bez zaváhání. Systém respektuje.',
    condition: 'Po lockdownu vyřeš 3 firewally v řadě bez chyby.',
    reward: { type: 'battery', amount: 1, label: '+1 Recharge Battery (+3 energie)' },
    color: '#f7b84f',
    icon: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 36 C12 28 6 20 10 12 C12 8 16 4 20 4 C24 4 28 8 30 12 C34 20 28 28 20 36"/>
      <path d="M16 20 L20 12 L24 20" stroke-width="2.5"/>
      <line x1="20" y1="12" x2="20" y2="28"/>
    </svg>`,
  },
  {
    id: 'ACH_IRON_WILL', name: 'IRON_WILL', secret: true,
    flavor: 'Lockdown nestačil. Sekce dokončena navzdory všemu.',
    condition: 'Dokonči celou sekci, ve které jsi zažil lockdown.',
    reward: { type: 'battery', amount: 1, label: '+1 Recharge Battery (+3 energie)' },
    color: '#ff3b6a',
    icon: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 4 L34 10 L34 22 Q34 32 20 37 Q6 32 6 22 L6 10 Z"/>
      <path d="M15 18 L20 28 L25 18" stroke-width="2.5"/>
      <line x1="20" y1="10" x2="20" y2="28" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'ACH_CLEAN', name: 'CLEAN_SWEEP', secret: false,
    flavor: 'Nulová chybovost. Systém respektuje.',
    condition: 'Vyřeš celou sekci bez jediné chyby.',
    reward: { type: 'battery', amount: 1, label: '+1 Recharge Battery (+3 energie)' },
    color: '#2ecc8a',
    icon: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 4 L33 10 L33 22 Q33 32 20 37 Q7 32 7 22 L7 10 Z"/>
      <polyline points="13,20 18,26 28,14"/>
    </svg>`,
  },
  {
    id: 'ACH_ALL', name: 'SYSTEM_OVERRIDE', secret: false,
    flavor: 'Všechny firewally padly. Soustavy zvládnuty.',
    condition: 'Vyřeš všech 25 firewallů.',
    color: '#ff3b6a',
    icon: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <circle cx="20" cy="15" r="7"/>
      <path d="M13 15 Q12 22 8 28 L32 28 Q28 22 27 15"/>
      <line x1="14" y1="28" x2="12" y2="34"/>
      <line x1="26" y1="28" x2="28" y2="34"/>
      <line x1="10" y1="34" x2="30" y2="34"/>
    </svg>`,
  },
];

function renderMath() {
  if (typeof MathJax !== 'undefined' && MathJax.typesetPromise) {
    MathJax.typesetPromise().catch((err) => console.error('MathJax error:', err));
  } else { setTimeout(renderMath, 100); }
}

function getDefaultState() {
  return JSON.parse(JSON.stringify({
    xp: 0, clearedNodes: [], hp: 5, maxHp: 5, batteries: 0,
    achievements: [], streak: 0, correctAfterLockdown: -1,
    deathsPerQuestion: {}, errorsInRegion: {}, lockdownsInRegion: {},
    cleanRegionCount: 0, celebratedModules: [], maxLevelEver: 0,
    lastPlayDate: null, dailyStreak: 0,
    endgameSeen: false, onboardingSeen: false, totalDeaths: 0,
    firstLockdownSeen: false,
    quarantineSolved: 0  // kolik karanténních příkladů žák vyřešil v aktuálním lockdownu
  }));
}

function getTodayISO() { return new Date().toISOString().slice(0, 10); }
function getYesterdayISO() { return new Date(Date.now() - 86400000).toISOString().slice(0, 10); }

const Engine = {
  state: getDefaultState(),
  currentRegionId: null,

  init: function() {
    const urlEmail = URL_PARAMS.get('email') || '';
    this.saveKey = urlEmail ? 'axioma_sr_' + urlEmail.toLowerCase().trim() : 'axioma_sr_save';
    this.studentName = '';
    document.getElementById('view-map').classList.add('active');
    this.loadState().then(() => {
      this.updateUI();
      this.generateBlueprint();
      this.renderXPBar();
      this.renderStreakPanel();
      if (!this.state.onboardingSeen) this.showOnboarding();
    });
  },

  showOnboarding: function() {
    const overlay = document.createElement('div');
    overlay.id = 'onboarding-overlay';
    overlay.innerHTML = `
      <div class="onboarding-box">
        <div class="onboarding-tag">[ PŘÍSTUP UDĚLEN — INICIALIZACE ]</div>
        <div class="onboarding-lines">
          <div class="onboarding-line">
            <label style="color:var(--neon-cyan);font-family:'DM Mono',monospace;font-size:0.9em">Zadej své jméno:</label>
            <input type="text" id="onboarding-name" class="open-input-field" style="margin-top:6px;width:100%;max-width:280px" placeholder="Jméno a příjmení" autocomplete="off" />
          </div>
          <div class="onboarding-line">Klikni na sekci na mapě a vyřeš soustavu rovnic.</div>
          <div class="onboarding-line">Každá chyba stojí 1 energii. Máš jich 5.</div>
          <div class="onboarding-line">Na nule nastane LOCKDOWN — karanténa a reset.</div>
          <div class="onboarding-line">Sekce se odemykají postupně: 01 → 02 → 03 → 04 → 05.</div>
          <div class="onboarding-line">Za správné odpovědi sbíráš XP a postupuješ na další levely.</div>
          <div class="onboarding-line" style="color:var(--neon-cyan)">Máš 3 dny: pátek, sobota, neděle. Buduj streak!</div>
        </div>
        <button class="btn-primary onboarding-btn" onclick="Engine.closeOnboarding()">&gt; VSTOUPIT DO SYSTÉMU</button>
      </div>`;
    document.body.appendChild(overlay);
    setTimeout(() => {
      const inp = document.getElementById('onboarding-name');
      if (inp) inp.focus();
    }, 200);
  },

  closeOnboarding: function() {
    const nameInput = document.getElementById('onboarding-name');
    const name = nameInput ? nameInput.value.trim() : '';
    if (!name) {
      if (nameInput) nameInput.classList.add('input-error');
      return;
    }
    this.studentName = name;
    this.state.studentName = name;
    const overlay = document.getElementById('onboarding-overlay');
    if (overlay) overlay.remove();
    this.state.onboardingSeen = true;
    this.saveState();
    trackEvent('session_start', { sections: GameData.config.sectionsTotal });
  },

  showRules: function() {
    const overlay = document.createElement('div');
    overlay.id = 'onboarding-overlay';
    overlay.innerHTML = `
      <div class="onboarding-box">
        <div class="onboarding-tag">[ PRAVIDLA SYSTÉMU ]</div>
        <div class="onboarding-lines">
          <div class="onboarding-line">Klikni na sekci na mapě a vyřeš soustavu rovnic.</div>
          <div class="onboarding-line">Každá chyba stojí 1 energii. Máš jich 5.</div>
          <div class="onboarding-line">Na nule nastane LOCKDOWN — karanténa a reset energie na 3.</div>
          <div class="onboarding-line">Energii lze dobít: DOBÍT ENERGII (−20 XP) nebo z Baterie (po level-upu).</div>
          <div class="onboarding-line">Sekce se odemykají postupně: 01 → 02 → 03 → 04 → 05.</div>
          <div class="onboarding-line" style="color:var(--neon-red)">⚠ LOCKDOWN PENALTY: každý LOCKDOWN odečte XP.</div>
        </div>
        <button class="btn-primary onboarding-btn" onclick="document.getElementById('onboarding-overlay').remove()">&gt; ZAVŘÍT</button>
      </div>`;
    document.body.appendChild(overlay);
  },

  switchView: function(viewId) {
    let pendingCelebration = null;
    if (viewId === 'view-map' && this.currentRegionId && this.currentRegionId !== 'quarantine') {
      const rid = this.currentRegionId;
      if (this.isRegionCleared(rid) && !this.state.celebratedModules.includes(rid)) {
        pendingCelebration = rid;
        this.state.celebratedModules.push(rid);
        this.saveState();
      }
    }
    document.querySelectorAll('.view').forEach(el => el.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    if(viewId === 'view-map') this.generateBlueprint();
    if(viewId === 'view-arena') renderMath();
    if (pendingCelebration) this.showModuleClearedPanel(pendingCelebration);
  },

  updateUI: function() {
    const hpContainer = document.getElementById('res-hp');
    let attempts = '';
    for (let i = 0; i < this.state.maxHp; i++) {
      attempts += `<span class="attempt-box${i < this.state.hp ? '' : ' lost'}"></span>`;
    }
    const batCount = this.state.batteries || 0;
    const batHtml = batCount > 0
      ? `<span class="battery-indicator pulse" onclick="Engine.useBattery()" title="Klikni pro +3 energie">⚡×${batCount}</span>`
      : `<span class="battery-indicator dim">⚡×0</span>`;
    hpContainer.innerHTML = `ENERGY: ${attempts} ${batHtml}`;
    document.getElementById('res-xp').innerText = this.state.xp;
    const levelEl = document.getElementById('res-level');
    if (levelEl) {
      const { current } = this.getLevelInfo(this.state.xp);
      levelEl.textContent = `LVL ${current.level} // ${current.name}`;
    }
    const rcEl = document.getElementById('restart-count');
    if (rcEl) {
      const restartKey = (this.saveKey || 'axioma_sr_save') + '_restarts';
      const count = parseInt(localStorage.getItem(restartKey) || '0');
      rcEl.textContent = count > 0 ? `↺ ${count}×` : '';
    }
  },

  getLevelInfo: function(xp) {
    let idx = 0;
    for (let i = LEVELS.length - 1; i >= 0; i--) {
      if (xp >= LEVELS[i].xp) { idx = i; break; }
    }
    return { current: LEVELS[idx], next: LEVELS[idx + 1] || null };
  },

  renderXPBar: function() {
    const container = document.getElementById('map-xp-bar');
    if (!container) return;
    const xp = this.state.xp;
    const { current, next } = this.getLevelInfo(xp);

    let xpBarHTML;
    if (!next) {
      xpBarHTML = `
        <div class="xp-bar-top">
          <span class="xp-lvl-badge" style="border-color:#ffd700;color:#ffd700">LVL ${current.level}</span>
          <span class="xp-lvl-name" style="color:#ffd700">${current.name}</span>
          <span class="xp-lvl-next" style="color:#ffd700">// PŘÍSTUP: MAXIMÁLNÍ</span>
        </div>
        <div class="xp-bar-track">
          <div class="xp-bar-fill" style="width:100%;background:#ffd700;box-shadow:0 0 12px #ffd700"></div>
          <span class="xp-bar-label">${xp} XP</span>
        </div>`;
    } else {
      const fromXp = xp - current.xp;
      const totalXp = next.xp - current.xp;
      const pct = Math.min(100, Math.round((fromXp / totalXp) * 100));
      xpBarHTML = `
        <div class="xp-bar-top">
          <span class="xp-lvl-badge">LVL ${current.level}</span>
          <span class="xp-lvl-name">${current.name}</span>
          <span class="xp-lvl-next">→ ${next.name} (LVL ${next.level}) &nbsp;|&nbsp; ${next.xp - xp} XP</span>
        </div>
        <div class="xp-bar-track">
          <div class="xp-bar-fill" style="width:${pct}%"></div>
          <span class="xp-bar-label">${fromXp} / ${totalXp} XP</span>
        </div>`;
    }

    const totalPossibleXP = LEVELS[LEVELS.length - 1].xp;
    const potPct = totalPossibleXP > 0 ? Math.min(100, Math.round((xp / totalPossibleXP) * 100)) : 0;
    const remaining = Math.max(0, totalPossibleXP - xp);
    const levelsLeft = next ? (LEVELS.length - 1 - current.level) : 0;
    const LEVEL_COLORS = ['#3a3a6a','#0077bb','#00b4a8','#2ecc8a','#f7b84f','#ffd700'];
    const potSegments = LEVELS.map((lvl, i) => {
      if (lvl.xp >= totalPossibleXP) return '';
      const segEnd = LEVELS[i + 1] ? LEVELS[i + 1].xp : totalPossibleXP;
      const l = ((lvl.xp / totalPossibleXP) * 100).toFixed(2);
      const w = (((Math.min(segEnd, totalPossibleXP) - lvl.xp) / totalPossibleXP) * 100).toFixed(2);
      return `<div style="position:absolute;top:0;left:${l}%;width:${w}%;height:100%;background:${LEVEL_COLORS[i] || '#888'}"></div>`;
    }).join('');
    const potTicks = LEVELS.slice(1).map(lvl => {
      if (lvl.xp <= 0 || lvl.xp >= totalPossibleXP) return '';
      const l = ((lvl.xp / totalPossibleXP) * 100).toFixed(2);
      return `<div style="position:absolute;top:0;left:${l}%;width:1px;height:100%;background:rgba(0,0,0,0.55);z-index:2"></div>`;
    }).join('');
    const potOverlay = potPct < 100
      ? `<div style="position:absolute;top:0;left:${potPct}%;width:${100 - potPct}%;height:100%;background:rgba(4,7,18,0.78);z-index:3"></div>`
      : '';
    const compBarHTML = `
      <div class="xp-bar-top" style="margin-top:10px">
        <span class="xp-lvl-badge" style="border-color:#f7b84f;color:#f7b84f">POTENCIÁL</span>
        <span class="xp-lvl-next">${levelsLeft > 0 ? `ještě ${levelsLeft} levelů · ` : '// MAX LEVEL · '}zbývá ${remaining} XP</span>
      </div>
      <div class="xp-bar-track">
        ${potSegments}${potTicks}${potOverlay}
        <span class="xp-bar-label" style="z-index:4;mix-blend-mode:normal;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,0.9)">${xp} / ${totalPossibleXP} XP</span>
      </div>`;
    container.innerHTML = `<div class="xp-bar-wrap">${xpBarHTML}${compBarHTML}</div>`;
  },

  showLevelUp: function(levelData) {
    this.state.batteries = (this.state.batteries || 0) + 1;
    this.saveState();
    this.updateUI();
    const toast = document.getElementById('level-up-toast');
    if (!toast) return;
    toast.innerHTML = `<span class="toast-tag">[ LEVEL UP ]</span><span class="toast-lvlname">${levelData.name}</span><span class="toast-lvlnum">LVL ${levelData.level}</span><span class="toast-battery">⚡ +1 RECHARGE BATTERY (+3 energie)</span>`;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4500);
    this.renderXPBar();
  },

  unlockAchievement: function(id) {
    if (this.state.achievements.includes(id)) return;
    const ach = ACHIEVEMENTS.find(a => a.id === id);
    if (!ach) return;
    this.state.achievements.push(id);
    let rewardHtml = '';
    if (ach.reward) {
      const r = ach.reward;
      if (r.type === 'xp') { this.state.xp += r.amount; }
      else if (r.type === 'battery') { this.state.batteries = (this.state.batteries || 0) + r.amount; }
      else if (r.type === 'maxHp') { this.state.maxHp += r.amount; this.state.hp += r.amount; }
      rewardHtml = `<div class="ach-toast-reward" style="color:${ach.color};margin-top:4px;font-family:'DM Mono',monospace;font-size:0.85em;">▸ ${r.label}</div>`;
    }
    this.saveState();
    this.updateUI();
    const toast = document.getElementById('ach-toast');
    if (!toast) return;
    toast.style.borderColor = ach.color;
    toast.style.boxShadow = `0 0 20px ${ach.color}44`;
    toast.innerHTML = `
      <span class="ach-toast-icon" style="color:${ach.color}">${ach.icon}</span>
      <div>
        <div class="ach-toast-tag">[ ACHIEVEMENT UNLOCKED ]</div>
        <div class="ach-toast-name" id="ach-scramble-target" style="color:${ach.color}"></div>
        <div class="ach-toast-flavor">${ach.flavor}</div>
        ${rewardHtml}
      </div>`;
    toast.classList.add('show');
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_#@%';
    const target = document.getElementById('ach-scramble-target');
    const finalText = ach.name;
    let iteration = 0;
    const interval = setInterval(() => {
      if (!target) { clearInterval(interval); return; }
      target.textContent = finalText.split('').map((char, i) => {
        if (char === '_') return '_';
        if (i < iteration) return finalText[i];
        return chars[Math.floor(Math.random() * chars.length)];
      }).join('');
      if (iteration >= finalText.length) clearInterval(interval);
      iteration += 0.5;
    }, 40);
    setTimeout(() => toast.classList.remove('show'), 4500);
  },

  checkAchievements: function(context) {
    const s = this.state;
    const u = (id) => !s.achievements.includes(id);

    if (context === 'correct') {
      if (u('ACH_FIRST_CORRECT')) this.unlockAchievement('ACH_FIRST_CORRECT');
      if (u('ACH_STREAK') && s.streak >= 10) this.unlockAchievement('ACH_STREAK');
      if (u('ACH_LAST_STAND') && s.hp === 1) this.unlockAchievement('ACH_LAST_STAND');
      const qid = Arena.currentQuestion?.id;
      if (qid && u('ACH_PERSISTENCE') && (s.deathsPerQuestion[qid] || 0) >= 2) this.unlockAchievement('ACH_PERSISTENCE');
      if (u('ACH_PHOENIX') && s.correctAfterLockdown >= 3) this.unlockAchievement('ACH_PHOENIX');
    }
    if (context === 'buy_life') {
      if (u('ACH_BUY_LIFE')) this.unlockAchievement('ACH_BUY_LIFE');
    }
    if (context === 'region_clear') {
      if (u('ACH_SECTOR')) this.unlockAchievement('ACH_SECTOR');
      if (u('ACH_IRON_WILL') && s.lockdownsInRegion[this.currentRegionId]) this.unlockAchievement('ACH_IRON_WILL');
      if (!s.errorsInRegion[this.currentRegionId]) {
        s.cleanRegionCount = (s.cleanRegionCount || 0) + 1;
        this.saveState();
        if (u('ACH_CLEAN')) this.unlockAchievement('ACH_CLEAN');
      }
    }
    if (context === 'xp_change') {
      const total = GameData.questions.filter(q => !q.isQuarantine).length;
      const solved = s.clearedNodes.length;
      if (u('ACH_ALL') && solved >= total) {
        this.unlockAchievement('ACH_ALL');
        setTimeout(() => this.showPreEndgame(), 5000);
      }
    }
    if (context === 'wrong') {
      const qid = Arena.currentQuestion?.id;
      if (qid) {
        s.deathsPerQuestion[qid] = (s.deathsPerQuestion[qid] || 0) + 1;
      }
      if (this.currentRegionId) s.errorsInRegion[this.currentRegionId] = true;
      this.saveState();
    }
  },

  showAchievements: function() {
    const container = document.getElementById('ach-grid');
    if (!container) return;
    const unlocked = this.state.achievements;
    container.innerHTML = ACHIEVEMENTS.map(ach => {
      const isUnlocked = unlocked.includes(ach.id);
      const isSecret = ach.secret && !isUnlocked;
      const conditionText = isSecret ? 'Podmínky utajeny.' : ach.condition;
      const rewardText = (!isSecret && ach.reward) ? `<div class="ach-reward-label">Odměna: ${ach.reward.label}</div>` : '';
      return `
        <div class="ach-card ${isUnlocked ? 'unlocked' : 'locked'}" style="${isUnlocked ? `--ach-color:${ach.color}` : ''}">
          <div class="ach-icon">${isSecret ? `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2"><text x="20" y="26" font-size="18" text-anchor="middle" fill="currentColor" stroke="none">?</text></svg>` : ach.icon}</div>
          <div class="ach-info">
            <div class="ach-name">${isSecret ? '???????????' : ach.name}</div>
            <div class="ach-flavor">${isSecret ? '???' : ach.flavor}</div>
            <div class="ach-condition">${conditionText}</div>
            ${rewardText}
          </div>
          ${isUnlocked ? '<div class="ach-check">✓</div>' : ''}
        </div>`;
    }).join('');
    this.switchView('view-achievements');
  },

  getClearedSectionsCount: function() {
    let count = 0;
    GameData.regions.forEach(r => {
      if (!r.hidden && this.isRegionCleared(r.id)) count++;
    });
    return count;
  },

  isRegionCleared: function(regionId) {
    const regionQs = GameData.questions.filter(q => q.regionId === regionId && !q.isQuarantine);
    if (regionQs.length === 0) return false;
    return regionQs.every(q => this.state.clearedNodes.includes(q.id));
  },

  getRegionProgress: function(regionId) {
    const regionQs = GameData.questions.filter(q => q.regionId === regionId && !q.isQuarantine);
    const total = regionQs.length;
    const solved = regionQs.filter(q => this.state.clearedNodes.includes(q.id)).length;
    return { solved, total };
  },

  isRegionUnlocked: function(region) {
    if (region.hidden) return false;
    if (!region.unlockAfter) return true;
    return this.isRegionCleared(region.unlockAfter);
  },

  buyBypass: function() {
    if (this.state.hp >= this.state.maxHp) {
      alert("Energie je plná. Dobíjení není třeba.");
      return;
    }
    if (this.state.xp >= GameData.config.bypassCost) {
      this.state.xp -= GameData.config.bypassCost;
      this.state.hp += 1;
      this.saveState();
      this.updateUI();
      this.checkAchievements('buy_life');
      alert(`+1 energie. Stav: ${this.state.hp}/${this.state.maxHp}.`);
    } else {
      alert("Nedostatek XP.");
    }
  },

  useBattery: function() {
    if (Arena.quarantineMode) {
      alert("Systém zablokován. Dokonči karanténu.");
      return;
    }
    if (!this.state.batteries || this.state.batteries <= 0) {
      alert("Nemáte žádnou Recharge Battery.");
      return;
    }
    if (this.state.hp >= this.state.maxHp) {
      alert("Energie je plná.");
      return;
    }
    this.state.batteries -= 1;
    this.state.hp = Math.min(this.state.hp + 3, this.state.maxHp);
    this.saveState();
    this.updateUI();
    alert(`Recharge Battery použita. +3 energie → ${this.state.hp}/${this.state.maxHp}.`);
  },

  // ── KRUHOVÁ MAPA (jako originální AXIOMA) ──────────────────────
  generateBlueprint: function() {
    const svg = document.getElementById('blueprint-svg');
    const modules = GameData.regions.filter(r => !r.hidden);
    const N = modules.length;
    const cx = 375, cy = 350, R = 185;
    const clearedCount = this.getClearedSectionsCount();
    const totalModules = modules.length;
    const totalBossCount = GameData.questions.filter(q => !q.isQuarantine).length;
    const solvedBossCount = this.state.clearedNodes.length;
    const allCleared = solvedBossCount >= totalBossCount;

    // Polohy uzlů rovnoměrně na kružnici (od 12 hodin po směru hodinových ručiček)
    const nodes = modules.map((_, i) => {
      const a = -Math.PI / 2 + i * 2 * Math.PI / N;
      return { x: Math.round(cx + R * Math.cos(a)), y: Math.round(cy + R * Math.sin(a)) };
    });

    let h = `
      <defs>
        <filter id="gg" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="5" result="b"/><feComposite in="SourceGraphic" in2="b" operator="over"/>
        </filter>
        <filter id="gr" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4" result="b"/><feComposite in="SourceGraphic" in2="b" operator="over"/>
        </filter>
        <filter id="gb" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="14" result="b"/><feComposite in="SourceGraphic" in2="b" operator="over"/>
        </filter>
        <filter id="gc" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3" result="b"/><feComposite in="SourceGraphic" in2="b" operator="over"/>
        </filter>
        <filter id="fog1" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="22"/>
        </filter>
        <filter id="fog2" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="9"/>
        </filter>
      </defs>

      <!-- Mlhová kružnice – tři vrstvená halo -->
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#00d2ff" stroke-width="90" filter="url(#fog1)" opacity="0.07"/>
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#00b4d8" stroke-width="50" filter="url(#fog2)" opacity="0.13"/>
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#00d2ff" stroke-width="16" filter="url(#fog2)" opacity="0.22"/>
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#7ae7ff" stroke-width="2" filter="url(#gc)" opacity="0.35"/>

      <!-- Otáčející se přerušovaný prsten (CERN styl) -->
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#00d2ff" stroke-width="1.5"
              stroke-dasharray="7,12" class="spin-ring" opacity="0.55"/>

      <!-- Vnitřní tmavý kruh -->
      <circle cx="${cx}" cy="${cy}" r="100" fill="#060913" stroke="#0d1e38" stroke-width="1.5"/>
      <circle cx="${cx}" cy="${cy}" r="100" fill="none" stroke="#00d2ff" stroke-width="0.8"
              stroke-dasharray="2,16" opacity="0.18"/>

      <!-- Sonarový pulz ze středu -->
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#00d2ff" stroke-width="1.2" class="sonar-pulse"/>
    `;

    // Obloukové spoje mezi sousedními uzly
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      const ni = nodes[i], nj = nodes[j];
      const cA = this.isRegionCleared(modules[i].id);
      const cB = this.isRegionCleared(modules[j].id);
      const lit = cA && cB;
      h += `<path d="M ${ni.x} ${ni.y} A ${R} ${R} 0 0 1 ${nj.x} ${nj.y}"
              fill="none" stroke="${lit ? '#2ecc8a' : '#0b1e2e'}"
              stroke-width="${lit ? 5 : 4}"
              ${lit ? 'filter="url(#gg)"' : ''}/>`;
    }

    // Paprsky ze středu k uzlům
    modules.forEach((_, idx) => {
      const pos = nodes[idx];
      h += `<line x1="${cx}" y1="${cy}" x2="${pos.x}" y2="${pos.y}"
              stroke="#00d2ff" stroke-width="0.8" opacity="0.18"/>`;
    });

    // Střed: progress display
    const barW = 140, barH = 13;
    const barX = cx - barW / 2;
    const barY = cy + 22;
    const fillW = Math.round(barW * Math.min(clearedCount / totalModules, 1));
    const mCol = allCleared ? '#2ecc8a' : '#e2e8f0';
    const mFilt = allCleared ? 'filter="url(#gg)"' : '';

    h += `
      <text x="${cx}" y="${cy - 48}" fill="#64748b" font-family="DM Mono"
            font-size="9" text-anchor="middle" letter-spacing="3">SOUSTAVY ROVNIC</text>
      <text x="${cx}" y="${cy - 22}" fill="${mCol}" font-family="Inter"
            font-size="18" font-weight="800" text-anchor="middle" letter-spacing="3" ${mFilt}>
        ${allCleared ? 'DOKONČENO' : `${solvedBossCount} / ${totalBossCount}`}
      </text>
      <line x1="${cx-50}" y1="${cy-10}" x2="${cx+50}" y2="${cy-10}" stroke="#1a2544" stroke-width="1"/>
      <text x="${cx}" y="${cy+10}" fill="#64748b" font-family="DM Mono"
            font-size="9" text-anchor="middle">${clearedCount} / ${totalModules} sekcí</text>

      <!-- Progress bar -->
      <rect x="${barX}" y="${barY}" width="${barW}" height="${barH}" rx="4"
            fill="#0c1222" stroke="#1a2544" stroke-width="1"/>
      ${fillW > 0 ? `<rect x="${barX}" y="${barY}" width="${Math.max(fillW, 8)}" height="${barH}" rx="4"
            fill="#2ecc8a" filter="url(#gg)"/>` : ''}
      <text x="${cx}" y="${barY + barH/2 + 1}" fill="${fillW > barW/2 ? '#001a0f' : '#2ecc8a'}"
            font-family="DM Mono" font-size="9" font-weight="bold"
            text-anchor="middle" dominant-baseline="middle">
        ${Math.round((clearedCount / totalModules) * 100)} %
      </text>
    `;

    if (allCleared && !this.state.endgameSeen) {
      h += `
        <text x="${cx}" y="${barY + 32}" fill="#2ecc8a" font-family="DM Mono"
              font-size="10" text-anchor="middle" filter="url(#gc)" style="cursor:pointer"
              onclick="Engine.showPreEndgame()">▶ VÝSLEDKY</text>`;
    }

    // Uzly modulů na prstenu
    const NODE_R = 22;
    const NODE_CIRC = +(2 * Math.PI * NODE_R).toFixed(3);

    modules.forEach((region, idx) => {
      const pos = nodes[idx];
      const cleared = this.isRegionCleared(region.id);
      const unlocked = this.isRegionUnlocked(region);
      const progress = this.getRegionProgress(region.id);
      const num = String(region.sectionNum).padStart(2, '0');

      if (cleared) {
        h += `
          <g class="lock-group" data-region="${region.id}" onclick="Engine.showRegion('${region.id}')" style="cursor:pointer">
            <circle cx="${pos.x}" cy="${pos.y}" r="${NODE_R}" fill="#09200f" stroke="#2ecc8a"
                    stroke-width="2.5" filter="url(#gg)"/>
            <circle class="pulse-halo-green" cx="${pos.x}" cy="${pos.y}" r="${NODE_R}" fill="none"
                    stroke="#2ecc8a" stroke-width="9" opacity="0" filter="url(#fog2)"
                    style="pointer-events:none"/>
            <text x="${pos.x}" y="${pos.y}" fill="#2ecc8a" font-family="DM Mono"
                  font-size="11" font-weight="bold"
                  text-anchor="middle" dominant-baseline="middle" style="pointer-events:none"
                  filter="url(#gg)">${num}</text>
          </g>`;
      } else if (unlocked) {
        const arcLength = progress.total > 0
          ? +((progress.solved / progress.total) * NODE_CIRC).toFixed(3) : 0;
        const col = region.color;
        h += `
          <g class="lock-group" data-region="${region.id}" onclick="Engine.showRegion('${region.id}')" style="cursor:pointer">
            <title>${region.name} (${progress.solved}/${progress.total})</title>
            <circle cx="${pos.x}" cy="${pos.y}" r="${NODE_R}" fill="#160510" stroke="${col}"
                    stroke-width="2.5" filter="url(#gr)" class="pulse-node"/>
            ${arcLength > 0 ? `
            <circle cx="${pos.x}" cy="${pos.y}" r="${NODE_R}" fill="none" stroke="#2ecc8a"
                    stroke-width="2.5" filter="url(#gg)"
                    stroke-dasharray="${arcLength} ${NODE_CIRC}"
                    transform="rotate(-90 ${pos.x} ${pos.y})"/>` : `
            <circle class="pulse-halo-red" cx="${pos.x}" cy="${pos.y}" r="${NODE_R}" fill="none"
                    stroke="${col}" stroke-width="9" opacity="0" filter="url(#fog2)"
                    style="pointer-events:none"/>`}
            <text x="${pos.x}" y="${pos.y}" fill="${col}" font-family="DM Mono"
                  font-size="11" font-weight="bold"
                  text-anchor="middle" dominant-baseline="middle" style="pointer-events:none"
                  filter="url(#gr)">${num}</text>
          </g>`;
      } else {
        // Zamčený
        h += `
          <g style="cursor:not-allowed;opacity:0.35">
            <circle cx="${pos.x}" cy="${pos.y}" r="${NODE_R}" fill="#0c1222" stroke="#1a2544"
                    stroke-width="2"/>
            <text x="${pos.x}" y="${pos.y}" fill="#1a2544" font-family="DM Mono"
                  font-size="14" text-anchor="middle" dominant-baseline="middle">🔒</text>
          </g>`;
      }
    });

    svg.innerHTML = h;
    this.renderXPBar();

    // ── Legenda — HTML sidebar ─────────────────────────────────────
    const sidebar = document.getElementById('legend-sidebar');
    if (!sidebar) return;
    let legendHTML = `<div class="legend-header"><h3>SEKCE</h3></div>`;

    modules.forEach((region) => {
      const cleared = this.isRegionCleared(region.id);
      const unlocked = this.isRegionUnlocked(region);
      const progress = this.getRegionProgress(region.id);
      const col = cleared ? '#2ecc8a' : (unlocked ? region.color : '#1a2544');
      const status = cleared
        ? '✓ PROLOMENO'
        : (unlocked
            ? (progress.solved > 0 ? `${progress.solved}/${progress.total} vyřešeno` : '▶ FIREWALL AKTIVNÍ')
            : '🔒 ZAMČENO');
      const num = String(region.sectionNum).padStart(2, '0');
      const sName = region.name.replace(/^\d+: /, '');
      const clickable = unlocked || cleared;

      const LR = 9;
      const LCIRC = +(2 * Math.PI * LR).toFixed(3);
      const arcLen = progress.total > 0
        ? +((progress.solved / progress.total) * LCIRC).toFixed(3) : 0;
      const arcSVG = (!cleared && arcLen > 0) ? `
        <circle cx="11" cy="11" r="${LR}" fill="none" stroke="#2ecc8a"
                stroke-width="2.5" stroke-dasharray="${arcLen} ${LCIRC}"
                transform="rotate(-90 11 11)"/>` : '';
      const glowFilter = cleared ? 'style="filter: drop-shadow(0 0 5px #2ecc8a)"' : '';

      legendHTML += `
        <div class="legend-item" data-legend-item="${region.id}"
             ${clickable ? `onclick="Engine.showRegion('${region.id}')" style="cursor:pointer"` : 'style="opacity:0.4"'}>
          <div class="legend-node" ${glowFilter}>
            <svg class="arc" width="36" height="36" viewBox="0 0 22 22">
              <circle cx="11" cy="11" r="${LR}" fill="${col}"/>
              ${arcSVG}
            </svg>
            <span class="num">${num}</span>
          </div>
          <div class="legend-texts">
            <div class="legend-name" style="color:${col}">${sName}</div>
            <div class="legend-status" style="color:${col}">${status}</div>
          </div>
        </div>`;
    });

    sidebar.innerHTML = legendHTML;
  },

  showRegion: function(regionId) {
    const region = GameData.regions.find(r => r.id === regionId);
    if (!region || !this.isRegionUnlocked(region)) return;
    this.currentRegionId = regionId;
    const questions = GameData.questions.filter(q => q.regionId === regionId && !q.isQuarantine);

    document.getElementById('region-detail-name').innerText = region.name;
    const list = document.getElementById('region-encounters');
    list.innerHTML = '';

    if(questions.length === 0) {
      list.innerHTML = '<p class="text-muted">Žádné příklady v tomto sektoru.</p>';
    } else {
      questions.forEach(q => {
        const isCleared = this.state.clearedNodes.includes(q.id);
        const card = document.createElement('div');
        card.className = 'encounter-card' + (isCleared ? ' cleared' : '');
        if (!isCleared) {
          card.onclick = () => Arena.startEncounter(q.id);
        } else {
          card.onclick = () => Arena.startReview(q.id);
          card.style.cursor = 'pointer';
        }
        card.innerHTML = `
          <div class="enc-info">
            <h3>${isCleared ? '[HACKED ✓] ' : ''}${q.monsterName}</h3>
            <span class="enc-reward">Auth: ${q.reward.xp || 0}</span>
          </div>
          <div class="enc-action">${isCleared ? '> OPAKOVAT' : '> HACKNOUT'}</div>
        `;
        list.appendChild(card);
      });
    }
    this.switchView('view-region');
  },

  returnToRegion: function() {
    Arena.reviewMode = false;
    if(this.currentRegionId) this.showRegion(this.currentRegionId);
    else this.switchView('view-map');
  },

  addResources: function(xpEarned) {
    if(!xpEarned) return;
    const oldLevel = this.getLevelInfo(this.state.xp).current.level;
    const maxEver = this.state.maxLevelEver || 0;
    this.state.xp += xpEarned;
    const newLevel = this.getLevelInfo(this.state.xp).current.level;
    if (newLevel > maxEver) {
      this.state.maxLevelEver = newLevel;
    }
    this.saveState();
    setTimeout(() => {
      this.updateUI();
      if (newLevel > oldLevel && newLevel > maxEver) this.showLevelUp(LEVELS[newLevel]);
    }, 400);
  },

  saveState: function() {
    const key = this.saveKey || 'axioma_sr_save';
    try { localStorage.setItem(key, JSON.stringify(this.state)); } catch(e) {}
  },

  loadState: function() {
    const key = this.saveKey || 'axioma_sr_save';
    const defaults = getDefaultState();
    return Promise.resolve().then(() => {
      try {
        const saved = localStorage.getItem(key);
        if (saved) {
          const parsed = JSON.parse(saved);
          this.state = Object.assign(defaults, parsed);
          if (!this.state.batteries) this.state.batteries = 0;
          if (this.state.correctAfterLockdown === undefined) this.state.correctAfterLockdown = -1;
          if (!this.state.lockdownsInRegion) this.state.lockdownsInRegion = {};
          if (this.state.maxLevelEver === undefined) this.state.maxLevelEver = 0;
          if (this.state.dailyStreak === undefined) this.state.dailyStreak = 0;
          if (this.state.lastPlayDate === undefined) this.state.lastPlayDate = null;
          if (this.state.endgameSeen === undefined) this.state.endgameSeen = false;
          if (this.state.quarantineSolved === undefined) this.state.quarantineSolved = 0;
          if (this.state.studentName) this.studentName = this.state.studentName;
        }
      } catch(e) {}
    });
  },

  resetGame: function() {
    if(confirm("Opravdu chcete iniciovat System Wipe? Všechna data budou smazána.")) {
      const restartKey = (this.saveKey || 'axioma_sr_save') + '_restarts';
      const prevRestarts = parseInt(localStorage.getItem(restartKey) || '0');
      localStorage.setItem(restartKey, prevRestarts + 1);
      try { localStorage.removeItem(this.saveKey || 'axioma_sr_save'); } catch(e) {}
      this.state = getDefaultState();
      this.updateUI();
      this.generateBlueprint();
      this.renderStreakPanel();
    }
  },

  // ── SECTION CLEARED CELEBRATION ─────────────────────────────────
  showModuleClearedPanel: function(regionId) {
    const region = GameData.regions.find(r => r.id === regionId);
    const moduleName = region ? region.name : regionId.toUpperCase();
    const moduleIdx = String(region.sectionNum || 0).padStart(2, '0');
    const totalModuleXP = GameData.questions
      .filter(q => q.regionId === regionId && !q.isQuarantine)
      .reduce((sum, q) => sum + (q.reward.xp || 0), 0);
    const { current, next } = this.getLevelInfo(this.state.xp);
    const levelPct = next
      ? Math.round(((this.state.xp - current.xp) / (next.xp - current.xp)) * 100)
      : 100;

    if (!document.getElementById('mcp-style')) {
      const style = document.createElement('style');
      style.id = 'mcp-style';
      style.textContent = `
        #mcp-overlay{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.88);display:flex;align-items:center;justify-content:center;animation:mcpFadeIn 0.25s ease forwards;cursor:pointer}
        @keyframes mcpFadeIn{from{opacity:0}to{opacity:1}}
        #mcp-panel{background:#060d06;border:2px solid #2ecc8a;box-shadow:0 0 40px rgba(46,204,138,0.25),inset 0 0 60px rgba(0,0,0,0.6);width:min(520px,90vw);font-family:'Courier New',monospace;font-size:0.88rem;color:#2ecc8a;animation:mcpDrop 0.35s cubic-bezier(0.22,1,0.36,1) forwards;cursor:default}
        @keyframes mcpDrop{from{opacity:0;transform:translateY(-36px)}to{opacity:1;transform:translateY(0)}}
        .mcp-header{padding:14px 20px 10px;border-bottom:1px solid #1a4a2e;display:flex;align-items:center;justify-content:space-between}
        .mcp-header-title{font-size:1.05rem;font-weight:bold;letter-spacing:0.1em;animation:mcpBlink 0.55s step-end 6}
        @keyframes mcpBlink{0%,100%{color:#2ecc8a}50%{color:#00ff41}}
        .mcp-header-ok{font-size:0.72rem;color:#1a7a4a;border:1px solid #1a4a2e;padding:2px 8px}
        .mcp-body{padding:18px 20px}
        .mcp-row{display:flex;align-items:baseline;margin-bottom:6px;line-height:1.6}
        .mcp-label{color:#1a7a4a;min-width:120px;flex-shrink:0}
        .mcp-value{color:#2ecc8a}.mcp-value.highlight{color:#f7b84f;font-weight:bold}.mcp-value.accent{color:#00ff41}
        .mcp-divider{border:none;border-top:1px solid #1a4a2e;margin:12px 0}
        .mcp-bar-track{flex:1;height:10px;background:#0d1f0d;border:1px solid #1a4a2e;position:relative;overflow:hidden}
        .mcp-bar-fill{height:100%;background:#2ecc8a;box-shadow:0 0 8px rgba(46,204,138,0.6);transition:width 0.8s ease;width:0%}
        .mcp-bar-pct{min-width:38px;text-align:right;margin-left:10px;color:#1a7a4a;font-size:0.82rem}
        .mcp-cursor{display:inline-block;animation:mcpCursorBlink 0.5s step-end infinite}
        @keyframes mcpCursorBlink{0%,100%{opacity:1}50%{opacity:0}}
        .mcp-footer{padding:10px 20px 16px}
        .mcp-btn{display:block;width:100%;background:transparent;border:1px solid #2ecc8a;color:#2ecc8a;font-family:'Courier New',monospace;font-size:0.88rem;letter-spacing:0.08em;padding:9px 0;cursor:pointer;transition:background 0.15s,color 0.15s}
        .mcp-btn:hover{background:#1a4a2e;color:#00ff41}
        .mcp-typewriter{min-height:1.4em}
      `;
      document.head.appendChild(style);
    }

    const overlay = document.createElement('div');
    overlay.id = 'mcp-overlay';
    overlay.innerHTML = `
      <div id="mcp-panel" onclick="event.stopPropagation()">
        <div class="mcp-header">
          <span class="mcp-header-title">FIREWALL NEUTRALIZOVÁN</span>
          <span class="mcp-header-ok">[ OK ]</span>
        </div>
        <div class="mcp-body">
          <div class="mcp-row"><span class="mcp-label">SEKCE</span><span class="mcp-value accent">_${moduleIdx} // ${moduleName}</span></div>
          <div class="mcp-row"><span class="mcp-label">STATUS</span><span class="mcp-value accent">██ PROLOMENO ██</span></div>
          <hr class="mcp-divider">
          <div class="mcp-row"><span class="mcp-label">XP V SEKCI</span><span class="mcp-value highlight" id="mcp-xp-counter">0</span></div>
          <div class="mcp-row"><span class="mcp-label">ÚROVEŇ</span><span class="mcp-value">${current.name}</span></div>
          <div class="mcp-row" style="align-items:center"><span class="mcp-label">POTENCIÁL</span><div class="mcp-bar-track"><div class="mcp-bar-fill" id="mcp-lvl-bar"></div></div><span class="mcp-bar-pct" id="mcp-lvl-pct">0 %</span></div>
          <hr class="mcp-divider">
          <div class="mcp-typewriter" id="mcp-typewriter">&gt; <span class="mcp-cursor">█</span></div>
        </div>
        <div class="mcp-footer"><button class="mcp-btn" id="mcp-continue-btn">&gt; POKRAČOVAT →</button></div>
      </div>`;
    document.body.appendChild(overlay);

    const dismiss = () => {
      overlay.style.animation = 'mcpFadeIn 0.2s ease reverse forwards';
      setTimeout(() => { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); }, 200);
    };
    overlay.addEventListener('click', dismiss);
    document.getElementById('mcp-continue-btn').addEventListener('click', (e) => { e.stopPropagation(); dismiss(); });

    const xpEl = document.getElementById('mcp-xp-counter');
    let xpAnim = 0;
    const xpStep = Math.max(1, Math.ceil(totalModuleXP / 40));
    const xpTimer = setInterval(() => {
      xpAnim = Math.min(xpAnim + xpStep, totalModuleXP);
      xpEl.textContent = '+' + xpAnim + ' XP';
      if (xpAnim >= totalModuleXP) clearInterval(xpTimer);
    }, 30);

    setTimeout(() => {
      const bar = document.getElementById('mcp-lvl-bar');
      const pct = document.getElementById('mcp-lvl-pct');
      if (bar) bar.style.width = levelPct + '%';
      if (pct) pct.textContent = levelPct + ' %';
    }, 600);

    const tw = document.getElementById('mcp-typewriter');
    const msg = '> čekám na potvrzení...';
    let twIdx = 0;
    setTimeout(() => {
      const twTimer = setInterval(() => {
        if (!document.getElementById('mcp-typewriter')) { clearInterval(twTimer); return; }
        tw.innerHTML = msg.slice(0, twIdx) + '<span class="mcp-cursor">█</span>';
        twIdx++;
        if (twIdx > msg.length) clearInterval(twTimer);
      }, 45);
    }, 800);
  },

  // ── STREAK (pá–ne) ──────────────────────────────────────────────
  updateDailyProgress: function() {
    const today = getTodayISO();
    const last = this.state.lastPlayDate;
    if (last !== today) {
      if (last === getYesterdayISO()) {
        this.state.dailyStreak += 1;
      } else {
        this.state.dailyStreak = 1;
      }
      this.state.lastPlayDate = today;
    }
    this.saveState();
    this.renderStreakPanel();
  },

  renderStreakPanel: function() {
    const container = document.getElementById('hud-daily');
    if (!container) return;
    const today = getTodayISO();
    const streak = this.state.dailyStreak || 0;
    const isActiveToday = this.state.lastPlayDate === today;
    const streakColor = streak >= 3 ? '#f7b84f' : (streak >= 2 ? '#2ecc8a' : 'var(--neon-cyan)');
    const streakGlow = streak >= 2 ? `text-shadow: 0 0 8px ${streakColor}` : '';
    container.innerHTML = `
      <div class="hud-daily-inner">
        <span class="hud-streak" style="color:${streakColor};${streakGlow}" title="Denní série">
          ${isActiveToday ? '🔥' : '⚫'}<span class="hud-streak-num">${streak}</span>
        </span>
      </div>`;
  },

  // ── ENDGAME ─────────────────────────────────────────────────────
  showPreEndgame: function() {
    if (this.state.endgameSeen) return;
    this.state.endgameSeen = true;
    this.saveState();
    trackEvent('complete', { totalXp: this.state.xp, level: this.getLevelInfo(this.state.xp).current.name, achievements: this.state.achievements.length });
    const totalBosses = GameData.questions.filter(q => !q.isQuarantine).length;
    const overlay = document.createElement('div');
    overlay.id = 'endgame-overlay';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:99998;background:radial-gradient(ellipse at center,rgba(6,9,19,0.92),rgba(0,0,0,0.98));display:flex;align-items:center;justify-content:center;flex-direction:column;opacity:0;transition:opacity 0.8s ease;';
    overlay.innerHTML = `
      <div style="text-align:center;max-width:500px;padding:40px">
        <div style="font-family:'DM Mono',monospace;font-size:0.8rem;color:#64748b;letter-spacing:3px;margin-bottom:16px">SOUSTAVY ROVNIC</div>
        <div style="font-family:Inter,sans-serif;font-size:2.2rem;font-weight:800;color:#2ecc8a;letter-spacing:4px;text-shadow:0 0 20px rgba(46,204,138,0.4);margin-bottom:24px">SYSTEM OVERRIDE</div>
        <div style="font-family:'DM Mono',monospace;font-size:0.95rem;color:#e2e8f0;line-height:1.8;margin-bottom:30px">
          Všech ${totalBosses} firewallů padlo.<br>
          Soustavy rovnic — zvládnuto.<br>
          <span style="color:#f7b84f">Jsi připraven/a na písemku.</span>
        </div>
        <div style="font-family:'DM Mono',monospace;font-size:0.85rem;color:#00d2ff;margin-bottom:20px">
          XP: ${this.state.xp} · Level: ${this.getLevelInfo(this.state.xp).current.name} · Achievementy: ${this.state.achievements.length}/${ACHIEVEMENTS.length}
        </div>
        <button style="background:transparent;border:2px solid #2ecc8a;color:#2ecc8a;font-family:'DM Mono',monospace;font-size:1rem;padding:12px 30px;cursor:pointer;letter-spacing:2px;" onclick="document.getElementById('endgame-overlay').remove()">
          > ZAVŘÍT
        </button>
      </div>`;
    document.body.appendChild(overlay);
    setTimeout(() => overlay.style.opacity = '1', 50);
  },

  devUnlockAll: function() {
    if(confirm("DEV MODE: Odemknout vše?")) {
      GameData.questions.forEach(q => {
        if (!q.isQuarantine && !this.state.clearedNodes.includes(q.id)) {
          this.state.clearedNodes.push(q.id);
        }
      });
      this.state.xp += 500;
      this.saveState();
      this.updateUI();
      this.generateBlueprint();
    }
  }
};

// ── ARÉNA ──────────────────────────────────────────────────────────
const Arena = {
  currentQuestion: null,
  reviewMode: false,
  quarantineMode: false,
  quarantineSolvedThisRound: 0,
  quarantineReturnQuestion: null,  // boss otázka, ke které se vrátit po karanténě

  startEncounter: function(questionId) {
    this.reviewMode = false;
    this.currentQuestion = GameData.questions.find(q => q.id === questionId);
    if (!this.currentQuestion) return;
    if (!this.currentQuestion.isQuarantine && !Engine.state.achievements.includes('ACH_FIRST')) {
      Engine.unlockAchievement('ACH_FIRST');
    }
    Engine.switchView('view-arena');
    this.resetUI();
    this.renderQuestion();
  },

  startReview: function(questionId) {
    this.reviewMode = true;
    this.currentQuestion = GameData.questions.find(q => q.id === questionId);
    if (!this.currentQuestion) return;
    Engine.switchView('view-arena');
    this.resetUI();
    this.renderQuestion();
  },

  resetUI: function() {
    document.getElementById('arena-feedback').style.display = 'none';
    document.getElementById('arena-feedback').className = 'sys-alert';
    document.getElementById('btn-next-fight').style.display = 'none';
    document.getElementById('monster-hp-fill').style.width = '100%';
  },

  renderQuestion: function() {
    const q = this.currentQuestion;
    // Aplikuj variantu (pro otázky s variantami)
    const vd = getVariantData(q);
    this._currentFormula = vd.formula;
    this._currentSolution = vd.solution;

    document.getElementById('monster-name').innerText = q.monsterName;
    document.getElementById('monster-region').innerText =
      this.reviewMode ? "OPAKOVÁNÍ" : (q.isQuarantine ? "KARANTÉNA" : "OSTRÝ PROVOZ");
    document.getElementById('monster-hp-fill').style.backgroundColor = q.visual_color;

    let answerHTML = '';

    if (q.type === 'open_xy') {
      answerHTML = `
        <div class="open-input-panel" id="arena-open-inputs">
          <div class="open-input-row">
            <label class="open-input-label">\\(x =\\)</label>
            <input type="text" id="input-x" class="open-input-field" autocomplete="off" inputmode="numeric" placeholder="?" />
          </div>
          <div class="open-input-row">
            <label class="open-input-label">\\(y =\\)</label>
            <input type="text" id="input-y" class="open-input-field" autocomplete="off" inputmode="numeric" placeholder="?" />
          </div>
          <button class="btn-primary open-submit-btn" id="btn-submit-open" onclick="Arena.submitOpen()">
            > ODESLAT ŘEŠENÍ
          </button>
        </div>`;
    } else if (q.type === 'open_single') {
      answerHTML = `
        <div class="open-input-panel" id="arena-open-inputs">
          <div class="open-input-row">
            <label class="open-input-label">\\(x =\\)</label>
            <input type="text" id="input-x" class="open-input-field" autocomplete="off" inputmode="numeric" placeholder="?" />
          </div>
          <button class="btn-primary open-submit-btn" id="btn-submit-open" onclick="Arena.submitOpen()">
            > ODESLAT ŘEŠENÍ
          </button>
        </div>`;
    } else {
      // closed — multiple choice
      answerHTML = `<div class="choices" id="arena-choices">` +
        q.choices.map((c, i) =>
          `<button class="choice-btn" onclick="Arena.submitClosed('${c.value}', this)">
            <span class="choice-letter">[${String.fromCharCode(65+i)}]</span>
            <span class="choice-math">${c.label}</span>
          </button>`
        ).join('') + `</div>`;
    }

    const reviewBanner = this.reviewMode
      ? `<div style="margin-bottom:12px;padding:6px 12px;border-left:3px solid #7c5cfc;background:rgba(124,92,252,0.08);font-family:'DM Mono',monospace;font-size:11px;color:#7c5cfc;letter-spacing:0.05em;">
           ⟳ OPAKOVÁNÍ — bez zisku XP, bez ztráty pokusů
         </div>`
      : '';

    const displayFormula = this._currentFormula || q.formula;
    document.getElementById('arena-question-container').innerHTML = `
      ${reviewBanner}
      ${q.question ? `<div class="card-question">${q.question}</div>` : ''}
      ${displayFormula ? `<div class="card-formula">${displayFormula}</div>` : ''}
      ${q.instruction ? `<div class="text-muted mb-4">${q.instruction}</div>` : ''}
      ${answerHTML}
    `;
    renderMath();

    // Focus na první input a Enter-submit
    if (q.type === 'open_xy' || q.type === 'open_single') {
      setTimeout(() => {
        const firstInput = document.getElementById('input-x');
        if (firstInput) firstInput.focus();
      }, 100);
      document.querySelectorAll('.open-input-field').forEach(inp => {
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') Arena.submitOpen();
        });
      });
    }
  },

  parseNumber: function(str) {
    // Přijme celá čísla, desetinná, zlomky (3/4), záporná
    if (!str || str.trim() === '') return NaN;
    str = str.trim().replace(',', '.');
    // Zkus zlomek
    if (str.includes('/')) {
      const parts = str.split('/');
      if (parts.length === 2) {
        const num = parseFloat(parts[0]);
        const den = parseFloat(parts[1]);
        if (!isNaN(num) && !isNaN(den) && den !== 0) return num / den;
      }
      return NaN;
    }
    return parseFloat(str);
  },

  checkAnswer: function(input, expected) {
    // Porovnání s tolerancí 0.01
    const val = this.parseNumber(input);
    if (isNaN(val)) return false;
    if (typeof expected === 'string' && expected.includes('/')) {
      // Zlomek v expected — eval
      const parts = expected.split('/');
      const exp = parseFloat(parts[0]) / parseFloat(parts[1]);
      return Math.abs(val - exp) < 0.01;
    }
    return Math.abs(val - expected) < 0.01;
  },

  submitOpen: function() {
    const q = this.currentQuestion;
    const btn = document.getElementById('btn-submit-open');
    if (btn.disabled) return;
    btn.disabled = true;

    const inputX = document.getElementById('input-x');
    const inputY = document.getElementById('input-y');
    const xVal = inputX ? inputX.value : '';
    const yVal = inputY ? inputY.value : '';

    let isCorrect = false;

    const sol = this._currentSolution || q.solution;
    if (q.type === 'open_xy') {
      if (!xVal.trim() || !yVal.trim()) {
        btn.disabled = false;
        if (!xVal.trim() && inputX) inputX.classList.add('input-error');
        if (!yVal.trim() && inputY) inputY.classList.add('input-error');
        return;
      }
      isCorrect = this.checkAnswer(xVal, sol.x) && this.checkAnswer(yVal, sol.y);
    } else {
      // open_single
      if (!xVal.trim()) {
        btn.disabled = false;
        if (inputX) inputX.classList.add('input-error');
        return;
      }
      isCorrect = this.checkAnswer(xVal, sol.x);
    }

    // Vizuální feedback na inputech
    document.querySelectorAll('.open-input-field').forEach(f => f.disabled = true);
    const panel = document.getElementById('arena-open-inputs');
    if (panel) panel.classList.add(isCorrect ? 'input-correct' : 'input-wrong');

    this.resolveFight(isCorrect);
  },

  submitClosed: function(value, btnElement) {
    if (btnElement.disabled) return;
    const q = this.currentQuestion;
    const isCorrect = (value === q.correctAnswer);

    document.querySelectorAll('#arena-choices .choice-btn').forEach(btn => btn.disabled = true);
    btnElement.classList.add(isCorrect ? 'correct' : 'wrong');
    this.resolveFight(isCorrect);
  },

  resolveFight: function(isCorrect) {
    const fb = document.getElementById('arena-feedback');
    fb.style.display = 'block';
    const nextBtn = document.getElementById('btn-next-fight');

    if (isCorrect) {
      document.getElementById('monster-hp-fill').style.width = '0%';
      fb.className = 'sys-alert correct-fb';

      if (this.currentQuestion.isQuarantine) {
        // Karanténa — počítej vyřešené
        this.quarantineSolvedThisRound += 1;
        const required = GameData.config.quarantineRequired;

        if (this.quarantineSolvedThisRound >= required) {
          // Karanténa hotová — obnov HP, návrat
          this.quarantineMode = false;
          this.quarantineSolvedThisRound = 0;
          Engine.state.hp = Math.min(3, Engine.state.maxHp);
          Engine.saveState();
          Engine.updateUI();
          Arena.setEndConnectionVisible(true);
          fb.innerHTML = `<strong>[DIAGNOSTIKA DOKONČENA — PŘÍSTUP OBNOVEN]</strong><br>Energie doplněna na ${Engine.state.hp}.`;
          nextBtn.innerText = "> ZPĚT DO AKCE";
          nextBtn.onclick = () => {
            if (this.quarantineReturnQuestion) {
              Arena.startEncounter(this.quarantineReturnQuestion);
              this.quarantineReturnQuestion = null;
            } else {
              Engine.returnToRegion();
            }
          };
        } else {
          fb.innerHTML = `<strong>[DIAGNOSTIKA ${this.quarantineSolvedThisRound}/${required}]</strong><br>Ještě ${required - this.quarantineSolvedThisRound} rovnice do obnovy přístupu.`;
          nextBtn.innerText = "> DALŠÍ DIAGNOSTIKA";
          nextBtn.onclick = () => this.startRandomQuarantine();
        }
      } else if (this.reviewMode) {
        fb.innerHTML = `<strong>[OPAKOVÁNÍ ÚSPĚŠNÉ]</strong>`;
        nextBtn.innerText = "> ZPĚT NA PŘEHLED";
        nextBtn.onclick = () => Engine.returnToRegion();
      } else {
        // Boss — správná odpověď
        const baseXP = this.currentQuestion.reward.xp;
        let silentBonusXP = 0;
        let silentBonusText = '';

        const qid = this.currentQuestion.id;
        const priorDeaths = Engine.state.deathsPerQuestion[qid] || 0;
        if (priorDeaths === 0) {
          silentBonusXP += 5;
          silentBonusText += `<br><span style="color:#f7b84f;font-size:0.85em;">+5 XP PRECISION — první pokus.</span>`;
        }

        if(!Engine.state.clearedNodes.includes(this.currentQuestion.id)) {
          Engine.state.clearedNodes.push(this.currentQuestion.id);
        }
        Engine.state.streak = (Engine.state.streak || 0) + 1;

        if (Engine.state.streak > 0 && Engine.state.streak % 5 === 0) {
          silentBonusXP += 10;
          silentBonusText += `<br><span style="color:#f7b84f;font-size:0.85em;">+10 XP STREAK ×${Engine.state.streak / 5} — ${Engine.state.streak} správně v řadě!</span>`;
        }

        if (Engine.state.correctAfterLockdown >= 0) {
          Engine.state.correctAfterLockdown += 1;
        }

        fb.innerHTML = `<strong>[FIREWALL PROLOMEN]</strong>${silentBonusText}`;
        Engine.addResources(baseXP + silentBonusXP);
        Engine.updateDailyProgress();
        trackEvent('correct', { questionId: this.currentQuestion.id, xp: baseXP + silentBonusXP, totalXp: Engine.state.xp });
        Engine.checkAchievements('correct');
        Engine.checkAchievements('xp_change');
        if (Engine.isRegionCleared(Engine.currentRegionId)) Engine.checkAchievements('region_clear');
        nextBtn.innerText = "> POKRAČOVAT";
        nextBtn.onclick = () => Engine.returnToRegion();
      }
      nextBtn.style.display = 'inline-block';

    } else {
      fb.className = 'sys-alert wrong-fb';

      if (this.currentQuestion.isQuarantine) {
        fb.innerHTML = `<strong>[CHYBNÁ DIAGNOSTIKA]</strong><br>Zkus to znovu.`;
        nextBtn.innerText = "> ZKUSIT ZNOVU";
        nextBtn.onclick = () => { Arena.resetUI(); Arena.renderQuestion(); };
        nextBtn.style.display = 'inline-block';
      } else if (this.reviewMode) {
        fb.innerHTML = `<strong>[CHYBA V OPAKOVÁNÍ]</strong>`;
        nextBtn.innerText = "> ZKUSIT ZNOVU";
        nextBtn.onclick = () => { Arena.resetUI(); Arena.renderQuestion(); };
        nextBtn.style.display = 'inline-block';
      } else {
        // Boss — špatná odpověď
        Engine.state.hp -= 1;
        Engine.state.streak = 0;
        Engine.state.correctAfterLockdown = -1;
        Engine.state.totalDeaths = (Engine.state.totalDeaths || 0) + 1;
        Engine.checkAchievements('wrong');
        trackEvent('wrong', { questionId: this.currentQuestion.id, hpLeft: Engine.state.hp });
        Engine.updateUI();

        if (Engine.state.hp <= 0) {
          this.showLockdown(this.currentQuestion);
          return;
        } else {
          let lastHpWarning = '';
          if (Engine.state.hp === 1) {
            const hasBat = (Engine.state.batteries || 0) > 0;
            const hasXP = Engine.state.xp >= (GameData.config.bypassCost || 20);
            let actions = '';
            if (hasBat) actions += `<button onclick="Engine.useBattery()" class="btn-primary" style="font-size:0.85em;padding:4px 10px;margin-top:4px;width:100%">⚡ POUŽÍT BATTERY (+3 HP)</button>`;
            if (hasXP) actions += `<button onclick="Engine.buyBypass()" class="btn-secondary" style="font-size:0.85em;padding:4px 10px;margin-top:4px;width:100%">↩ SINGLE CHARGE (−${GameData.config.bypassCost} XP, +1 HP)</button>`;
            if (!hasBat && !hasXP) actions = `<span style="color:var(--neon-red);font-size:0.85em">Žádné zásoby. Jeden další omyl = LOCKDOWN.</span>`;
            lastHpWarning = `<div style="margin-top:12px;padding:10px 12px;background:rgba(255,45,85,0.1);border:1px solid rgba(255,45,85,0.5);border-radius:6px;font-size:0.85em;color:var(--neon-red)">
              ⚠ KRITICKÁ HLADINA — ZBÝVÁ 1 HP${actions}
            </div>`;
          }
          const firstDeathHint = (Engine.state.totalDeaths === 1)
            ? `<div style="margin-top:10px;padding:8px 12px;background:rgba(247,184,79,0.07);border-left:3px solid #f7b84f;font-family:'DM Mono',monospace;font-size:0.8em;color:#f7b84f;line-height:1.6">
                // Ztráta energie. Zbývá: ${Engine.state.hp}/${Engine.state.maxHp}. Na nule = LOCKDOWN.<br>
                // Dobij energii: ⚡ DOBÍT (−${GameData.config.bypassCost} XP) nebo Baterie (po level-up).
               </div>`
            : '';
          fb.innerHTML = `<strong>[PŘÍSTUP ODEPŘEN]</strong>${firstDeathHint}${lastHpWarning}`;
          nextBtn.innerText = "> ZKUSIT ZNOVU";
          nextBtn.onclick = () => { Arena.resetUI(); Arena.renderQuestion(); };
          nextBtn.style.display = 'inline-block';
        }
      }
    }
    renderMath();
  },

  // ── LOCKDOWN → KARANTÉNA ────────────────────────────────────────
  showLockdown: function(question) {
    const xp = Engine.state.xp;
    const PENALTY = xp < 150 ? 5 : (xp < 400 ? 15 : 30);
    Engine.state.xp = Math.max(0, Engine.state.xp - PENALTY);
    if (Engine.currentRegionId) {
      Engine.state.lockdownsInRegion[Engine.currentRegionId] = true;
    }
    Engine.state.correctAfterLockdown = 0;
    Engine.state.firstLockdownSeen = true;
    Engine.saveState();
    Engine.updateUI();
    trackEvent('lockdown', { questionId: question.id, xpPenalty: PENALTY, totalXp: Engine.state.xp });

    Arena.setEndConnectionVisible(false);
    document.getElementById('arena-feedback').style.display = 'none';
    document.getElementById('btn-next-fight').style.display = 'none';

    const container = document.getElementById('arena-question-container');
    container.innerHTML = `
      <div class="lockdown-screen">
        <div class="lockdown-header">
          <div class="lockdown-tag">[ CRITICAL FAILURE ]</div>
          <div class="lockdown-title">SYSTEM LOCKDOWN</div>
        </div>
        <div class="lockdown-codes" id="lockdown-codes"></div>
        <div class="lockdown-penalty">
          <span class="lockdown-penalty-label">XP DEDUCTED</span>
          <span class="lockdown-penalty-value">−${PENALTY} XP</span>
        </div>
        <div class="lockdown-reason">Energie vyčerpána. Systém vyžaduje diagnostiku.</div>
        <div class="lockdown-actions" id="lockdown-actions" style="opacity:0;pointer-events:none;transition:opacity 0.5s">
          <button class="btn-primary w-full" onclick="Arena.enterQuarantine('${question.id}')">
            > SPUSTIT DIAGNOSTIKU (${GameData.config.quarantineRequired} rovnice)
          </button>
          <div class="lockdown-hint" style="margin-top:8px;color:var(--text-muted);font-size:0.82em">
            Po dokončení diagnostiky bude přístup obnoven.
          </div>
        </div>
      </div>`;

    this.animateLockdownCodes(() => {
      const actions = document.getElementById('lockdown-actions');
      if (actions) { actions.style.opacity = '1'; actions.style.pointerEvents = 'auto'; }
    });
  },

  animateLockdownCodes: function(onComplete) {
    const errorLines = [
      'ERR_0x4A2F: FIREWALL_BREACH_DETECTED',
      'STACK_TRACE: auth_module.js:' + (Math.floor(Math.random() * 900) + 100),
      'EXCEPTION_CODE: 0xC000' + Math.random().toString(16).slice(2,6).toUpperCase(),
      'ACCESS_DENIED: insufficient_auth_level',
      'KERNEL_FAULT: invalid_memory_reference',
      'ERR_0x7FFF: BYPASS_SEQUENCE_FAILED',
      'ROLLBACK_INITIATED: reverting_session_state',
      'SECURITY_PROTOCOL: lockdown_v2_engaged',
      'AUTH_TOKENS: invalidated_and_purged',
      'SESSION_0x' + Math.random().toString(16).slice(2,10).toUpperCase() + ': TERMINATED',
    ];
    const el = document.getElementById('lockdown-codes');
    if (!el) { onComplete(); return; }
    let i = 0;
    const interval = setInterval(() => {
      if (!el || i >= errorLines.length) { clearInterval(interval); onComplete(); return; }
      const line = document.createElement('div');
      line.className = 'lockdown-code-line';
      line.textContent = errorLines[i];
      el.appendChild(line);
      el.scrollTop = el.scrollHeight;
      i++;
    }, 110);
  },

  enterQuarantine: function(returnQuestionId) {
    this.quarantineMode = true;
    this.quarantineSolvedThisRound = 0;
    this.quarantineReturnQuestion = returnQuestionId;
    Arena.setEndConnectionVisible(false);
    this.startRandomQuarantine();
  },

  startRandomQuarantine: function() {
    const pool = GameData.questions.filter(q => q.isQuarantine);
    const random = pool[Math.floor(Math.random() * pool.length)];
    this.startEncounter(random.id);
  },

  setEndConnectionVisible: function(visible) {
    const btn = document.getElementById('btn-end-connection');
    if (btn) btn.style.display = visible ? '' : 'none';
  },

  devInstaWin: function() {
    if(document.getElementById('btn-next-fight').style.display === 'inline-block') return;
    document.querySelectorAll('#arena-choices .choice-btn').forEach(btn => btn.disabled = true);
    document.querySelectorAll('.open-input-field').forEach(f => f.disabled = true);
    this.resolveFight(true);
  },
};

window.onload = () => Engine.init();
