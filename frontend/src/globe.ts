/**
 * JARVIS GLOBE 3D — ArcGIS HD Satellite + Bar Carrousel Webcams Live & Lecteur Vidéo
 */

import { windyService, WindyWebcam } from "./windy_webcams";

const BASE_ARCGIS_URL = "https://www.arcgis.com/home/webscene/viewer.html?webscene=6682f70b89c4483f88e8df839a011c1e&ui=min";

let currentUrl = "";
let currentLat = 47.9742;
let currentLon = 2.7708;
let currentAlt = 20000;
let isWebcamsVisible = false; // Par défaut : désactivé
let activeWebcam: WindyWebcam | null = null;
let currentViewMode: "video" | "image" = "video";
let refreshInterval: number | null = null;
let timerSeconds = 600;

export function initJarvisGlobe() {
  updateWebcamButtonStatus();
}

function buildArcGisUrl(lat: number, lon: number, altitude: number = 25000, tilt: number = 0, heading: number = 0): string {
  // heading=0 (Nord droit en haut), tilt=0 (vue zénithale parfaitement droite sans inclinaison de travers)
  return `${BASE_ARCGIS_URL}&viewpoint=cam:${lon},${lat},${altitude};${heading};${tilt}`;
}


export function updateWebcamButtonStatus() {
  const btn = document.getElementById("globe-webcams-toggle");
  if (!btn) return;

  const key = windyService.getApiKey().trim();

  if (key && key !== "") {
    btn.style.borderColor = "#00ff88";
    btn.style.color = "#00ff88";
    btn.style.background = isWebcamsVisible ? "rgba(0, 255, 136, 0.4)" : "rgba(0, 255, 136, 0.15)";
    btn.style.boxShadow = isWebcamsVisible ? "0 0 25px rgba(0, 255, 136, 0.8)" : "0 0 12px rgba(0, 255, 136, 0.35)";
    btn.innerHTML = isWebcamsVisible ? `<span>📹</span> ● WEBCAMS LIVE (ACTIF)` : `<span>📹</span> AFFICHER WEBCAMS LIVE`;
  } else {
    btn.style.borderColor = "#ff4444";
    btn.style.color = "#ff4444";
    btn.style.background = "rgba(255, 68, 68, 0.2)";
    btn.style.boxShadow = "0 0 15px rgba(255, 68, 68, 0.5)";
    btn.innerHTML = `<span>⚠</span> CLÉ WEBCAMS REQUISE`;
  }
}

export function toggleWindyWebcams(e?: Event) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }

  const key = windyService.getApiKey().trim();
  if (!key) {
    const missingModal = document.getElementById("webcam-missing-key-modal");
    if (missingModal) missingModal.style.display = "flex";
    return;
  }

  isWebcamsVisible = !isWebcamsVisible;
  updateWebcamButtonStatus();

  const bar = document.getElementById("globe-webcams-bar");
  if (bar) {
    if (isWebcamsVisible) {
      bar.style.display = "flex";
      loadWebcamsForCurrentZone(true);
    } else {
      bar.style.display = "none";
    }
  }
}

export function closeMissingKeyModal(e?: Event) {
  if (e) e.stopPropagation();
  const missingModal = document.getElementById("webcam-missing-key-modal");
  if (missingModal) missingModal.style.display = "none";
}

function show() {
  const overlay = document.getElementById("globe-overlay");
  const orbCanvas = document.getElementById("orb-canvas");
  if (!overlay) return;

  overlay.style.display = "flex";
  if (orbCanvas) orbCanvas.classList.add("minimized");

  const brackets = document.querySelectorAll('.globe-bracket');
  brackets.forEach(b => (b as HTMLElement).style.opacity = '0');

  setTimeout(() => {
    overlay.style.transition = "opacity 0.6s ease";
    overlay.style.opacity = "1";
  }, 20);

  updateWebcamButtonStatus();
}

function hide() {
  const overlay = document.getElementById("globe-overlay");
  const orbCanvas = document.getElementById("orb-canvas");
  const iframe = document.getElementById("globe-iframe") as HTMLIFrameElement;
  const bar = document.getElementById("globe-webcams-bar");
  const missingModal = document.getElementById("webcam-missing-key-modal");

  if (!overlay) return;
  overlay.style.transition = "opacity 0.4s ease";
  overlay.style.opacity = "0";
  if (orbCanvas) orbCanvas.classList.remove("minimized");

  const brackets = document.querySelectorAll('.globe-bracket');
  brackets.forEach(b => (b as HTMLElement).style.opacity = '0.6');

  closeWebcamModal();
  if (missingModal) missingModal.style.display = "none";
  if (bar) bar.style.display = "none";
  isWebcamsVisible = false;
  updateWebcamButtonStatus();

  setTimeout(() => {
    overlay.style.display = "none";
    if (iframe) iframe.src = "about:blank";
    currentUrl = "";
  }, 450);
}

function loadGlobeUrl(url: string) {
  const iframe = document.getElementById("globe-iframe") as HTMLIFrameElement;
  if (!iframe) return;
  if (currentUrl !== url) {
    currentUrl = url;
    iframe.src = url;
  }
}

// ── Gestion des Webcams ──────────────────────────────────────────────────────

(window as any).onWindyWebcamsResult = (rawWebcams: any[]) => {
  if (!rawWebcams || !Array.isArray(rawWebcams)) {
    renderWebcamsBar([]);
    return;
  }
  const parsed: WindyWebcam[] = rawWebcams.map((item: any) => ({
    id: String(item.webcamId || item.id),
    title: item.title || "Webcam Live",
    lat: item.location?.latitude || 0,
    lon: item.location?.longitude || 0,
    city: item.location?.city || "",
    country: item.location?.country || "",
    thumbnail: item.images?.current?.preview || item.images?.current?.thumbnail || item.images?.current?.icon || "",
    currentImage: item.images?.current?.preview || item.images?.current?.thumbnail || item.images?.current?.icon || "",
    lastUpdate: item.images?.current?.updateTime || new Date().toISOString(),
    status: item.status || "active",
    playerUrl: item.player?.day || item.player?.live || "",
    detailUrl: item.urls?.detail || ""
  }));
  renderWebcamsBar(parsed);
};

export function searchWebcamsCity(cityName: string) {
  if (!cityName || !cityName.trim()) return;
  const bar = document.getElementById("globe-webcams-bar");
  if (bar) {
    bar.innerHTML = `
      <div style="font-size:12px;color:#00ff88;padding:12px 18px;display:flex;align-items:center;gap:10px;letter-spacing:2px;font-family:'Courier New',monospace;">
        <span style="display:inline-block;animation:spin 1s linear infinite;">🛰</span> RECHERCHE DE "${cityName.toUpperCase()}" & ACQUISITION DES FLUX EN DIRECT...
      </div>
    `;
  }

  const ws = (window as any).ws;
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({ type: "get_windy_webcams", city_query: cityName.trim() }));
  }
}

export function selectWebcamPreset(lat: number, lon: number, name: string) {
  currentLat = lat;
  currentLon = lon;
  currentAlt = 25000;
  const url = buildArcGisUrl(lat, lon, currentAlt, 0, 0);

  loadGlobeUrl(url);

  const tLabel = document.getElementById("globe-target-label");
  const cLabel = document.getElementById("globe-coords");
  if (tLabel) tLabel.textContent = `📍 ${name.toUpperCase()}`;
  if (cLabel) cLabel.textContent = `LAT ${lat.toFixed(4)}°  LON ${lon.toFixed(4)}°`;

  loadWebcamsForCurrentZone(true);
}

export async function loadWebcamsForCurrentZone(immediate: boolean = false) {
  const bar = document.getElementById("globe-webcams-bar");
  if (!bar) return;

  bar.innerHTML = `
    <div style="font-size:12px;color:#00ff88;padding:12px 18px;display:flex;align-items:center;gap:10px;letter-spacing:2px;font-family:'Courier New',monospace;">
      <span style="display:inline-block;animation:spin 1s linear infinite;">🛰</span> ACQUISITION DES FLUX WEBCAMS SATELLITE EN DIRECT...
    </div>
  `;

  const bbox = windyService.getBoundingBox(currentLat, currentLon, currentAlt);

  const ws = (window as any).ws;
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({ type: "get_windy_webcams", bbox: bbox }));
  } else {
    try {
      const webcams = await windyService.fetchWebcams(bbox);
      renderWebcamsBar(webcams);
    } catch (err) {
      bar.innerHTML = `<div style="font-size:11px;color:#ff5555;padding:10px 14px;">Erreur de connexion aux serveurs Windy</div>`;
    }
  }
}

function renderWebcamsBar(webcams: WindyWebcam[]) {
  const bar = document.getElementById("globe-webcams-bar");
  if (!bar) return;
  bar.innerHTML = "";

  const navRow = document.createElement("div");
  navRow.style.cssText = `
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    width: 100%;
    margin-bottom: 8px;
    padding-bottom: 6px;
    border-bottom: 1px solid rgba(0, 255, 136, 0.25);
    font-family: 'Courier New', monospace;
  `;

  navRow.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
      <div style="position:relative;display:flex;align-items:center;">
        <input id="webcam-search-input" type="text" placeholder="🔍 Rechercher ville (Madrid, Tokyo, Paris...)" 
          style="background:#020712;border:1px solid #00ff88;color:#00ff88;padding:4px 8px;font-size:11px;border-radius:2px;font-family:'Courier New',monospace;width:240px;outline:none;" />
        <button id="webcam-search-btn" style="background:rgba(0,255,136,0.25);border:1px solid #00ff88;color:#00ff88;padding:4px 8px;font-size:11px;margin-left:4px;cursor:pointer;border-radius:2px;">GO</button>
      </div>
      <div style="display:flex;gap:5px;flex-wrap:wrap;font-size:10px;">
        <span onclick="window.selectWebcamPreset(47.9742, 2.7708, 'Amilly (Ma Position)')" style="cursor:pointer;background:rgba(0,255,136,0.15);border:1px solid rgba(0,255,136,0.4);color:#00ff88;padding:3px 6px;border-radius:2px;">📍 Position</span>
        <span onclick="window.selectWebcamPreset(48.8566, 2.3522, 'Paris')" style="cursor:pointer;background:rgba(0,255,136,0.15);border:1px solid rgba(0,255,136,0.4);color:#00ff88;padding:3px 6px;border-radius:2px;">🗼 Paris</span>
        <span onclick="window.selectWebcamPreset(45.9237, 6.8694, 'Chamonix / Mont-Blanc')" style="cursor:pointer;background:rgba(0,255,136,0.15);border:1px solid rgba(0,255,136,0.4);color:#00ff88;padding:3px 6px;border-radius:2px;">🏔 Alpes</span>
        <span onclick="window.selectWebcamPreset(43.7102, 7.2620, 'Nice / Côte d\\'Azur')" style="cursor:pointer;background:rgba(0,255,136,0.15);border:1px solid rgba(0,255,136,0.4);color:#00ff88;padding:3px 6px;border-radius:2px;">🏖 Côte d'Azur</span>
        <span onclick="window.selectWebcamPreset(40.4168, -3.7038, 'Madrid')" style="cursor:pointer;background:rgba(0,255,136,0.15);border:1px solid rgba(0,255,136,0.4);color:#00ff88;padding:3px 6px;border-radius:2px;">🇪🇸 Madrid</span>
        <span onclick="window.selectWebcamPreset(40.7128, -74.0060, 'New York')" style="cursor:pointer;background:rgba(0,255,136,0.15);border:1px solid rgba(0,255,136,0.4);color:#00ff88;padding:3px 6px;border-radius:2px;">🗽 New York</span>
        <span onclick="window.selectWebcamPreset(35.6762, 139.6503, 'Tokyo')" style="cursor:pointer;background:rgba(0,255,136,0.15);border:1px solid rgba(0,255,136,0.4);color:#00ff88;padding:3px 6px;border-radius:2px;">⛩ Tokyo</span>
      </div>
    </div>
    <div style="display:flex;align-items:center;gap:10px;">
      <span style="font-size:10px;color:#00ff88;">📹 ${webcams.length} FLUX DÉTECTÉS</span>
      <span style="cursor:pointer;color:#ff5555;padding:2px 6px;border:1px solid rgba(255,85,85,0.4);border-radius:2px;font-size:10px;" onclick="window.toggleWindyWebcams()">✕ FERMER</span>
    </div>
  `;
  bar.appendChild(navRow);

  const sInput = navRow.querySelector("#webcam-search-input") as HTMLInputElement;
  const sBtn = navRow.querySelector("#webcam-search-btn") as HTMLButtonElement;
  if (sInput && sBtn) {
    const doSearch = () => {
      const val = sInput.value.trim();
      if (val) searchWebcamsCity(val);
    };
    sBtn.onclick = doSearch;
    sInput.onkeydown = (e) => {
      if (e.key === "Enter") doSearch();
    };
  }

  if (webcams.length === 0) {
    const emptyMsg = document.createElement("div");
    emptyMsg.style.cssText = "font-size:11px;color:rgba(0,255,136,0.8);padding:10px 16px;font-family:'Courier New',monospace;";
    emptyMsg.textContent = "Aucune webcam publique détectée dans cette zone. Utilisez la barre de recherche ou les presets pour voyager !";
    bar.appendChild(emptyMsg);
    return;
  }

  const container = document.createElement("div");
  container.style.cssText = `
    display: flex;
    gap: 12px;
    width: 100%;
    overflow-x: auto;
    padding-bottom: 6px;
  `;

  webcams.forEach((cam) => {
    const card = document.createElement("div");
    card.style.cssText = `
      flex: 0 0 185px;
      background: rgba(3, 14, 28, 0.95);
      border: 1px solid rgba(0, 255, 136, 0.45);
      border-radius: 4px;
      cursor: pointer;
      overflow: hidden;
      transition: all 0.25s ease;
      box-shadow: 0 0 10px rgba(0,0,0,0.7);
    `;
    card.onmouseenter = () => {
      card.style.borderColor = "#00ff88";
      card.style.boxShadow = "0 0 18px rgba(0, 255, 136, 0.65)";
      card.style.transform = "translateY(-3px)";
    };
    card.onmouseleave = () => {
      card.style.borderColor = "rgba(0, 255, 136, 0.45)";
      card.style.boxShadow = "0 0 10px rgba(0,0,0,0.7)";
      card.style.transform = "translateY(0)";
    };
    card.onclick = () => openWebcamModal(cam);

    card.innerHTML = `
      <div style="width:100%;height:105px;background:#000;overflow:hidden;position:relative;">
        <img src="${cam.thumbnail}" alt="${cam.title}" style="width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none'" />
        <span style="position:absolute;bottom:4px;right:4px;background:rgba(0,0,0,0.8);color:#00ff88;font-size:9px;padding:2px 6px;border-radius:2px;font-weight:bold;letter-spacing:1px;">🎬 LIVE</span>
      </div>
      <div style="padding:6px 8px;font-family:'Courier New',monospace;">
        <div style="font-size:11px;font-weight:bold;color:#00ff88;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${cam.title}</div>
        <div style="font-size:9px;color:rgba(255,255,255,0.75);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">📍 ${cam.city || cam.country || "Position GPS"}</div>
      </div>
    `;

    container.appendChild(card);
  });

  bar.appendChild(container);
}

export function openWebcamModal(cam: WindyWebcam) {
  const modal = document.getElementById("webcam-modal");
  const title = document.getElementById("webcam-modal-title");
  const loc = document.getElementById("webcam-modal-loc");
  const windyLink = document.getElementById("webcam-modal-windy-link") as HTMLAnchorElement;

  if (!modal) return;
  activeWebcam = cam;

  if (title) title.textContent = cam.title.toUpperCase();
  if (loc) loc.textContent = `${(cam.city || cam.country || "ZONE OBSERVÉE").toUpperCase()} • LAT ${cam.lat.toFixed(4)}°  LON ${cam.lon.toFixed(4)}°`;
  
  if (windyLink) {
    if (cam.detailUrl) {
      windyLink.href = cam.detailUrl;
      windyLink.style.display = "inline-block";
    } else {
      windyLink.style.display = "none";
    }
  }

  modal.style.display = "flex";
  setWebcamViewMode(cam.playerUrl ? "video" : "image");
  startRefreshTimer();
}

export function setWebcamViewMode(mode: "video" | "image") {
  currentViewMode = mode;
  const player = document.getElementById("webcam-modal-player") as HTMLIFrameElement;
  const img = document.getElementById("webcam-modal-img") as HTMLImageElement;
  const loader = document.getElementById("webcam-modal-loader");
  const btnVideo = document.getElementById("webcam-modal-mode-video");
  const btnImg = document.getElementById("webcam-modal-mode-img");

  if (!activeWebcam) return;

  if (btnVideo && btnImg) {
    if (mode === "video") {
      btnVideo.style.background = "rgba(0,255,136,0.3)";
      btnVideo.style.borderColor = "#00ff88";
      btnVideo.style.color = "#00ff88";
      btnImg.style.background = "none";
      btnImg.style.borderColor = "rgba(0,255,136,0.4)";
      btnImg.style.color = "rgba(0,255,136,0.7)";
    } else {
      btnImg.style.background = "rgba(0,255,136,0.3)";
      btnImg.style.borderColor = "#00ff88";
      btnImg.style.color = "#00ff88";
      btnVideo.style.background = "none";
      btnVideo.style.borderColor = "rgba(0,255,136,0.4)";
      btnVideo.style.color = "rgba(0,255,136,0.7)";
    }
  }

  if (mode === "video" && activeWebcam.playerUrl) {
    if (img) img.style.display = "none";
    if (loader) loader.style.display = "none";
    if (player) {
      player.src = activeWebcam.playerUrl;
      player.style.display = "block";
    }
  } else {
    if (player) {
      player.src = "about:blank";
      player.style.display = "none";
    }
    if (img) {
      img.style.display = "none";
      if (loader) {
        loader.style.display = "block";
        loader.textContent = "ACQUISITION DU CLICHÉ HD...";
      }
      img.onload = () => {
        if (loader) loader.style.display = "none";
        img.style.display = "block";
      };
      img.onerror = () => {
        if (loader) loader.innerHTML = "⚠ FLUX MOMENTANÉMENT INDISPONIBLE";
      };
      img.src = activeWebcam.currentImage;
    }
  }
}

export function closeWebcamModal() {
  const modal = document.getElementById("webcam-modal");
  const player = document.getElementById("webcam-modal-player") as HTMLIFrameElement;
  if (player) player.src = "about:blank";
  if (modal) modal.style.display = "none";
  activeWebcam = null;
  if (refreshInterval) {
    clearInterval(refreshInterval);
    refreshInterval = null;
  }
}

function startRefreshTimer() {
  timerSeconds = 600;
  if (refreshInterval) clearInterval(refreshInterval);

  refreshInterval = window.setInterval(() => {
    timerSeconds--;
    if (timerSeconds <= 0) {
      refreshActiveWebcam();
    } else {
      const min = Math.floor(timerSeconds / 60).toString().padStart(2, '0');
      const sec = (timerSeconds % 60).toString().padStart(2, '0');
      const timerEl = document.getElementById("webcam-modal-timer");
      if (timerEl) timerEl.textContent = `${min}:${sec}`;
    }
  }, 1000);
}

export function refreshActiveWebcam() {
  if (!activeWebcam) return;
  timerSeconds = 600;
  if (currentViewMode === "video") {
    const player = document.getElementById("webcam-modal-player") as HTMLIFrameElement;
    if (player && activeWebcam.playerUrl) {
      player.src = activeWebcam.playerUrl;
    }
  } else {
    const img = document.getElementById("webcam-modal-img") as HTMLImageElement;
    if (img) {
      const baseSrc = activeWebcam.currentImage.split("?")[0];
      img.src = `${baseSrc}?t=${Date.now()}`;
    }
  }
}

// Exposer sur window
(window as any).toggleWindyWebcams = toggleWindyWebcams;
(window as any).closeWebcamModal = closeWebcamModal;
(window as any).refreshActiveWebcam = refreshActiveWebcam;
(window as any).closeMissingKeyModal = closeMissingKeyModal;
(window as any).openWebcamModal = openWebcamModal;
(window as any).setWebcamViewMode = setWebcamViewMode;
(window as any).searchWebcamsCity = searchWebcamsCity;
(window as any).selectWebcamPreset = selectWebcamPreset;
(window as any).initJarvisGlobe = initJarvisGlobe;

// ── API for J.A.R.V.I.S ──────────────────────────────────────────────────────

(window as any).jarvisGlobe = function (data: any) {
  initJarvisGlobe();

  if (data.windy_api_key) {
    windyService.setApiKey(data.windy_api_key);
    updateWebcamButtonStatus();
  }

  const tLabel = document.getElementById("globe-target-label");
  const cLabel = document.getElementById("globe-coords");
  const action = data.globe_action || "";

  switch (action) {
    case "show_earth":
      show();
      const earthUrl = buildArcGisUrl(47.9742, 2.7708, 15000000, 0);
      loadGlobeUrl(earthUrl);
      if (tLabel) tLabel.textContent = "GLOBE TERRESTRE 3D";
      if (cLabel) cLabel.textContent = "VUE SPATIALE GLOBALE";
      if (isWebcamsVisible) loadWebcamsForCurrentZone();
      break;

    case "my_location":
      show();
      if (data.lat !== undefined && data.lon !== undefined) {
        currentLat = Number(data.lat);
        currentLon = Number(data.lon);
        currentAlt = 18000;
        const url = buildArcGisUrl(currentLat, currentLon, currentAlt, 0, 0);
        loadGlobeUrl(url);
        const cityName = (data.target || "VOTRE POSITION").toUpperCase();
        if (tLabel) tLabel.textContent = `📍 ${cityName}`;
        if (cLabel) cLabel.textContent = `LAT ${currentLat.toFixed(4)}°  LON ${currentLon.toFixed(4)}°`;
        if (isWebcamsVisible) loadWebcamsForCurrentZone(true);
      }
      break;

    case "fly_to":
      show();
      currentLat = Number(data.lat || 0);
      currentLon = Number(data.lon || 0);
      currentAlt = Number(data.altitude || 30000);
      const flyUrl = buildArcGisUrl(currentLat, currentLon, currentAlt, 0, 0);
      loadGlobeUrl(flyUrl);

      const tgt = (data.target || "ZONE CIBLE").toUpperCase();
      if (tLabel) tLabel.textContent = `⊕ ${tgt}`;
      if (cLabel) cLabel.textContent = `LAT ${currentLat.toFixed(4)}°  LON ${currentLon.toFixed(4)}°`;
      if (isWebcamsVisible) loadWebcamsForCurrentZone(true);
      break;

    case "route":
      show();
      if (data.from_lat !== undefined && data.to_lat !== undefined) {
        currentLat = (Number(data.from_lat) + Number(data.to_lat)) / 2;
        currentLon = (Number(data.from_lon) + Number(data.to_lon)) / 2;
        currentAlt = 350000;
        const routeUrl = buildArcGisUrl(currentLat, currentLon, currentAlt, 0, 0);
        loadGlobeUrl(routeUrl);
      }
      if (tLabel) tLabel.textContent = `ROUTE : ${(data.from_name || "?").toUpperCase()} → ${(data.to_name || "?").toUpperCase()}`;
      if (cLabel) cLabel.textContent = "ITINÉRAIRE GLOBAL";
      if (isWebcamsVisible) loadWebcamsForCurrentZone();
      break;


    case "hide":
      hide();
      break;
  }
};

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initJarvisGlobe);
  } else {
    initJarvisGlobe();
  }
}
