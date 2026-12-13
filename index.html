<!DOCTYPE html>
<html lang="nl" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <meta name="theme-color" content="#0B0F19" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <title>KartCheck - Van der Ende</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;700;800&display=swap" rel="stylesheet">
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
            mono: ['JetBrains Mono', 'monospace'],
          },
          colors: {
            track: {
              950: '#0B0F19',
              900: '#131A2A',
              800: '#1A2338',
              700: '#24304D',
            },
            racing: {
              red: '#EF233C',
              dark: '#D90429',
              amber: '#F59E0B',
              emerald: '#10B981',
            }
          }
        }
      }
    };
  </script>
  <style>
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    body {
      background-color: #0B0F19;
      color: #f8fafc;
      -webkit-tap-highlight-color: transparent;
    }
    .race-grid-bg {
      background-image: radial-gradient(rgba(239, 35, 60, 0.11) 1px, transparent 1px);
      background-size: 20px 20px;
    }
  </style>
</head>
<body class="min-h-screen race-grid-bg flex flex-col selection:bg-racing-red selection:text-white">

  <!-- Top Header -->
  <header class="sticky top-0 z-30 bg-track-950/90 backdrop-blur-md border-b border-slate-800/80">
    <div class="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-racing-red to-racing-dark flex items-center justify-center shadow-lg shadow-racing-red/25 shrink-0">
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
          </svg>
        </div>
        <div>
          <div class="flex items-center gap-2">
            <h1 class="font-extrabold text-lg tracking-tight text-white leading-none">KartCheck</h1>
            <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-racing-red/15 text-racing-red border border-racing-red/30">Van der Ende</span>
          </div>
          <p id="statusSubtitle" class="text-xs text-slate-400 mt-1">Verbinden met GitHub...</p>
        </div>
      </div>

      <!-- Actieknoppen rechtsboven -->
      <div class="flex items-center gap-1.5">
        <button id="btnRefresh" onclick="fetchFromGitHub(true)" title="Ververs data van GitHub" class="p-2.5 rounded-xl bg-track-800 hover:bg-track-700 text-slate-200 border border-slate-700/70 transition active:scale-95">
          <svg id="refreshIcon" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
        <button onclick="openModal('pasteModal')" title="Plak of upload tekstbestand" class="p-2.5 rounded-xl bg-track-800 hover:bg-track-700 text-slate-200 border border-slate-700/70 transition active:scale-95">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </button>
        <button onclick="openModal('settingsModal')" title="GitHub Instellingen" class="p-2.5 rounded-xl bg-track-800 hover:bg-track-700 text-slate-200 border border-slate-700/70 transition active:scale-95">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main class="flex-1 max-w-3xl w-full mx-auto px-4 py-4 space-y-4">

    <!-- Dag-kiezer sectie -->
    <section class="bg-track-900/90 border border-slate-800 rounded-2xl p-3.5 shadow-xl">
      <div class="flex items-center justify-between mb-2.5">
        <span class="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <svg class="w-4 h-4 text-racing-red" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Selecteer Dag
        </span>
        <span id="selectedDayBadge" class="text-xs font-medium text-emerald-400">Laden...</span>
      </div>

      <div id="daySelectorContainer" class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"></div>
    </section>

    <!-- Filters & Zoeken -->
    <section class="space-y-3">
      <div class="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <!-- Maximale rondetijd -->
        <div class="sm:col-span-8 bg-track-900/90 border border-slate-800 rounded-2xl p-3 flex flex-col justify-between gap-2">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Max tijd (ondergrens langzaam)</span>
            <input id="maxTimeInput" type="text" placeholder="Bijv. 1:05,00" oninput="handleCustomMaxTime()"
              class="w-28 bg-track-950 border border-slate-700 rounded-lg px-2 py-1 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-racing-red text-right" />
          </div>
          <div class="grid grid-cols-5 gap-1.5" id="thresholdButtons">
            <button onclick="setThreshold(70.00)" data-sec="70" class="thresh-btn py-2 px-1.5 rounded-xl text-[11px] font-mono font-bold transition bg-racing-red text-white shadow-md shadow-racing-red/20">&lt; 1:10,00</button>
            <button onclick="setThreshold(68.00)" data-sec="68" class="thresh-btn py-2 px-1.5 rounded-xl text-[11px] font-mono font-bold transition bg-track-800 text-slate-300 hover:bg-track-700">&lt; 1:08,00</button>
            <button onclick="setThreshold(65.00)" data-sec="65" class="thresh-btn py-2 px-1.5 rounded-xl text-[11px] font-mono font-bold transition bg-track-800 text-slate-300 hover:bg-track-700">&lt; 1:05,00</button>
            <button onclick="setThreshold(60.00)" data-sec="60" class="thresh-btn py-2 px-1.5 rounded-xl text-[11px] font-mono font-bold transition bg-track-800 text-slate-300 hover:bg-track-700">&lt; 1:00,00</button>
            <button onclick="setThreshold(999)" data-sec="999" class="thresh-btn py-2 px-1.5 rounded-xl text-[11px] font-bold transition bg-track-800 text-slate-300 hover:bg-track-700">Alles</button>
          </div>
        </div>

        <!-- Zoek op Kartnummer of Range -->
        <div class="sm:col-span-4 bg-track-900/90 border border-slate-800 rounded-2xl p-3 flex flex-col justify-between">
          <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Kart # of range</span>
          <div class="relative">
            <input id="kartSearchInput" type="text" placeholder="Bijv. 0 tm 35 of 106" oninput="renderLeaderboard()"
              class="w-full bg-track-950 border border-slate-700 rounded-xl pl-9 pr-3 py-1.5 text-sm font-mono text-white placeholder-slate-500 focus:outline-none focus:border-racing-red" />
            <svg class="w-4 h-4 text-slate-500 absolute left-3 top-2.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Minimale rondetijd (kinderkarts / te snelle karts wegfilteren) -->
      <div class="bg-track-900/90 border border-slate-800 rounded-2xl p-3 flex flex-col gap-2">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Min tijd (bovengrens te snel / kinderkarts)</span>
          <input id="minTimeInput" type="text" placeholder="Bijv. 1:03,00" oninput="handleCustomMinTime()"
            class="w-28 bg-track-950 border border-slate-700 rounded-lg px-2 py-1 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-racing-red text-right" />
        </div>
        <div class="grid grid-cols-4 gap-1.5" id="minThresholdButtons">
          <button onclick="setMinThreshold(0)" data-minsec="0" class="min-thresh-btn py-2 px-1.5 rounded-xl text-[11px] font-bold transition bg-racing-red text-white shadow-md shadow-racing-red/20">Geen</button>
          <button onclick="setMinThreshold(60.00)" data-minsec="60" class="min-thresh-btn py-2 px-1.5 rounded-xl text-[11px] font-mono font-bold transition bg-track-800 text-slate-300 hover:bg-track-700">&ge; 1:00,00</button>
          <button onclick="setMinThreshold(63.00)" data-minsec="63" class="min-thresh-btn py-2 px-1.5 rounded-xl text-[11px] font-mono font-bold transition bg-track-800 text-slate-300 hover:bg-track-700">&ge; 1:03,00</button>
          <button onclick="setMinThreshold(64.00)" data-minsec="64" class="min-thresh-btn py-2 px-1.5 rounded-xl text-[11px] font-mono font-bold transition bg-track-800 text-slate-300 hover:bg-track-700">&ge; 1:04,00</button>
        </div>
      </div>
    </section>

    <!-- Sorteer-balk & Statistieken -->
    <div id="statsBar" class="hidden flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-400">
      <div id="summaryText">0 karts gevonden</div>
      <div class="flex items-center gap-1.5">
        <span>Sorteer op:</span>
        <select id="sortSelect" onchange="renderLeaderboard()" class="bg-track-800 border border-slate-700 text-slate-200 rounded-lg px-2 py-1 text-xs font-semibold focus:outline-none focus:border-racing-red">
          <option value="best">Snelste tijd</option>
          <option value="fastCount">Meeste snelle rondes (binnen limiet)</option>
          <option value="avgTop3">Gemiddelde top 3</option>
          <option value="kartNum">Kartnummer (#)</option>
        </select>
      </div>
    </div>

    <!-- Laadstatus / Foutmelding / Lege staat -->
    <div id="stateContainer" class="hidden bg-track-900/90 border border-slate-800 rounded-2xl p-6 text-center space-y-4">
      <div id="stateIcon" class="w-12 h-12 rounded-2xl bg-track-800 mx-auto flex items-center justify-center text-racing-amber">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <div class="space-y-1">
        <h2 id="stateTitle" class="font-bold text-base text-white">Gegevens ophalen...</h2>
        <p id="stateMessage" class="text-sm text-slate-400 max-w-md mx-auto">Even geduld, we halen de nieuwste heats op van GitHub.</p>
      </div>
      <div id="stateActions" class="flex flex-wrap items-center justify-center gap-2 pt-2">
        <button onclick="fetchFromGitHub(true)" class="px-4 py-2.5 rounded-xl bg-racing-red hover:bg-racing-dark text-white text-sm font-bold shadow-lg shadow-racing-red/20 transition">
          Opnieuw proberen
        </button>
        <button onclick="openModal('pasteModal')" class="px-4 py-2.5 rounded-xl bg-track-800 hover:bg-track-700 text-slate-200 border border-slate-700 text-sm font-semibold transition">
          Plak tekst handmatig
        </button>
      </div>
    </div>

    <!-- Kart Ranglijst -->
    <section id="leaderboardContainer" class="space-y-2.5 pb-10"></section>
  </main>

  <!-- Toast Bericht -->
  <div id="toast" class="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 pointer-events-none opacity-0 transition-all duration-300 translate-y-3">
    <div id="toastInner" class="bg-slate-900 border border-slate-700 text-white px-4 py-2.5 rounded-2xl shadow-2xl text-sm font-medium flex items-center gap-2">
      <span id="toastText">Melding</span>
    </div>
  </div>

  <!-- Modal: Instellingen & GitHub Koppeling -->
  <div id="settingsModal" class="fixed inset-0 z-40 hidden bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="bg-track-900 border border-slate-700 rounded-2xl max-w-md w-full p-5 space-y-4 shadow-2xl">
      <div class="flex items-center justify-between">
        <h3 class="font-bold text-lg text-white">GitHub Koppeling</h3>
        <button onclick="closeModal('settingsModal')" class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-track-800">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <div class="space-y-3">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">GitHub Gebruikersnaam</label>
            <input id="ownerInput" type="text" placeholder="mauricewal-glitch"
              class="w-full bg-track-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-racing-red" />
          </div>
          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Repository Naam</label>
            <input id="repoNameInput" type="text" placeholder="kartcheck"
              class="w-full bg-track-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-racing-red" />
          </div>
        </div>
        <p class="text-xs text-slate-400">De app laadt <code class="text-slate-300">heats.txt</code> direct via de GitHub API.</p>

        <div class="bg-track-950/80 border border-slate-800 rounded-xl p-3 text-xs text-slate-400 space-y-1">
          <div class="font-semibold text-slate-300">Primaire API-bron:</div>
          <div id="previewApiUrl" class="font-mono break-all text-[11px] text-emerald-400"></div>
        </div>
      </div>

      <div class="flex items-center gap-2 pt-2">
        <button onclick="resetSettings()" class="px-3.5 py-2.5 rounded-xl bg-track-800 hover:bg-track-700 text-slate-300 text-xs font-semibold transition">
          Standaard
        </button>
        <button onclick="saveSettings()" class="flex-1 py-2.5 px-4 rounded-xl bg-racing-red hover:bg-racing-dark text-white font-bold text-sm shadow-lg shadow-racing-red/20 transition">
          Opslaan &amp; Verversen
        </button>
      </div>
    </div>
  </div>

  <!-- Modal: Handmatig Plakken / Uploaden -->
  <div id="pasteModal" class="fixed inset-0 z-40 hidden bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="bg-track-900 border border-slate-700 rounded-2xl max-w-lg w-full p-5 space-y-4 shadow-2xl">
      <div class="flex items-center justify-between">
        <h3 class="font-bold text-lg text-white">Heat-data plakken of uploaden</h3>
        <button onclick="closeModal('pasteModal')" class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-track-800">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <div class="flex items-center justify-between gap-2 bg-track-950/70 border border-slate-800 rounded-xl p-3">
        <span class="text-xs text-slate-300">Kies een <code class="text-emerald-400">.txt</code> bestand van je apparaat:</span>
        <label class="cursor-pointer px-3 py-1.5 rounded-lg bg-track-800 hover:bg-track-700 text-xs font-semibold text-white border border-slate-700 transition">
          Bestand kiezen
          <input type="file" accept=".txt,text/plain" onchange="handleFileUpload(event)" class="hidden" />
        </label>
      </div>

      <textarea id="manualTextArea" rows="6" placeholder="Plak hier de regels (bijv. 12-12-2026 | 14:30 - Heat 18 ...)"
        class="w-full bg-track-950 border border-slate-700 rounded-xl p-3 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-racing-red"></textarea>

      <div class="flex items-center justify-between gap-2">
        <button onclick="clearStoredData()" class="px-3.5 py-2.5 rounded-xl bg-track-800 hover:bg-red-950/60 text-red-300 border border-red-900/40 text-xs font-semibold transition">
          Opgeslagen data wissen
        </button>
        <div class="flex items-center gap-2">
          <button onclick="closeModal('pasteModal')" class="px-4 py-2.5 rounded-xl bg-track-800 hover:bg-track-700 text-slate-300 text-sm font-semibold">
            Annuleren
          </button>
          <button onclick="processManualText()" class="px-5 py-2.5 rounded-xl bg-racing-red hover:bg-racing-dark text-white text-sm font-bold shadow-lg shadow-racing-red/20">
            Analyseren
          </button>
        </div>
      </div>
    </div>
  </div>

  <script>
    const DEFAULT_OWNER = 'mauricewal-glitch';
    const DEFAULT_REPO_NAME = 'kartcheck';

    function getInitialRepoConfig() {
      const savedOwner = localStorage.getItem('kartcheck_owner');
      const savedRepoName = localStorage.getItem('kartcheck_reponame');
      if (savedOwner && savedRepoName) {
        return { owner: savedOwner, repoName: savedRepoName };
      }
      const legacyRepo = localStorage.getItem('kartcheck_repo');
      if (legacyRepo && legacyRepo.includes('/')) {
        const parts = legacyRepo.replace(/^https?:\/\/github\.com\//i, '').split('/');
        return { owner: parts[0] || DEFAULT_OWNER, repoName: parts[1] || DEFAULT_REPO_NAME };
      }
      return { owner: DEFAULT_OWNER, repoName: DEFAULT_REPO_NAME };
    }

    const initialConfig = getInitialRepoConfig();

    let appState = {
      owner: initialConfig.owner,
      repoName: initialConfig.repoName,
      entries: [],
      availableDates: [],
      selectedDateMode: 'ALL',
      thresholdSec: 70.00,
      minThresholdSec: 0,
      expandedKarts: new Set()
    };

    function getTodayString() {
      const now = new Date();
      const dd = String(now.getDate()).padStart(2, '0');
      const mm = String(now.getMonth() + 1).padStart(2, '0');
      const yyyy = now.getFullYear();
      return `${dd}-${mm}-${yyyy}`;
    }

    function dateToSortKey(dateStr) {
      const parts = dateStr.split('-');
      if (parts.length !== 3) return 0;
      return parseInt(`${parts[2]}${parts[1]}${parts[0]}`, 10);
    }

    function formatDayLabel(dateStr) {
      const parts = dateStr.split('-');
      if (parts.length !== 3) return dateStr;
      const d = new Date(parseInt(parts[2], 10), parseInt(parts[1], 10) - 1, parseInt(parts[0], 10));
      const days = ['Zo', 'Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za'];
      const dayName = days[d.getDay()] || '';
      return `${dayName} ${parts[0]}-${parts[1]}`;
    }

    function parseLapTimeToSeconds(str) {
      if (!str) return null;
      const clean = String(str).trim().replace(',', '.');
      if (!clean) return null;
      if (clean.includes(':')) {
        const [minPart, secPart] = clean.split(':');
        const mins = parseInt(minPart, 10);
        const secs = parseFloat(secPart);
        if (isNaN(mins) || isNaN(secs)) return null;
        return mins * 60 + secs;
      } else {
        const secs = parseFloat(clean);
        return isNaN(secs) ? null : secs;
      }
    }

    function formatSecondsToLapTime(sec) {
      if (sec === null || sec === undefined || isNaN(sec) || !isFinite(sec)) return '-';
      const mins = Math.floor(sec / 60);
      const rem = (sec % 60).toFixed(2).replace('.', ',');
      const paddedRem = parseFloat(sec % 60) < 10 ? `0${rem}` : rem;
      return mins > 0 ? `${mins}:${paddedRem}` : `${paddedRem}s`;
    }

    function matchesKartFilter(kartNumStr, rawFilter) {
      const query = String(rawFilter || '').trim().toLowerCase();
      if (!query) return true;

      const kartNum = parseInt(kartNumStr, 10);
      const rangeMatch = query.match(/^(\d+)\s*(?:t\/?m|-|tot)\s*(\d+)$/i);
      if (rangeMatch && !isNaN(kartNum)) {
        const start = parseInt(rangeMatch[1], 10);
        const end = parseInt(rangeMatch[2], 10);
        const minVal = Math.min(start, end);
        const maxVal = Math.max(start, end);
        return kartNum >= minVal && kartNum <= maxVal;
      }

      if (/^\d+$/.test(query) && !isNaN(kartNum)) {
        return kartNum === parseInt(query, 10) || String(kartNumStr).includes(query);
      }

      return String(kartNumStr).toLowerCase().includes(query);
    }

    function isTimeWithinBounds(sec) {
      if (appState.thresholdSec < 900 && sec >= appState.thresholdSec) return false;
      if (appState.minThresholdSec > 0 && sec < appState.minThresholdSec) return false;
      return true;
    }

    function parseVanDerEndeText(rawText) {
      const entries = [];
      if (!rawText || !rawText.trim()) return entries;

      const normalizedAll = rawText
        .replace(/(\d{2}:\d{2})\s*\n+\s*-\s*\n+\s*(Heat\s*\d+)/gi, '$1 - $2')
        .replace(/(\d{2}-\d{2}-\d{4})\s*\|\s*\n+\s*(\d{2}:\d{2})/gi, '$1 | $2');

      const lines = normalizedAll.split(/\r?\n/);
      const seenKeys = new Set();

      let currentDate = getTodayString();
      let currentTime = '';
      let currentHeat = 'Onbekende Heat';

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line || /^---+$/.test(line)) continue;

        const headerMatch = line.match(/^(\d{2}-\d{2}-\d{4})(?:\s*\|\s*(\d{2}:\d{2}))?(?:\s*-\s*Heat\s*(\d+))?/i);
        if (headerMatch) {
          currentDate = headerMatch[1];
          if (headerMatch[2]) currentTime = headerMatch[2];
          if (headerMatch[3]) currentHeat = `Heat ${headerMatch[3]}`;
          continue;
        }

        const heatOnlyMatch = line.match(/^(?:-\s*)?HEAT\s*(\d+)$/i);
        if (heatOnlyMatch) {
          currentHeat = `Heat ${heatOnlyMatch[1]}`;
          continue;
        }

        const dayTimeMatch = line.match(/^[a-z]+\s+\d{1,2}\s+[a-z]+\s+(\d{2}:\d{2})$/i);
        if (dayTimeMatch) {
          currentTime = dayTimeMatch[1];
          continue;
        }

        if (/^(POS|Ga terug|Download)/i.test(line)) continue;

        const cols = line.includes('\t')
          ? line.split('\t').map(c => c.trim())
          : line.split(/\s{2,}/).map(c => c.trim());

        if (cols.length >= 4) {
          const pos = parseInt(cols[0], 10);
          const kartRaw = cols[1].replace('#', '').trim();
          const coureur = cols[2] || 'Onbekend';
          const snelsteStr = cols[3];
          const snelsteSec = parseLapTimeToSeconds(snelsteStr);

          if (
            !isNaN(pos) && pos >= 1 && pos <= 40 &&
            /^\d{1,3}$/.test(kartRaw) &&
            snelsteSec !== null && snelsteSec > 20 && snelsteSec < 600
          ) {
            const laps = [];
            for (let c = 4; c < cols.length && c <= 30; c++) {
              const lapSec = parseLapTimeToSeconds(cols[c]);
              if (lapSec !== null && lapSec > 20 && lapSec < 600) {
                laps.push(lapSec);
              }
            }

            if (laps.length === 0) {
              laps.push(snelsteSec);
            }

            const uniqueKey = `${currentDate}_${currentTime}_${currentHeat}_${kartRaw}_${pos}_${snelsteSec.toFixed(2)}`;
            if (!seenKeys.has(uniqueKey)) {
              seenKeys.add(uniqueKey);
              entries.push({
                uniqueKey,
                datum: currentDate,
                tijdstip: currentTime,
                heat: currentHeat,
                pos,
                kartNummer: kartRaw,
                coureur,
                snelsteStr,
                snelsteSec,
                laps
              });
            }
          }
        }
      }

      return entries;
    }

    function getGitHubApiUrl(owner, repoName) {
      const cleanOwner = (owner || DEFAULT_OWNER).trim();
      const cleanRepo = (repoName || DEFAULT_REPO_NAME).trim();
      return `https://api.github.com/repos/${cleanOwner}/${cleanRepo}/contents/heats.txt?ref=main&t=${Date.now()}`;
    }

    function getRawFallbackUrl(owner, repoName) {
      const cleanOwner = (owner || DEFAULT_OWNER).trim();
      const cleanRepo = (repoName || DEFAULT_REPO_NAME).trim();
      return `https://raw.githubusercontent.com/${cleanOwner}/${cleanRepo}/main/heats.txt?t=${Date.now()}`;
    }

    async function fetchFromGitHub(isManualRefresh = false) {
      const refreshIcon = document.getElementById('refreshIcon');
      const subtitle = document.getElementById('statusSubtitle');
      refreshIcon.classList.add('animate-spin');

      if (appState.entries.length === 0) {
        showStateBox(
          'loading',
          'Gegevens ophalen van GitHub...',
          `Direct laden uit ${appState.owner}/${appState.repoName}...`
        );
      }

      const apiUrl = getGitHubApiUrl(appState.owner, appState.repoName);
      const fallbackUrl = getRawFallbackUrl(appState.owner, appState.repoName);

      try {
        let text = null;

        try {
          const apiRes = await fetch(apiUrl, {
            headers: { 'Accept': 'application/vnd.github.v3.raw' },
            cache: 'no-store'
          });
          if (apiRes.ok) {
            text = await apiRes.text();
          }
        } catch (apiErr) {
          console.warn('GitHub API netwerkfout, schakel over naar raw fallback...', apiErr);
        }

        if (!text) {
          const rawRes = await fetch(fallbackUrl, { cache: 'no-store' });
          if (!rawRes.ok) {
            throw new Error(rawRes.status === 404
              ? 'Bestand heats.txt nog niet gevonden (404).'
              : `Serverfout (${rawRes.status}) bij ophalen van GitHub.`);
          }
          text = await rawRes.text();
        }

        const parsed = parseVanDerEndeText(text);

        if (parsed.length === 0) {
          throw new Error('heats.txt is nog leeg of bevat geen herkende heat-uitslagen.');
        }

        localStorage.setItem('kartcheck_cached_raw', text);
        const nowTime = new Date().toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
        localStorage.setItem('kartcheck_last_sync', nowTime);

        applyParsedEntries(parsed);
        subtitle.textContent = `Bijgewerkt om ${nowTime} • ${parsed.length} ritten • ${appState.availableDates.length} ${appState.availableDates.length === 1 ? 'dag' : 'dagen'}`;
        if (isManualRefresh) showToast(`Bijgewerkt: ${appState.availableDates.length} dagen geladen!`);
      } catch (err) {
        const cached = localStorage.getItem('kartcheck_cached_raw');
        if (cached) {
          const parsedCached = parseVanDerEndeText(cached);
          if (parsedCached.length > 0) {
            applyParsedEntries(parsedCached);
            subtitle.textContent = `Offline cache • ${parsedCached.length} ritten • ${appState.availableDates.length} dagen`;
            if (isManualRefresh) showToast('Kon niet vernieuwen; opgeslagen data getoond.');
            return;
          }
        }

        subtitle.textContent = 'Wachten op heats.txt';
        showStateBox('warning', 'Nog geen online heats beschikbaar', err.message);
      } finally {
        refreshIcon.classList.remove('animate-spin');
      }
    }

    function applyParsedEntries(entries) {
      appState.entries = entries;
      const dateSet = new Set(entries.map(e => e.datum));
      appState.availableDates = [...dateSet].sort((a, b) => dateToSortKey(b) - dateToSortKey(a));

      if (appState.availableDates.length > 0) {
        if (appState.selectedDateMode !== 'ALL' && !appState.availableDates.includes(appState.selectedDateMode)) {
          appState.selectedDateMode = appState.availableDates[0];
        } else if (!appState.selectedDateMode) {
          appState.selectedDateMode = appState.availableDates[0];
        }
      } else {
        appState.selectedDateMode = 'ALL';
      }

      renderDaySelector();
      renderLeaderboard();
    }

    function renderDaySelector() {
      const container = document.getElementById('daySelectorContainer');
      const badge = document.getElementById('selectedDayBadge');
      const todayStr = getTodayString();

      if (appState.availableDates.length === 0) {
        container.innerHTML = `<span class="text-xs text-slate-500">Geen datums geladen</span>`;
        badge.textContent = '-';
        return;
      }

      let html = '';
      const activeAll = appState.selectedDateMode === 'ALL';
      html += `
        <button onclick="selectDateMode('ALL')"
          class="shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold transition border ${
            activeAll
              ? 'bg-racing-red text-white border-racing-red shadow-md shadow-racing-red/20'
              : 'bg-track-800 text-slate-300 border-slate-700/70 hover:bg-track-700'
          }">
          Alle dagen
        </button>
      `;

      for (const dateStr of appState.availableDates) {
        const isToday = dateStr === todayStr;
        const isActive = appState.selectedDateMode === dateStr;
        const label = isToday ? `${formatDayLabel(dateStr)} (Vandaag)` : formatDayLabel(dateStr);

        html += `
          <button onclick="selectDateMode('${dateStr}')"
            class="shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold transition border ${
              isActive
                ? 'bg-racing-red text-white border-racing-red shadow-md shadow-racing-red/20'
                : isToday
                  ? 'bg-track-800/80 text-amber-300 border-amber-500/30 hover:bg-track-700'
                  : 'bg-track-800 text-slate-200 border-slate-700/70 hover:bg-track-700'
            }">
            ${label}
          </button>
        `;
      }

      container.innerHTML = html;
      const count = appState.availableDates.length;
      badge.textContent = `${count} ${count === 1 ? 'dag' : 'dagen'} beschikbaar`;
      badge.className = 'text-xs font-semibold text-emerald-400';
    }

    function selectDateMode(mode) {
      appState.selectedDateMode = mode;
      renderDaySelector();
      renderLeaderboard();
    }

    function updateMaxButtonStyles(activeSec) {
      document.querySelectorAll('.thresh-btn').forEach(btn => {
        const btnSec = parseFloat(btn.getAttribute('data-sec'));
        if (activeSec !== null && btnSec === activeSec) {
          btn.className = 'thresh-btn py-2 px-1.5 rounded-xl text-[11px] font-mono font-bold transition bg-racing-red text-white shadow-md shadow-racing-red/20';
        } else {
          btn.className = 'thresh-btn py-2 px-1.5 rounded-xl text-[11px] font-mono font-bold transition bg-track-800 text-slate-300 hover:bg-track-700';
        }
      });
    }

    function setThreshold(sec) {
      appState.thresholdSec = sec;
      const maxInput = document.getElementById('maxTimeInput');
      if (maxInput) maxInput.value = '';
      updateMaxButtonStyles(sec);
      renderLeaderboard();
    }

    function handleCustomMaxTime() {
      const val = document.getElementById('maxTimeInput').value.trim();
      if (!val) {
        appState.thresholdSec = 999;
        updateMaxButtonStyles(999);
        renderLeaderboard();
        return;
      }
      const parsed = parseLapTimeToSeconds(val);
      if (parsed !== null && parsed > 0) {
        appState.thresholdSec = parsed;
        updateMaxButtonStyles(null);
        renderLeaderboard();
      }
    }

    function updateMinButtonStyles(activeSec) {
      document.querySelectorAll('.min-thresh-btn').forEach(btn => {
        const btnSec = parseFloat(btn.getAttribute('data-minsec'));
        if (activeSec !== null && btnSec === activeSec) {
          btn.className = 'min-thresh-btn py-2 px-1.5 rounded-xl text-[11px] font-mono font-bold transition bg-racing-red text-white shadow-md shadow-racing-red/20';
        } else {
          btn.className = 'min-thresh-btn py-2 px-1.5 rounded-xl text-[11px] font-mono font-bold transition bg-track-800 text-slate-300 hover:bg-track-700';
        }
      });
    }

    function setMinThreshold(sec) {
      appState.minThresholdSec = sec;
      const minInput = document.getElementById('minTimeInput');
      if (minInput) minInput.value = '';
      updateMinButtonStyles(sec);
      renderLeaderboard();
    }

    function handleCustomMinTime() {
      const val = document.getElementById('minTimeInput').value.trim();
      if (!val) {
        appState.minThresholdSec = 0;
        updateMinButtonStyles(0);
        renderLeaderboard();
        return;
      }
      const parsed = parseLapTimeToSeconds(val);
      if (parsed !== null && parsed >= 0) {
        appState.minThresholdSec = parsed;
        updateMinButtonStyles(null);
        renderLeaderboard();
      }
    }

    function renderLeaderboard() {
      const container = document.getElementById('leaderboardContainer');
      const statsBar = document.getElementById('statsBar');
      const summaryText = document.getElementById('summaryText');
      const searchQuery = document.getElementById('kartSearchInput').value.trim();
      const sortMode = document.getElementById('sortSelect').value;

      if (appState.entries.length === 0) return;

      const filteredByDate = appState.entries.filter(entry => {
        if (appState.selectedDateMode === 'ALL') return true;
        return entry.datum === appState.selectedDateMode;
      });

      const kartMap = new Map();
      for (const entry of filteredByDate) {
        const validLapsInEntry = entry.laps.filter(lapSec => isTimeWithinBounds(lapSec));
        if (validLapsInEntry.length === 0) continue;

        const bestValidSec = Math.min(...validLapsInEntry);

        if (!kartMap.has(entry.kartNummer)) {
          kartMap.set(entry.kartNummer, {
            kartNummer: entry.kartNummer,
            runs: [],
            uniqueHeatKeys: new Set(),
            allLapTimes: [],
            bestSec: Infinity,
            bestHeatInfo: '',
            fastLapsCount: 0
          });
        }
        const k = kartMap.get(entry.kartNummer);
        k.runs.push({ ...entry, validLapsInEntry, bestValidSec });
        k.uniqueHeatKeys.add(`${entry.datum}_${entry.tijdstip}_${entry.heat}`);

        if (bestValidSec < k.bestSec) {
          k.bestSec = bestValidSec;
          k.bestHeatInfo = `${formatDayLabel(entry.datum)} • ${entry.heat}`;
        }

        for (const lapSec of validLapsInEntry) {
          k.allLapTimes.push(lapSec);
          k.fastLapsCount++;
        }
      }

      let karts = [...kartMap.values()].map(k => {
        const sortedLaps = [...k.allLapTimes].sort((a, b) => a - b);
        const top3 = sortedLaps.slice(0, 3);
        const avgTop3Sec = top3.length > 0
          ? top3.reduce((acc, v) => acc + v, 0) / top3.length
          : k.bestSec;

        return {
          ...k,
          uniqueHeatsCount: k.uniqueHeatKeys.size,
          avgTop3Sec
        };
      });

      if (searchQuery) {
        karts = karts.filter(k => matchesKartFilter(k.kartNummer, searchQuery));
      }

      karts.sort((a, b) => {
        if (sortMode === 'fastCount') {
          return b.fastLapsCount - a.fastLapsCount || a.bestSec - b.bestSec;
        }
        if (sortMode === 'avgTop3') {
          return a.avgTop3Sec - b.avgTop3Sec;
        }
        if (sortMode === 'kartNum') {
          return parseInt(a.kartNummer, 10) - parseInt(b.kartNummer, 10);
        }
        return a.bestSec - b.bestSec;
      });

      if (karts.length === 0) {
        statsBar.classList.add('hidden');
        container.innerHTML = '';
        const maxLabel = appState.thresholdSec < 900 ? `onder ${formatSecondsToLapTime(appState.thresholdSec)}` : '';
        const minLabel = appState.minThresholdSec > 0 ? `boven ${formatSecondsToLapTime(appState.minThresholdSec)}` : '';
        const rangeText = [minLabel, maxLabel].filter(Boolean).join(' en ');

        showStateBox(
          'empty',
          'Geen karts gevonden binnen deze selectie',
          rangeText
            ? `Geen enkele kart valt binnen ${rangeText}${searchQuery ? ` en kartfilter "${searchQuery}"` : ''}. Pas je filters of dag aan.`
            : 'Geen resultaten voor deze selectie.'
        );
        document.getElementById('stateActions').classList.add('hidden');
        return;
      }

      hideStateBox();
      statsBar.classList.remove('hidden');
      statsBar.classList.add('flex');
      const activeDayLabel = appState.selectedDateMode === 'ALL' ? 'alle dagen' : formatDayLabel(appState.selectedDateMode);
      summaryText.innerHTML = `<strong class="text-white">${karts.length}</strong> karts op <strong class="text-white">${activeDayLabel}</strong> (${filteredByDate.length} ritten)`;

      container.innerHTML = karts.map((k, idx) => {
        const rank = idx + 1;
        const isExpanded = appState.expandedKarts.has(k.kartNummer);
        const rankBadgeStyle = rank === 1
          ? 'bg-amber-400 text-slate-950 font-black'
          : rank === 2
            ? 'bg-slate-300 text-slate-950 font-extrabold'
            : rank === 3
              ? 'bg-amber-700 text-white font-extrabold'
              : 'bg-track-800 text-slate-400 font-bold';

        const sortedRuns = [...k.runs].sort((a, b) => a.bestValidSec - b.bestValidSec);

        return `
          <div class="bg-track-900/95 border ${rank === 1 ? 'border-amber-500/40' : 'border-slate-800'} rounded-2xl overflow-hidden transition hover:border-slate-700">
            <button onclick="toggleKartExpand('${k.kartNummer}')" class="w-full p-3.5 flex items-center justify-between gap-3 text-left">
              <div class="flex items-center gap-3 min-w-0">
                <span class="w-7 h-7 rounded-lg text-xs flex items-center justify-center shrink-0 ${rankBadgeStyle}">
                  ${rank}
                </span>

                <div class="px-3 py-1.5 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 shrink-0">
                  <span class="text-xs text-slate-400 font-bold">#</span><span class="font-mono font-black text-lg text-white">${k.kartNummer}</span>
                </div>

                <div class="min-w-0">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                      ${k.fastLapsCount}x binnen bereik
                    </span>
                    <span class="text-xs text-slate-400">
                      ${k.uniqueHeatsCount} ${k.uniqueHeatsCount === 1 ? 'heat' : 'heats'}
                    </span>
                  </div>
                  <div class="text-[11px] text-slate-400 mt-1 truncate">
                    Gem. top 3: <span class="font-mono text-slate-200 font-semibold">${formatSecondsToLapTime(k.avgTop3Sec)}</span>
                  </div>
                </div>
              </div>

              <div class="flex items-center gap-2.5 shrink-0">
                <div class="text-right">
                  <div class="font-mono font-extrabold text-base sm:text-lg text-white tracking-tight">
                    ${formatSecondsToLapTime(k.bestSec)}
                  </div>
                  <div class="text-[10px] text-slate-400 font-medium">${k.bestHeatInfo}</div>
                </div>
                <svg class="w-4 h-4 text-slate-500 transition-transform ${isExpanded ? 'rotate-180' : ''}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>

            ${isExpanded ? `
              <div class="border-t border-slate-800/80 bg-track-950/60 px-3.5 py-2.5 space-y-1.5">
                <div class="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Gereden heats met kart #${k.kartNummer}</div>
                ${sortedRuns.map(run => {
                  const validCount = run.validLapsInEntry.length;
                  return `
                    <div class="flex items-center justify-between text-xs py-1.5 px-2.5 rounded-xl bg-track-900/90 border border-slate-800/80">
                      <div class="min-w-0 pr-2">
                        <div class="font-semibold text-slate-200 truncate">${escapeHtml(run.coureur)}</div>
                        <div class="text-[11px] text-slate-400">
                          ${formatDayLabel(run.datum)} • ${run.tijdstip ? run.tijdstip + ' - ' : ''}${run.heat} (P${run.pos})
                          ${validCount > 0 ? `<span class="text-emerald-400 ml-1">• ${validCount} geldige ronden</span>` : ''}
                        </div>
                      </div>
                      <div class="font-mono font-bold text-sm shrink-0 text-emerald-400">
                        ${formatSecondsToLapTime(run.bestValidSec)}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : ''}
          </div>
        `;
      }).join('');
    }

    function toggleKartExpand(kartNum) {
      if (appState.expandedKarts.has(kartNum)) {
        appState.expandedKarts.delete(kartNum);
      } else {
        appState.expandedKarts.add(kartNum);
      }
      renderLeaderboard();
    }

    function showStateBox(type, title, message) {
      const box = document.getElementById('stateContainer');
      const actions = document.getElementById('stateActions');
      document.getElementById('stateTitle').textContent = title;
      document.getElementById('stateMessage').textContent = message;
      box.classList.remove('hidden');
      actions.classList.remove('hidden');
    }

    function hideStateBox() {
      document.getElementById('stateContainer').classList.add('hidden');
    }

    function openModal(id) {
      if (id === 'settingsModal') {
        const ownerInput = document.getElementById('ownerInput');
        const repoNameInput = document.getElementById('repoNameInput');
        ownerInput.value = appState.owner;
        repoNameInput.value = appState.repoName;
        const updatePreview = () => {
          document.getElementById('previewApiUrl').textContent =
            `https://api.github.com/repos/${ownerInput.value.trim() || DEFAULT_OWNER}/${repoNameInput.value.trim() || DEFAULT_REPO_NAME}/contents/heats.txt?ref=main`;
        };
        updatePreview();
        ownerInput.oninput = updatePreview;
        repoNameInput.oninput = updatePreview;
      }
      document.getElementById(id).classList.remove('hidden');
    }

    function closeModal(id) {
      document.getElementById(id).classList.add('hidden');
    }

    function saveSettings() {
      const ownerVal = document.getElementById('ownerInput').value.trim() || DEFAULT_OWNER;
      const repoVal = document.getElementById('repoNameInput').value.trim() || DEFAULT_REPO_NAME;
      appState.owner = ownerVal;
      appState.repoName = repoVal;
      localStorage.setItem('kartcheck_owner', ownerVal);
      localStorage.setItem('kartcheck_reponame', repoVal);
      closeModal('settingsModal');
      fetchFromGitHub(true);
    }

    function resetSettings() {
      appState.owner = DEFAULT_OWNER;
      appState.repoName = DEFAULT_REPO_NAME;
      localStorage.setItem('kartcheck_owner', DEFAULT_OWNER);
      localStorage.setItem('kartcheck_reponame', DEFAULT_REPO_NAME);
      document.getElementById('ownerInput').value = DEFAULT_OWNER;
      document.getElementById('repoNameInput').value = DEFAULT_REPO_NAME;
      document.getElementById('previewApiUrl').textContent =
        `https://api.github.com/repos/${DEFAULT_OWNER}/${DEFAULT_REPO_NAME}/contents/heats.txt?ref=main`;
      showToast('Standaard GitHub-koppeling hersteld');
    }

    function clearStoredData() {
      localStorage.removeItem('kartcheck_cached_raw');
      localStorage.removeItem('kartcheck_last_sync');
      document.getElementById('manualTextArea').value = '';
      appState.entries = [];
      appState.availableDates = [];
      closeModal('pasteModal');
      showToast('Opgeslagen data gewist — opnieuw ophalen...');
      fetchFromGitHub(false);
    }

    function handleFileUpload(event) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        document.getElementById('manualTextArea').value = e.target.result;
        processManualText();
      };
      reader.readAsText(file);
    }

    function processManualText() {
      const raw = document.getElementById('manualTextArea').value;
      const parsed = parseVanDerEndeText(raw);
      if (parsed.length === 0) {
        showToast('Geen geldige heats herkend in de tekst');
        return;
      }
      localStorage.setItem('kartcheck_cached_raw', raw);
      localStorage.setItem('kartcheck_last_sync', new Date().toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' }));
      applyParsedEntries(parsed);
      document.getElementById('statusSubtitle').textContent = `Handmatig geladen • ${parsed.length} ritten`;
      closeModal('pasteModal');
      showToast(`${parsed.length} ritten succesvol ingeladen!`);
    }

    function showToast(msg) {
      const toast = document.getElementById('toast');
      document.getElementById('toastText').textContent = msg;
      toast.classList.remove('opacity-0', 'translate-y-3');
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-3');
      }, 3000);
    }

    function escapeHtml(str) {
      return String(str).replace(/[&<>"']/g, m => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      }[m]));
    }

    window.addEventListener('DOMContentLoaded', () => {
      fetchFromGitHub(false);
    });
  </script>
</body>
</html>
