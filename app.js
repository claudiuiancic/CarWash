    // ===== Traduceri RO / EN =====
    const I18N = {
      ro: {
        appName: 'Spăl Mașina?',
        gpsTitle: 'Folosește locația curentă',
        langAria: 'Schimbă limba',
        placeholder: 'Introdu orașul (ex. Timișoara)...',
        search: 'Verifică',
        stLoading: 'Se încarcă datele meteo...',
        stUpdating: 'Se actualizează prognoza...',
        stNoForecast: 'Nu am putut obține prognoza meteo. Încearcă din nou.',
        stSearching: 'Caut "{city}"...',
        stCityNotFound: 'Orașul nu a fost găsit.',
        stSearchError: 'Eroare la căutarea orașului.',
        stNoGPS: 'Browserul nu suportă GPS. Introdu orașul manual.',
        stGPSLoading: 'Se determină locația GPS...',
        stGPSDenied: 'Accesul la GPS a fost refuzat. Caută orașul manual.',
        location: 'Locație',
        now: 'Acum',
        today: 'Azi',
        tomorrow: 'Mâine',
        days: ['Duminică', 'Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri', 'Sâmbătă'],
        vGood: 'Merită din plin',
        vWarn: 'Cu rezerve',
        vBad: 'Mai bine aștepți',
        sGood: 'Nu sunt anunțate ploi relevante în următoarele zile. Mașina va rămâne curată.',
        sWarn: 'Condițiile sunt acceptabile, dar există mici șanse de precipitații sau temperaturi scăzute.',
        sBad: 'Sunt șanse mari să se murdărească imediat sau să înghețe chederele.',
        todayShort: 'Azi',
        tomorrowShort: 'Mâine',
        daysShort: ['Dum', 'Lun', 'Mar', 'Mie', 'Joi', 'Vin', 'Sâm'],
        bestDay: '{day} e cea mai bună zi de spălat',
        bestNoRain: 'Fără ploaie',
        bestLowRain: 'Doar {p}% șanse de ploaie',
        wind: 'vânt',
        noBest: 'Nicio zi bună în următoarele zile',
        noBestSub: 'Mai verifică peste o zi-două.',
        ideal: 'IDEAL',
        dayScore: 'Scor zi'
      },
      en: {
        appName: 'Wash My Car?',
        gpsTitle: 'Use current location',
        langAria: 'Switch language',
        placeholder: 'Enter the city (e.g. London)...',
        search: 'Check',
        stLoading: 'Loading weather data...',
        stUpdating: 'Updating forecast...',
        stNoForecast: 'Could not get the weather forecast. Please try again.',
        stSearching: 'Searching for "{city}"...',
        stCityNotFound: 'City not found.',
        stSearchError: 'Error searching for the city.',
        stNoGPS: 'Your browser does not support GPS. Enter the city manually.',
        stGPSLoading: 'Determining GPS location...',
        stGPSDenied: 'GPS access was denied. Search for the city manually.',
        location: 'Location',
        now: 'Now',
        today: 'Today',
        tomorrow: 'Tomorrow',
        days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        vGood: 'Worth it',
        vWarn: 'Borderline',
        vBad: 'Better to wait',
        sGood: 'No significant rain is expected in the coming days. The car will stay clean.',
        sWarn: 'Conditions are acceptable, but there is a small chance of precipitation or low temperatures.',
        sBad: 'High chance the car gets dirty right away or the seals freeze.',
        todayShort: 'Today',
        tomorrowShort: 'Tmrw',
        daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        bestDay: '{day} is the best day to wash',
        bestNoRain: 'No rain',
        bestLowRain: 'Only {p}% chance of rain',
        wind: 'wind',
        noBest: 'No good day in the coming days',
        noBestSub: 'Check again in a day or two.',
        ideal: 'BEST',
        dayScore: 'Day score'
      }
    };

    // Limba aleasă manual are prioritate; altfel urmează limba browserului
    const savedLang = localStorage.getItem('carwash_lang');
    let lang = (savedLang === 'ro' || savedLang === 'en')
      ? savedLang
      : ((navigator.language || '').toLowerCase().startsWith('ro') ? 'ro' : 'en');

    const t = (key, params) => {
      let s = I18N[lang][key];
      if (params) for (const k in params) s = s.replace('{' + k + '}', params[k]);
      return s;
    };

    // Generează automat PNG-ul 512x512 din SVG pentru iOS "Add to Home Screen"
    (function setupAppIcon() {
      const svgMarkup = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
        <defs>
          <radialGradient id="bg01" cx="50%" cy="45%" r="65%">
            <stop offset="0%" stop-color="#281d4d"/>
            <stop offset="65%" stop-color="#161622"/>
            <stop offset="100%" stop-color="#11111a"/>
          </radialGradient>
        </defs>
        <rect width="512" height="512" fill="url(#bg01)"/>
        <g transform="translate(107, 107) scale(18.625)">
          <path d="M2.52 3.515A2.5 2.5 0 0 1 4.82 2h6.362c1 0 1.904.596 2.298 1.515l.792 1.848c.075.175.21.319.38.404.5.25.855.715.965 1.262l.335 1.679q.05.242.049.49v.413c0 .814-.39 1.543-1 1.997V13.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-1.338c-1.292.048-2.745.088-4 .088s-2.708-.04-4-.088V13.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-1.892c-.61-.454-1-1.183-1-1.997v-.413a2.5 2.5 0 0 1 .049-.49l.335-1.68c.11-.546.465-1.012.964-1.261a.8.8 0 0 0 .381-.404l.792-1.848ZM3 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2m10 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2M6 8a1 1 0 0 0 0 2h4a1 1 0 1 0 0-2zM2.906 5.189a.51.51 0 0 0 .497.731c.91-.073 3.35-.17 4.597-.17s3.688.097 4.597.17a.51.51 0 0 0 .497-.731l-.956-1.913A.5.5 0 0 0 11.691 3H4.309a.5.5 0 0 0-.447.276L2.906 5.19Z" fill="#f4f4f6"/>
        </g>
      </svg>`;

      const img = new Image();
      const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);

      img.onload = function () {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, 512, 512);
        URL.revokeObjectURL(url);

        const pngDataUrl = canvas.toDataURL('image/png');
        document.getElementById('appleTouchIcon').setAttribute('href', pngDataUrl);

        // Injectează și un Web App Manifest dinamic pentru Android/Chrome
        const manifest = {
          name: I18N[lang].appName,
          short_name: I18N[lang].appName,
          start_url: '.',
          display: 'standalone',
          background_color: '#09090e',
          theme_color: '#09090e',
          icons: [{ src: pngDataUrl, sizes: '512x512', type: 'image/png' }]
        };
        const manifestLink = document.createElement('link');
        manifestLink.rel = 'manifest';
        manifestLink.href = 'data:application/manifest+json,' + encodeURIComponent(JSON.stringify(manifest));
        document.head.appendChild(manifestLink);
      };
      img.src = url;
    })();

    const cityInput = document.getElementById('cityInput');
    const searchBtn = document.getElementById('searchBtn');
    const gpsBtn = document.getElementById('gpsBtn');
    const statusBox = document.getElementById('statusBox');
    const resultContainer = document.getElementById('resultContainer');
    const statusText = document.getElementById('statusText');
    // ===== Gauge tip bord de mașină (segmente + ac) =====
    const LEVEL_COLORS = { good: '#10b981', warn: '#f59e0b', bad: '#ef4444' };
    const levelOf = (s) => (s >= 75 ? 'good' : (s >= 45 ? 'warn' : 'bad'));

    const gauge = (function buildGauge(svg) {
      const NS = 'http://www.w3.org/2000/svg';
      const C = 100, N = 40, A0 = -125, SW = 250;
      const el = (tag, attrs, parent) => {
        const e = document.createElementNS(NS, tag);
        for (const k in attrs) e.setAttribute(k, attrs[k]);
        parent.appendChild(e);
        return e;
      };
      // unghi în grade, 0 = ora 12, sens orar
      const pt = (r, a) => {
        const rad = a * Math.PI / 180;
        return [C + r * Math.sin(rad), C - r * Math.cos(rad)];
      };

      const defs = el('defs', {}, svg);
      const glow = el('filter', { id: 'tickGlow', x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs);
      el('feGaussianBlur', { stdDeviation: 2.2, result: 'b' }, glow);
      const merge = el('feMerge', {}, glow);
      el('feMergeNode', { in: 'b' }, merge);
      el('feMergeNode', { in: 'SourceGraphic' }, merge);
      const face = el('radialGradient', { id: 'gaugeFace', cx: '50%', cy: '50%', r: '50%' }, defs);
      el('stop', { offset: 0, 'stop-color': '#1d1d2b' }, face);
      el('stop', { offset: 1, 'stop-color': '#12121a' }, face);

      // cadranul se estompează spre bază, ca să nu fie tăiat brusc deasupra locației
      const fadeGrad = el('linearGradient', { id: 'faceFadeGrad', gradientUnits: 'userSpaceOnUse', x1: 0, y1: 110, x2: 0, y2: 156 }, defs);
      el('stop', { offset: 0, 'stop-color': '#fff' }, fadeGrad);
      el('stop', { offset: 1, 'stop-color': '#fff', 'stop-opacity': 0 }, fadeGrad);
      const fadeMask = el('mask', { id: 'faceFade', maskUnits: 'userSpaceOnUse', x: 0, y: -4, width: 200, height: 204 }, defs);
      el('rect', { x: 0, y: -4, width: 200, height: 204, fill: 'url(#faceFadeGrad)' }, fadeMask);

      el('circle', { cx: C, cy: C, r: 95, fill: 'url(#gaugeFace)', stroke: '#242433', 'stroke-width': 1.2, mask: 'url(#faceFade)' }, svg);

      const ticks = [];
      const tickGroup = el('g', { filter: 'url(#tickGlow)' }, svg);
      for (let i = 0; i <= N; i++) {
        const a = A0 + SW * i / N;
        const major = i % 4 === 0;
        const [x0, y0] = pt(major ? 70 : 74, a);
        const [x1, y1] = pt(87, a);
        const line = el('line', {
          x1: x0, y1: y0, x2: x1, y2: y1,
          'stroke-width': major ? 3.6 : 2.6, 'stroke-linecap': 'round', stroke: '#2a2a38'
        }, tickGroup);
        ticks.push({ line, value: 100 * i / N });
      }

      [0, 20, 40, 60, 80, 100].forEach((v) => {
        const [x, y] = pt(58, A0 + SW * v / 100);
        el('text', { x, y: y + 3.5, 'text-anchor': 'middle', class: 'gauge-scale' }, svg).textContent = v;
      });

      const needle = el('g', { class: 'gauge-needle' }, svg);
      el('path', { d: `M ${C - 3.2} ${C + 12} L ${C - 0.9} ${C - 80} L ${C + 0.9} ${C - 80} L ${C + 3.2} ${C + 12} Z`, fill: '#f4f4f6' }, needle);
      const needleTip = el('path', { d: `M ${C - 1.3} ${C - 62} L ${C - 0.9} ${C - 80} L ${C + 0.9} ${C - 80} L ${C + 1.3} ${C - 62} Z` }, needle);
      el('circle', { cx: C, cy: C, r: 9, fill: '#191926', stroke: '#3a3a4d', 'stroke-width': 2 }, svg);
      const hub = el('circle', { cx: C, cy: C, r: 3.5 }, svg);

      const num = el('text', { x: C, y: 150, 'text-anchor': 'middle', class: 'score-text' }, svg);
      const value = el('tspan', { id: 'scoreValue' }, num);
      value.textContent = '0';
      el('tspan', { class: 'score-unit', dx: 2, dy: -12 }, num).textContent = '%';

      let current = 0;
      function set(s) {
        current = s;
        const color = LEVEL_COLORS[levelOf(s)];
        ticks.forEach(({ line, value: v }) => {
          line.setAttribute('stroke', v <= s + 0.01 ? LEVEL_COLORS[levelOf(v)] : '#2a2a38');
        });
        needle.setAttribute('transform', `rotate(${A0 + SW * s / 100} ${C} ${C})`);
        needleTip.setAttribute('fill', color);
        hub.setAttribute('fill', color);
        value.textContent = Math.round(s);
      }
      set(0);
      return { set, get: () => current };
    })(document.getElementById('gauge'));

    const verdictPill = document.getElementById('verdictPill');
    const verdictEl = document.getElementById('verdictText');
    const summaryEl = document.getElementById('summaryText');

    let scoreAnimFrame = null;
    let currentStatus = null;
    let lastRender = null;

    function showStatus(key, params = null, isError = false) {
      currentStatus = { key, params, isError };
      resultContainer.classList.add('hidden');
      statusBox.classList.remove('hidden');
      statusBox.className = 'card status' + (isError ? ' error' : '');
      statusText.textContent = t(key, params);
    }

    function calculateWashScore(daily) {
      let score = 100;

      const weights = [45, 35, 20, 10];

      for (let i = 0; i < 4; i++) {
        const prob = daily.precipitation_probability_max[i] ?? 0;
        const mm = daily.precipitation_sum[i] ?? 0;

        if (prob >= 50 || mm >= 1.0) {
          score -= Math.round((prob / 100) * weights[i]);
        }
      }

      const minTempToday = daily.temperature_2m_min[0];
      const maxTempToday = daily.temperature_2m_max[0];

      if (minTempToday <= -2) {
        score -= 25;
      } else if (minTempToday <= 1) {
        score -= 10;
      }

      if (maxTempToday >= 32) {
        score -= 10;
      }

      const windToday = daily.wind_speed_10m_max[0];
      if (windToday >= 35) {
        score -= 15;
      }

      return Math.max(0, Math.min(100, score));
    }

    // ===== Prognoză: scor pe zi, iconițe, ziua recomandată =====
    // Data locală (new Date('YYYY-MM-DD') e UTC și poate decala ziua)
    const parseDay = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };

    // Condițiile zilei + ploaia de a doua zi (mașina trebuie să rămână curată)
    function dayScore(daily, i) {
      const p = daily.precipitation_probability_max[i] ?? 0;
      const mm = daily.precipitation_sum[i] ?? 0;
      let s = 100;
      s -= (p >= 50 || mm >= 1) ? p * 0.8 : p * 0.3;
      const pNext = daily.precipitation_probability_max[i + 1];
      if (pNext != null && pNext >= 50) s -= pNext * 0.35;
      const mn = daily.temperature_2m_min[i];
      if (mn <= -2) s -= 25; else if (mn <= 1) s -= 10;
      if (daily.temperature_2m_max[i] >= 32) s -= 10;
      if (daily.wind_speed_10m_max[i] >= 35) s -= 15;
      return Math.max(0, Math.min(100, Math.round(s)));
    }

    function wxIcon(day) {
      const snow = day.mm >= 0.5 && day.max <= 1;
      const kind = snow ? 'snow' : (day.prob >= 50 || day.mm >= 1) ? 'rain' : day.prob >= 20 ? 'cloud' : 'sun';
      const cloud = '<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 11.3 3.5 3.5 0 0 0 7 18z" fill="#2f3446" stroke="#9aa3b8" stroke-width="1.4" stroke-linejoin="round"/>';
      const sun = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fbbf24"/>` +
        [0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
          const t = a * Math.PI / 180;
          return `<line x1="${cx + Math.cos(t) * (r + 2)}" y1="${cy + Math.sin(t) * (r + 2)}" x2="${cx + Math.cos(t) * (r + 4)}" y2="${cy + Math.sin(t) * (r + 4)}" stroke="#fbbf24" stroke-width="1.6" stroke-linecap="round"/>`;
        }).join('');
      const body = {
        sun: sun(12, 12, 4.5),
        cloud: sun(8.5, 8, 3.2) + cloud,
        rain: '<g transform="translate(0 -3)">' + cloud + '</g>' + [8, 12, 16].map((x) => `<line x1="${x}" y1="17.5" x2="${x - 1.5}" y2="21.5" stroke="#38bdf8" stroke-width="1.7" stroke-linecap="round"/>`).join(''),
        snow: '<g transform="translate(0 -3)">' + cloud + '</g>' + [8, 12, 16].map((x) => `<circle cx="${x}" cy="19.5" r="1.3" fill="#e0f2fe"/>`).join('')
      }[kind];
      return `<svg class="wx" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
    }

    const ICON_SPARK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>';
    const ICON_CLOCK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
    const ICON_DROP = '<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>';

    function renderForecast(daily) {
      const n = Math.min(5, daily.time.length);
      const days = [];
      for (let i = 0; i < n; i++) {
        const wd = parseDay(daily.time[i]).getDay();
        days.push({
          i,
          name: i === 0 ? t('today') : (i === 1 ? t('tomorrow') : I18N[lang].days[wd]),
          short: i === 0 ? t('todayShort') : (i === 1 ? t('tomorrowShort') : I18N[lang].daysShort[wd]),
          prob: daily.precipitation_probability_max[i] ?? 0,
          mm: daily.precipitation_sum[i] ?? 0,
          min: Math.round(daily.temperature_2m_min[i]),
          max: Math.round(daily.temperature_2m_max[i]),
          wind: Math.round(daily.wind_speed_10m_max[i]),
          score: dayScore(daily, i)
        });
      }

      // Ultima zi nu are „a doua zi” în date, deci nu o recomandăm
      const candidates = days.slice(0, Math.max(1, n - 1));
      let best = candidates.reduce((a, b) => (b.score > a.score ? b : a));
      if (best.score < 75) best = null;

      let banner;
      if (best) {
        const why = best.prob < 20 ? t('bestNoRain') : t('bestLowRain', { p: best.prob });
        banner = `<div class="best">${ICON_SPARK}<div><b>${t('bestDay', { day: best.name })}</b>` +
          `<small>${why}, ${best.min}°…${best.max}°, ${t('wind')} ${best.wind} km/h</small></div></div>`;
      } else {
        banner = `<div class="best none">${ICON_CLOCK}<div><b>${t('noBest')}</b><small>${t('noBestSub')}</small></div></div>`;
      }

      const tiles = days.map((d) => {
        const isBest = best && best.i === d.i;
        return `
          <div class="day-tile${isBest ? ' is-best' : ''}">
            ${isBest ? `<span class="day-badge">${t('ideal')}</span>` : ''}
            <span class="day-short" title="${d.name}">${d.short}</span>
            ${wxIcon(d)}
            <span class="day-temp">${d.max}° <i>${d.min}°</i></span>
            <span class="day-rain${d.prob >= 50 ? ' high' : ''}">${ICON_DROP}${d.prob}%</span>
            <span class="day-wind${d.wind >= 35 ? ' strong' : ''}">${d.wind} km/h</span>
            <div class="day-meter" title="${t('dayScore')}: ${d.score}"><div style="width:${d.score}%;background:${LEVEL_COLORS[levelOf(d.score)]}"></div></div>
          </div>`;
      }).join('');

      document.getElementById('bestDay').innerHTML = banner;
      document.getElementById('forecastList').innerHTML = tiles;
    }

    function animateScore(to) {
      const from = gauge.get();
      if (scoreAnimFrame) cancelAnimationFrame(scoreAnimFrame);
      const start = performance.now();
      const duration = 900;

      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        gauge.set(from + (to - from) * eased);
        if (p < 1) scoreAnimFrame = requestAnimationFrame(tick);
      }
      scoreAnimFrame = requestAnimationFrame(tick);
    }

    function renderUI(locationLabel, daily) {
      const score = calculateWashScore(daily);

      let level, color, glow;
      if (score >= 75) {
        level = 'good';
        color = 'var(--good)';
        glow = 'rgba(16, 185, 129, 0.16)';
        verdictEl.textContent = t('vGood');
        summaryEl.textContent = t('sGood');
      } else if (score >= 45) {
        level = 'warn';
        color = 'var(--warn)';
        glow = 'rgba(245, 158, 11, 0.14)';
        verdictEl.textContent = t('vWarn');
        summaryEl.textContent = t('sWarn');
      } else {
        level = 'bad';
        color = 'var(--bad)';
        glow = 'rgba(239, 68, 68, 0.14)';
        verdictEl.textContent = t('vBad');
        summaryEl.textContent = t('sBad');
      }

      document.body.style.setProperty('--glow', glow);
      verdictPill.className = 'verdict-pill ' + level;

      animateScore(score);

      document.getElementById('locationName').textContent = locationLabel;
      const now = new Date();
      document.getElementById('updatedAt').textContent =
        `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

      renderForecast(daily);

      statusBox.classList.add('hidden');
      resultContainer.classList.remove('hidden');
      currentStatus = null;
      lastRender = { label: locationLabel, daily };
    }

    async function fetchWeather(lat, lon, label) {
      showStatus('stUpdating');
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=precipitation_probability_max,precipitation_sum,temperature_2m_max,temperature_2m_min,wind_speed_10m_max&timezone=auto&forecast_days=5`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Open-Meteo HTTP ' + res.status);
        const data = await res.json();
        if (!data.daily) throw new Error('Open-Meteo: răspuns fără date zilnice');

        localStorage.setItem('carwash_last_loc', JSON.stringify({ lat, lon, label }));
        renderUI(label, data.daily);
      } catch (err) {
        // Eroarea reală ajunge în consolă; altfel orice bug de afișare arată ca eroare de rețea
        console.error('[carwash] fetchWeather:', err);
        showStatus('stNoForecast', null, true);
      }
    }

    async function searchCity(cityName) {
      if (!cityName.trim()) return;
      showStatus('stSearching', { city: cityName });
      try {
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=${lang}&format=json`;
        const res = await fetch(url);
        const data = await res.json();

        if (!data.results || data.results.length === 0) {
          showStatus('stCityNotFound', null, true);
          return;
        }

        const place = data.results[0];
        const label = `${place.name}${place.admin1 ? ', ' + place.admin1 : ''}`;
        fetchWeather(place.latitude, place.longitude, label);
      } catch (err) {
        showStatus('stSearchError', null, true);
      }
    }

    function useGPS() {
      if (!navigator.geolocation) {
        showStatus('stNoGPS', null, true);
        return;
      }
      showStatus('stGPSLoading');
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;
          let label = `${latitude.toFixed(2)}, ${longitude.toFixed(2)}`;
          try {
            const rev = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`);
            const revData = await rev.json();
            const city = revData.address.city || revData.address.town || revData.address.village || revData.address.county;
            if (city) label = city;
          } catch (_) {}
          fetchWeather(latitude, longitude, label);
        },
        () => {
          showStatus('stGPSDenied', null, true);
        },
        { timeout: 8000 }
      );
    }

    searchBtn.addEventListener('click', () => searchCity(cityInput.value));
    cityInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') searchCity(cityInput.value);
    });
    gpsBtn.addEventListener('click', useGPS);

    // ===== Schimbare limba RO / EN =====
    const langBtn = document.getElementById('langBtn');

    function applyLang() {
      document.documentElement.lang = lang;
      document.title = t('appName');
      const metaApple = document.querySelector('meta[name="apple-mobile-web-app-title"]');
      if (metaApple) metaApple.setAttribute('content', t('appName'));
      gpsBtn.title = t('gpsTitle');
      gpsBtn.setAttribute('aria-label', t('gpsTitle'));
      langBtn.textContent = lang === 'ro' ? 'EN' : 'RO';
      langBtn.setAttribute('aria-label', t('langAria'));
      cityInput.placeholder = t('placeholder');
      searchBtn.textContent = t('search');

      if (lastRender) {
        renderUI(lastRender.label, lastRender.daily);
      } else if (currentStatus) {
        showStatus(currentStatus.key, currentStatus.params, currentStatus.isError);
      } else {
        statusText.textContent = t('stLoading');
        document.getElementById('locationName').textContent = t('location');
        document.getElementById('updatedAt').textContent = t('now');
      }
    }

    langBtn.addEventListener('click', () => {
      lang = lang === 'ro' ? 'en' : 'ro';
      localStorage.setItem('carwash_lang', lang);
      applyLang();
    });

    applyLang();

    window.addEventListener('DOMContentLoaded', () => {
      const saved = localStorage.getItem('carwash_last_loc');
      if (saved) {
        const { lat, lon, label } = JSON.parse(saved);
        fetchWeather(lat, lon, label);
      } else {
        useGPS();
      }
    });
