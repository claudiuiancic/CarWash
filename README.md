<div align="center">

# 🚿 CarWash

### Is it worth washing your car today?

A tiny weather-powered web app that turns a 5-day forecast into one score and a verdict.

[![Live demo](https://img.shields.io/badge/demo-iancic.ro%2Fcarwash-7c3aed?style=for-the-badge)](https://iancic.ro/carwash)
![Zero dependencies](https://img.shields.io/badge/deps-none-10b981?style=for-the-badge)
![RO / EN](https://img.shields.io/badge/lang-RO%20%2F%20EN-a78bfa?style=for-the-badge)

</div>

---

## ✨ Features

- 📍 **GPS or city search** — one tap for your current location, or type any city
- 📊 **Wash score (0–100%)** — car-dashboard gauge with lit segments, an animated needle and a color-coded verdict
- 📅 **5-day forecast** — one tile per day with weather icon, max/min temperature, rain chance, wind and a per-day wash score
- ✨ **Best day to wash** — a banner picks the best of the next days (or tells you to wait)
- 🌐 **RO / EN** — follows your browser language, with a manual toggle next to the GPS button
- 📱 **PWA-ready** — installable to the home screen on mobile
- ⚡ **No frameworks, no build step** — plain HTML, CSS and JavaScript

## 🧮 How the score is calculated

The score starts at **100%** and loses points when conditions turn against a fresh wash:

| Condition | Penalty |
|---|---|
| Rain probability in the next 4 days | up to −45 / −35 / −20 / −10 |
| Freezing night (min ≤ −2 °C, or ≤ 1 °C) | −25 / −10 |
| Extreme heat (max ≥ 32 °C) | −10 |
| Strong wind (≥ 35 km/h) | −15 |

**Verdicts:** ≥ 75% 🟢 worth it · 45–74% 🟡 borderline · < 45% 🔴 better to wait

### Best day to wash

Each forecast day gets its own score: the day's rain, **plus rain the following day** (a fresh wash should stay clean), freezing nights, heat and strong wind. The highest-scoring day is highlighted as **BEST** — only if it reaches 75%; otherwise the app says there's no good day yet. The last forecast day is never recommended, since there's no data for the day after it.

## 🌍 Live

Open **[iancic.ro/carwash](https://iancic.ro/carwash)** — nothing to install.

## 🛠 Tech & data

- Vanilla HTML / CSS / JS, zero dependencies
- [Open-Meteo](https://open-meteo.com/) for forecast & geocoding (no API key required)
- [Nominatim](https://www.openstreetmap.org/) for reverse geocoding of the GPS position

## 📁 Structure

```
index.html   markup
style.css    styles
app.js       logic + translations (RO/EN)
```

## ▶️ Run locally

```bash
git clone https://github.com/claudiuiancic/CarWash.git
cd CarWash
python3 -m http.server 8080
# open http://localhost:8080
```

## 🚀 Deploy

Upload `index.html`, `app.js` and `style.css`. `index.html` loads them as `app.js?v=N` / `style.css?v=N` — **bump `N` whenever you change JS or CSS**, otherwise browsers may keep a cached old `app.js` next to the new HTML and the app breaks ("Could not get the weather forecast").

---

## 🇷🇴 Română

**Merită să speli mașina azi?** O mini-aplicație web care transformă prognoza meteo pe 5 zile într-un singur scor și un verdict.

- 📍 **GPS sau căutare oraș** — un tap pentru locația curentă sau tastezi orice oraș
- 📊 **Scor de spălare (0–100%)** — gauge tip bord de mașină, cu segmente care se aprind, ac animat și verdict colorat
- 📅 **Prognoză pe 5 zile** — câte o plăcuță pe zi cu iconiță de vreme, temperaturi max/min, șansă de ploaie, vânt și scorul zilei
- ✨ **Cea mai bună zi de spălat** — un banner alege ziua ideală din următoarele zile (sau îți spune să mai aștepți)
- 🌐 **RO / EN** — urmează limba browserului, cu comutator manual lângă butonul GPS
- 📱 **PWA-ready** — se poate instala pe ecranul principal
- ⚡ **Fără frameworks, fără build** — HTML, CSS și JavaScript simplu

Scorul pornește de la **100%** și scade când vremea se strică: ploaie în următoarele 4 zile (până la −45 / −35 / −20 / −10), noapte de îngheț (min ≤ −2 °C / ≤ 1 °C: −25 / −10), caniculă (max ≥ 32 °C: −10), vânt puternic (≥ 35 km/h: −15).

**Verdicte:** ≥ 75% 🟢 merită din plin · 45–74% 🟡 cu rezerve · < 45% 🔴 mai bine aștepți

**Ziua recomandată:** fiecare zi primește un scor propriu (ploaia din ziua respectivă, ploaia de a doua zi, îngheț, caniculă, vânt). Cea mai bună zi e marcată **IDEAL**, doar dacă are cel puțin 75%.

**Live:** **[iancic.ro/carwash](https://iancic.ro/carwash)** — nu trebuie să instalezi nimic.

**Date:** [Open-Meteo](https://open-meteo.com/) (prognoză + geocoding, fără API key) și [Nominatim](https://www.openstreetmap.org/) (reverse geocoding pentru poziția GPS).

**Rulează local:**

```bash
git clone https://github.com/claudiuiancic/CarWash.git
cd CarWash
python3 -m http.server 8080
# deschide http://localhost:8080
```

**Deploy:** urcă `index.html`, `app.js` și `style.css`. La fiecare modificare de JS sau CSS crește `?v=N` din `index.html`, altfel browserul poate folosi un `app.js` vechi din cache.