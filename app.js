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
        titleRain: 'Ploaie',
        titleTemp: 'Temperatură',
        titleWind: 'Vânt'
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
        titleRain: 'Rain',
        titleTemp: 'Temperature',
        titleWind: 'Wind'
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
    const gaugeFill = document.getElementById('gaugeFill');
    const scoreEl = document.getElementById('scoreValue');
    const scoreTextEl = document.getElementById('scoreText');
    const verdictPill = document.getElementById('verdictPill');
    const verdictEl = document.getElementById('verdictText');
    const summaryEl = document.getElementById('summaryText');

    const GAUGE_CIRC = 263.89; // lungimea arcului: 2π × r(72) × 210°/360°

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

    // Culoare temperatură: albastru închis (<0°C), albastru deschis (0–4°C), alb (5–25°C), roșu (26°C+
    function tempColor(v) {
      if (v < 0) return '#2563eb';
      if (v <= 4) return '#7dd3fc';
      if (v <= 25) return 'var(--text)';
      return 'var(--bad)';
    }

    function animateScore(to) {
      const from = parseInt(scoreEl.textContent, 10) || 0;
      if (scoreAnimFrame) cancelAnimationFrame(scoreAnimFrame);
      const start = performance.now();
      const duration = 900;

      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        scoreEl.textContent = Math.round(from + (to - from) * eased);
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
      scoreTextEl.style.fill = color;
      gaugeFill.style.stroke = color;
      verdictPill.className = 'verdict-pill ' + level;

      animateScore(score);
      gaugeFill.style.strokeDashoffset = GAUGE_CIRC * (1 - score / 100);

      document.getElementById('locationName').textContent = locationLabel;
      const now = new Date();
      document.getElementById('updatedAt').textContent =
        `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

      const forecastList = document.getElementById('forecastList');
      const rows = [];

      for (let i = 0; i < 5; i++) {
        const date = new Date(daily.time[i]);
        const dayName = i === 0 ? t('today') : (i === 1 ? t('tomorrow') : I18N[lang].days[date.getDay()]);
        const prob = daily.precipitation_probability_max[i] ?? 0;
        const mm = daily.precipitation_sum[i] ?? 0;
        const minT = Math.round(daily.temperature_2m_min[i]);
        const maxT = Math.round(daily.temperature_2m_max[i]);
        const wind = Math.round(daily.wind_speed_10m_max[i]);

        const probColor = prob >= 50 ? 'var(--bad)' : (prob >= 25 ? 'var(--warn)' : 'var(--good)');
        const windColor = wind > 15 ? 'var(--bad)' : 'var(--text)';

        rows.push(`
          <div class="day-row">
            <span class="day-name" style="color: ${probColor}">${dayName}</span>
            <span class="mono">${prob}%</span>
            <span class="mono mm-cell">${mm.toFixed(1)} mm</span>
            <span class="mono temp-cell"><span style="color: ${tempColor(minT)}">${minT}°</span> / <span style="color: ${tempColor(maxT)}">${maxT}°</span></span>
            <span class="mono text-right" style="color: ${windColor}">${wind} km/h</span>
          </div>
        `);
      }
      forecastList.innerHTML = rows.join('');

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
        if (!res.ok) throw new Error('Eroare la preluarea datelor meteo.');
        const data = await res.json();

        localStorage.setItem('carwash_last_loc', JSON.stringify({ lat, lon, label }));
        renderUI(label, data.daily);
      } catch (err) {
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
      document.getElementById('rainHead').title = t('titleRain');
      document.getElementById('tempHead').title = t('titleTemp');
      document.getElementById('windHead').title = t('titleWind');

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
