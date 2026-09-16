/**
 * J.A.R.V.I.S — Interface Mobile
 *
 * Se connecte au backend Python via WebSocket dynamiquement (même IP que le serveur HTTP).
 * Utilise Web Speech API pour STT (voix → texte) et SpeechSynthesis pour TTS (texte → voix).
 *
 * États: "idle" | "listening" | "thinking" | "speaking"
 */

// ── Config ─────────────────────────────────────────────────────────────────
const WS_URL = `ws://${window.location.hostname}:8765`;
const RECONNECT_DELAY_MS = 2500;
const SPEECH_LANG = "fr-FR";

// ── DOM Refs ────────────────────────────────────────────────────────────────
const badgeEl      = document.getElementById("connection-badge");
const badgeLabelEl = document.getElementById("connection-label");
const statusEl     = document.getElementById("status-text");
const userTextEl   = document.getElementById("user-text");
const jarvisTextEl = document.getElementById("jarvis-text");
const micBtn       = document.getElementById("mic-btn");
const micIcon      = micBtn.querySelector(".mic-icon");
const stopIcon     = micBtn.querySelector(".stop-icon");
const micLabelEl   = document.getElementById("mic-label");
const stopJarvisBtn= document.getElementById("stop-jarvis-btn");

// ── ORB 3D ──────────────────────────────────────────────────────────────────
let orb = null;
if (typeof createOrb === "function") {
  const canvas = document.getElementById("orb-canvas");
  if (canvas) {
    orb = createOrb(canvas);
  }
}

// ── HTTPS Warning ───────────────────────────────────────────────────────────
const ua = navigator.userAgent;
const isChrome = /Chrome/.test(ua) && /Google Inc/.test(navigator.vendor) && !/SamsungBrowser/.test(ua) && !/Edg/.test(ua) && !/OPR/.test(ua) && !/wv/.test(ua);
if (isChrome && window.location.protocol !== "https:" && window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1") {
  const warning = document.getElementById("https-warning");
  if (warning) {
    warning.style.display = "block";
    const closeBtn = document.getElementById("close-warning-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        warning.style.display = "none";
      });
    }
  }
}

// ── État de l'application ───────────────────────────────────────────────────
let currentState = "idle";
let ws           = null;
let isListening  = false;
let reconnectTimer = null;
let clearTextTimer = null;

function startClearTextTimer() {
  if (clearTextTimer) clearTimeout(clearTextTimer);
  clearTextTimer = setTimeout(() => {
    if (userTextEl) userTextEl.textContent = "";
    if (jarvisTextEl) jarvisTextEl.textContent = "";
  }, 4000);
}

function stopClearTextTimer() {
  if (clearTextTimer) clearTimeout(clearTextTimer);
}

// ── Gestion des états ───────────────────────────────────────────────────────
const STATE_LABELS = {
  idle:      "en attente",
  listening: "je vous écoute...",
  thinking:  "en réflexion...",
  speaking:  "jarvis répond...",
};

function applyState(state) {
  // Retirer l'ancien état du body
  document.body.classList.remove(
    "state-idle", "state-listening", "state-thinking", "state-speaking"
  );
  document.body.classList.add(`state-${state}`);
  currentState = state;
  statusEl.textContent = STATE_LABELS[state] || state;

  // Le bouton Stop global est maintenant toujours visible
  stopJarvisBtn.style.display = "flex";

  // Icône microphone
  if (state === "listening") {
    micIcon.style.display = "none";
    stopIcon.style.display = "block";
    micLabelEl.textContent = "APPUYER POUR ARRÊTER";
  } else {
    micIcon.style.display = "block";
    stopIcon.style.display = "none";
    micLabelEl.textContent = "APPUYER POUR PARLER";
  }

  // Mettre à jour l'état de l'orbe 3D
  if (orb) {
    orb.setState(state);
  }
  
  if (state === "idle") {
    startClearTextTimer();
  } else {
    stopClearTextTimer();
  }
}

applyState("idle");

let currentAudio = null;
let fakeVolumeInterval = null;

// Écouteur pour le bouton stop JARVIS
stopJarvisBtn.addEventListener("click", () => {
  window.speechSynthesis.cancel(); // Stoppe l'audio mobile (fallback)
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({ type: "stop_audio" })); // Stoppe l'audio PC
  }
  
  // Effacer le texte à l'écran
  jarvisTextEl.textContent = "";
  userTextEl.textContent = "";
  
  // Masquer les paroles
  const lyricsContainer = document.getElementById("lyrics-container");
  if (lyricsContainer) lyricsContainer.style.display = "none";
  
  applyState("idle");
});

// ── Badge de connexion ──────────────────────────────────────────────────────
function setConnected(ok) {
  badgeEl.classList.toggle("connected", ok);
  badgeEl.classList.toggle("disconnected", !ok);
  badgeLabelEl.textContent = ok ? "connecté" : "reconnexion...";
}
setConnected(false);

// ── WebSocket ───────────────────────────────────────────────────────────────
function connectWS() {
  if (reconnectTimer) { clearTimeout(reconnectTimer); reconnectTimer = null; }

  ws = new WebSocket(WS_URL);

  ws.addEventListener("open", () => {
    console.log("[WS] Connecté à", WS_URL);
    setConnected(true);
    // Demander les paramètres pour synchroniser le style de l'orbe
    ws.send(JSON.stringify({ type: "get_settings" }));
  });

  ws.addEventListener("message", (event) => {
    try {
      const data = JSON.parse(event.data);

      // État de l'orbe (envoyé par le backend lors de ses propres actions)
      if (data.action === "set_state" && data.state) {
        // Ignorer les états de microphone local du PC ("listening", "active") car le mobile gère son propre micro
        if (data.state === "listening" || data.state === "active") return;
        // Si le mobile est en train d'écouter, on ne le force pas en idle non plus
        if (data.state === "idle" && isListening) return;

        // On ignore l'état "speaking" du PC uniquement si on utilise le TTS local (SpeechSynthesis).
        // Mais maintenant on joue l'audio distant, donc on peut accepter l'état speaking, bien qu'on l'applique localement au lancement de l'audio.
        if (data.state !== "speaking") {
          applyState(data.state);
        }
      }

      // Affichage dynamique des modèles IA
      if (data.type === "available_models") {
        const models = data.models || [];
        const prefered = data.prefered || "auto";
        const aiModelList = document.getElementById("ai-model-list");
        if (aiModelList) {
          aiModelList.innerHTML = "";
          
          // Bouton "Automatique" (défaut)
          const btnAuto = document.createElement("button");
          btnAuto.className = "ai-model-btn" + (prefered === "auto" ? " active" : "");
          btnAuto.textContent = "Automatique (Jarvis choisit)";
          btnAuto.onclick = () => {
             ws.send(JSON.stringify({ type: "set_primary_model", model: "auto" }));
             document.getElementById("ai-model-modal").style.display = "none";
          };
          aiModelList.appendChild(btnAuto);

          models.forEach(mod => {
            const btn = document.createElement("button");
            btn.className = "ai-model-btn" + (prefered === mod ? " active" : "");
            btn.innerHTML = `<span>${mod}</span> <span>✓</span>`;
            // Le checkmark s'affiche uniquement si actif
            if (prefered !== mod) {
               btn.innerHTML = `<span>${mod}</span>`;
            }
            
            btn.onclick = () => {
              ws.send(JSON.stringify({ type: "set_primary_model", model: mod }));
              document.getElementById("ai-model-modal").style.display = "none";
            };
            aiModelList.appendChild(btn);
          });
        }
      }

      // Réponse textuelle de JARVIS destinée au mobile avec audio distant (même voix que web)
      if (data.action === "jarvis_audio" && data.audio_b64) {
        afficherReponseJarvis(data.text);
        jouerAudioBase64(data.audio_b64);
      }
      // Arrêt audio distant / vocal
      else if (data.action === "stop_audio" || data.type === "stop_audio") {
        window.speechSynthesis.cancel();
        if (currentAudio) {
          currentAudio.pause();
          currentAudio = null;
        }
        applyState("idle");
      }
      // Fallback ancienne méthode (sans audio)
      else if (data.action === "jarvis_response" && data.text) {
        afficherReponseJarvis(data.text);
        parleSynthese(data.text);
      }
      // État du mode écoute permanente
      else if (data.type === "always_listen_state") {
        setAlwaysListenMobile(data.active);
      }
      // Demande de capture caméra par JARVIS
      else if (data.type === "request_camera_capture") {
        captureAndSendCameraFrame(data.id);
      } else if (data.type === "settings_data" && data.data) {
        if (data.data.orb_style && typeof orb !== "undefined" && orb.setTheme) {
          orb.setTheme(data.data.orb_style);
        }
      } else if (data.type === "media_playing") {
        const lyricsContainer = document.getElementById("lyrics-container");
        const lyricsTitle = document.getElementById("lyrics-title");
        const lyricsText = document.getElementById("lyrics-text");
        
        if (lyricsContainer && lyricsTitle && lyricsText) {
            lyricsTitle.textContent = data.title || "Titre inconnu";
            lyricsText.textContent = data.lyrics || "Recherche en cours...";
            lyricsContainer.style.display = "block";
            
            // Masquer les paroles après 2 minutes
            if (window.lyricsTimer) clearTimeout(window.lyricsTimer);
            window.lyricsTimer = setTimeout(() => {
                lyricsContainer.style.display = "none";
            }, 120000);
        }
      }
    } catch (e) {
      console.error("[WS] Erreur parsing message :", e);
    }
  });

  ws.addEventListener("close", () => {
    console.log("[WS] Déconnecté. Reconnexion dans", RECONNECT_DELAY_MS, "ms...");
    setConnected(false);
    applyState("idle");
    scheduleReconnect();
  });

  ws.addEventListener("error", () => {
    setConnected(false);
  });
}

function scheduleReconnect() {
  if (reconnectTimer) return;
  reconnectTimer = setTimeout(() => {
    reconnectTimer = null;
    connectWS();
  }, RECONNECT_DELAY_MS);
}

function sendCommand(text) {
  if (!ws || ws.readyState !== WebSocket.OPEN) {
    console.warn("[WS] WebSocket non connecté, commande ignorée.");
    return false;
  }
  ws.send(JSON.stringify({ type: "mobile_command", text, target_pc: isTargetPC }));
  return true;
}

// ── Affichage dialogue ──────────────────────────────────────────────────────
function afficherTexteUtilisateur(text) {
  userTextEl.textContent = `"${text}"`;
  jarvisTextEl.textContent = "";
  if (currentState === "idle") startClearTextTimer();
}

function afficherReponseJarvis(text) {
  // Nettoyer les éventuels blocs JSON de la réponse pour l'affichage
  const textePropre = text
    .replace(/\{[^}]*\}/gs, "")        // supprimer blocs JSON
    .replace(/\s{2,}/g, " ")           // normaliser espaces
    .trim();
  jarvisTextEl.textContent = textePropre || text;
  if (currentState === "idle") startClearTextTimer();
}

function jouerAudioBase64(base64) {
  if (currentAudio) {
    currentAudio.pause();
  }
  window.speechSynthesis.cancel();
  
  applyState("speaking");
  
  currentAudio = new Audio("data:audio/mp3;base64," + base64);
  currentAudio.play().catch(e => console.error("[AUDIO] Erreur lecture :", e));
  
  // Fake volume for ORB
  if (fakeVolumeInterval) clearInterval(fakeVolumeInterval);
  fakeVolumeInterval = setInterval(() => {
    if (orb) {
      const t = Date.now() / 50;
      const vol = 0.4 + 0.3 * Math.sin(t) + 0.2 * Math.sin(t * 0.5);
      orb.setVolume(Math.max(0.1, Math.min(1.0, vol + (Math.random() * 0.2 - 0.1))));
    }
  }, 50);

  currentAudio.addEventListener("ended", () => {
    applyState("idle");
    if (fakeVolumeInterval) {
      clearInterval(fakeVolumeInterval);
      fakeVolumeInterval = null;
    }
    if (orb) orb.setVolume(0);
    currentAudio = null;
  });
  
  currentAudio.addEventListener("pause", () => {
    if (currentState === "speaking") {
      applyState("idle");
    }
    if (fakeVolumeInterval) {
      clearInterval(fakeVolumeInterval);
      fakeVolumeInterval = null;
    }
    if (orb) orb.setVolume(0);
  });
}

// ── TTS Web (Speech Synthesis) ──────────────────────────────────────────────
let synthVoice = null;

function chargerVoix() {
  const voices = window.speechSynthesis.getVoices();
  // Chercher une voix française de bonne qualité
  synthVoice =
    voices.find(v => v.lang === "fr-FR" && v.name.includes("Google")) ||
    voices.find(v => v.lang === "fr-FR") ||
    voices.find(v => v.lang.startsWith("fr")) ||
    null;
  console.log("[TTS] Voix sélectionnée :", synthVoice?.name || "par défaut");
}

window.speechSynthesis.addEventListener("voiceschanged", chargerVoix);
chargerVoix();

function parleSynthese(texte) {
  // Annuler toute synthèse en cours
  window.speechSynthesis.cancel();

  // Nettoyer le texte (enlever JSON pour ne lire que la partie conversationnelle)
  const textePropre = texte
    .replace(/\{[^}]*\}/gs, "")
    .replace(/\s{2,}/g, " ")
    .trim();

  if (!textePropre) return;

  applyState("speaking");

  const utterance = new SpeechSynthesisUtterance(textePropre);
  utterance.lang = SPEECH_LANG;
  utterance.rate = 0.95;
  utterance.pitch = 0.9;
  utterance.volume = 1.0;

  if (synthVoice) {
    utterance.voice = synthVoice;
  }

  utterance.addEventListener("end", () => {
    applyState("idle");
  });

  utterance.addEventListener("error", (e) => {
    console.warn("[TTS] Erreur synthèse :", e.error);
    applyState("idle");
  });

  window.speechSynthesis.speak(utterance);
}

// ── STT Web Speech API ──────────────────────────────────────────────────────
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition = null;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang           = SPEECH_LANG;
  recognition.continuous     = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  recognition.addEventListener("start", () => {
    isListening = true;
    applyState("listening");
    userTextEl.textContent  = "";
    jarvisTextEl.textContent = "";
    console.log("[STT] Écoute démarrée.");
  });

  recognition.addEventListener("result", (event) => {
    let interim   = "";
    let final_txt = "";

    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        final_txt += transcript;
      } else {
        interim += transcript;
      }
    }

    // Affichage en temps réel des résultats intermédiaires
    userTextEl.textContent = `"${final_txt || interim}"`;

    if (final_txt) {
      console.log("[STT] Résultat final :", final_txt);
    }
  });

  recognition.addEventListener("end", () => {
    isListening = false;
    const texteCapture = userTextEl.textContent.replace(/^"|"$/g, "").trim();
    console.log("[STT] Fin écoute. Texte :", texteCapture);

    if (texteCapture) {
      applyState("thinking");
      const envoyé = sendCommand(texteCapture);
      if (!envoyé) {
        applyState("idle");
        userTextEl.textContent = "⚠ Non connecté à JARVIS";
      }
    } else {
      applyState("idle");
    }
  });

  recognition.addEventListener("error", (event) => {
    console.warn("[STT] Erreur :", event.error);
    isListening = false;
    applyState("idle");

    if (event.error === "not-allowed") {
      userTextEl.textContent =
        "⚠ Micro non autorisé. Activez le dans chrome://flags";
    } else if (event.error === "no-speech") {
      userTextEl.textContent = "";
    } else {
      userTextEl.textContent = `⚠ Erreur micro : ${event.error}`;
    }
  });

} else {
  // SpeechRecognition non supporté
  micBtn.disabled = true;
  statusEl.textContent = "micro non supporté sur ce navigateur";
  console.error("[STT] SpeechRecognition non disponible.");
}

// ── Bouton microphone ───────────────────────────────────────────────────────
micBtn.addEventListener("click", () => {
  if (!recognition) return;

  // Bloquer si JARVIS pense ou parle
  if (currentState === "thinking" || currentState === "speaking") return;

  if (isListening) {
    // Arrêter l'écoute
    recognition.stop();
  } else {
    // Annuler TTS en cours si nécessaire
    window.speechSynthesis.cancel();
    try {
      recognition.start();
    } catch (e) {
      console.warn("[STT] Impossible de démarrer :", e);
    }
  }
});

// ── Démarrage ───────────────────────────────────────────────────────────────
connectWS();
console.log("[JARVIS MOBILE] Interface initialisée. WebSocket :", WS_URL);

// ── Target PC Audio ─────────────────────────────────────────────────────────
const btnTargetPc = document.getElementById("btn-target-pc");
let isTargetPC = false;

if (btnTargetPc) {
  btnTargetPc.addEventListener("click", () => {
    isTargetPC = !isTargetPC;
    if (isTargetPC) {
      btnTargetPc.classList.add("active");
    } else {
      btnTargetPc.classList.remove("active");
    }
  });
}

// ── Saisie Texte (Clavier) ──────────────────────────────────────────────────
const btnKeyboard = document.getElementById("btn-keyboard");
const textInputContainer = document.getElementById("text-input-container");
const textInputForm = document.getElementById("text-input-form");
const textInputField = document.getElementById("text-input-field");

if (btnKeyboard && textInputContainer && textInputForm && textInputField) {
  btnKeyboard.addEventListener("click", () => {
    // Toggle l'affichage de la zone de texte
    const isVisible = textInputContainer.style.display === "block";
    if (isVisible) {
      textInputContainer.style.display = "none";
      btnKeyboard.classList.remove("active");
      textInputField.blur();
    } else {
      textInputContainer.style.display = "block";
      btnKeyboard.classList.add("active");
      textInputField.focus();
    }
  });

  textInputForm.addEventListener("submit", (e) => {
    e.preventDefault(); // Empêche le rechargement de la page
    const text = textInputField.value.trim();
    if (text) {
      sendCommand(text);
      textInputField.value = "";
      
      // On cache le clavier après l'envoi pour laisser la place à l'écran
      textInputContainer.style.display = "none";
      btnKeyboard.classList.remove("active");
      textInputField.blur();
    }
  });
}

// ── Choix du Modèle IA ──────────────────────────────────────────────────────
const btnAiModel = document.getElementById("btn-ai-model");
const aiModelModal = document.getElementById("ai-model-modal");
const aiModelList = document.getElementById("ai-model-list");
const aiModelCloseBtn = document.getElementById("ai-model-close-btn");

if (btnAiModel && aiModelModal && aiModelList && aiModelCloseBtn) {
  btnAiModel.addEventListener("click", () => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      // Demande la liste des modèles actifs
      ws.send(JSON.stringify({ type: "get_available_models" }));
    }
    aiModelModal.style.display = "flex";
  });

  aiModelCloseBtn.addEventListener("click", () => {
    aiModelModal.style.display = "none";
  });
}

// ── Camera (PIP) ────────────────────────────────────────────────────────────
const cameraBtn = document.getElementById("camera-btn");
const pipContainer = document.getElementById("pip-container");
const pipVideo = document.getElementById("pip-video");
let cameraStream = null;
let isCameraActive = false;

if (cameraBtn) {
  cameraBtn.addEventListener("click", async () => {
    if (isCameraActive) {
      stopCamera();
    } else {
      await startCamera();
    }
  });
}

async function startCamera() {
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error("L'API Caméra n'est pas supportée sur ce navigateur en HTTP. (Nécessite HTTPS ou localhost)");
    }
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" }
    });
    cameraStream = stream;
    pipVideo.srcObject = stream;
    pipContainer.classList.add("show");
    cameraBtn.classList.add("active");
    isCameraActive = true;

    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: "webcam_state", active: true }));
    }
  } catch (err) {
    console.error("Camera access error:", err);
    alert("Erreur Caméra : " + err.message + "\n\nAstuce : Sur Chrome Mobile, allez dans chrome://flags/#unsafely-treat-insecure-origin-as-secure et ajoutez http://192.168.1.23:8000");
  }
}

function stopCamera() {
  if (cameraStream) {
    cameraStream.getTracks().forEach(t => t.stop());
    cameraStream = null;
  }
  pipVideo.srcObject = null;
  pipContainer.classList.remove("show");
  cameraBtn.classList.remove("active");
  isCameraActive = false;

  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({ type: "webcam_state", active: false }));
  }
}

function captureAndSendCameraFrame(reqId) {
  if (!isCameraActive || !pipVideo) {
    if (ws) ws.send(JSON.stringify({ type: "camera_capture_response", id: reqId, success: false, error: "Camera inactive on mobile" }));
    return;
  }
  try {
    const canvas = document.createElement("canvas");
    canvas.width = pipVideo.videoWidth || 640;
    canvas.height = pipVideo.videoHeight || 480;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(pipVideo, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
    const base64Data = dataUrl.split(",")[1];
    ws.send(JSON.stringify({
      type: "camera_capture_response",
      id: reqId,
      success: true,
      image: base64Data
    }));
  } catch (err) {
    console.error("Capture error:", err);
    ws.send(JSON.stringify({ type: "camera_capture_response", id: reqId, success: false, error: err.toString() }));
  }
}

// ── Choix du Style de l'Orbe ────────────────────────────────────────────────
const btnOrbStyle = document.getElementById("btn-orb-style");
const orbStyleModal = document.getElementById("orb-style-modal");
const orbStyleList = document.getElementById("orb-style-list");
const closeOrbStyleModalBtn = document.getElementById("close-orb-style-modal");

const ORB_STYLES = [
  { value: "default", label: "Par défaut (Bleu JARVIS)" },
  { value: "pastel_blue", label: "Modèle 1 (Bleu Pastel)" },
  { value: "sand", label: "Modèle 2 (Sable / Beige)" },
  { value: "grey", label: "Modèle 3 (Gris / Anthracite)" },
  { value: "iron_man", label: "Modèle 4 (Rouge HUD / Iron Man)" },
  { value: "nvidia", label: "Modèle 5 (Vert NVIDIA)" },
  { value: "anneaux", label: "Modèle 6 (Anneaux animés)" }
];

if (btnOrbStyle && orbStyleModal && orbStyleList && closeOrbStyleModalBtn) {
  btnOrbStyle.addEventListener("click", () => {
    orbStyleList.innerHTML = "";
    ORB_STYLES.forEach(styleObj => {
      const btn = document.createElement("button");
      btn.textContent = styleObj.label;
      btn.style.padding = "12px";
      btn.style.borderRadius = "10px";
      btn.style.border = "1px solid rgba(255,255,255,0.2)";
      btn.style.background = "rgba(0,0,0,0.5)";
      btn.style.color = "white";
      btn.style.cursor = "pointer";
      btn.addEventListener("click", () => {
        if (ws && ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: "update_settings", settings: { orb_style: styleObj.value } }));
        }
        if (typeof orb !== "undefined" && orb.setTheme) {
          orb.setTheme(styleObj.value);
        }
        orbStyleModal.style.display = "none";
      });
      orbStyleList.appendChild(btn);
    });
    orbStyleModal.style.display = "flex";
  });

  closeOrbStyleModalBtn.addEventListener("click", () => {
    orbStyleModal.style.display = "none";
  });
}

// ── PWA Installation ────────────────────────────────────────────────────────
let deferredPrompt = null;
const installBtn = document.getElementById('install-pwa-btn');

// Vérifier si on est déjà en mode "Application" (Plein écran)
const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone || document.referrer.includes('android-app://');

if (installBtn) {
  if (isStandalone) {
    installBtn.style.display = 'none'; // Masquer si déjà installé
  } else {
    installBtn.style.display = 'block'; // Afficher sinon
  }
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
});

if (installBtn) {
  installBtn.addEventListener('click', async () => {
    if (deferredPrompt) {
      // Installation native possible
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      console.log(`User response: ${outcome}`);
      deferredPrompt = null;
    } else {
      // Fallback manuel pour Samsung Internet, iOS, ou HTTP non-sécurisé
      alert("Sur Samsung Internet (ou si la connexion est en HTTP local) :\n\n1. Appuyez sur le menu (les 3 petites lignes en bas à droite).\n2. Choisissez 'Ajouter la page à'.\n3. Sélectionnez 'Écran d'accueil'.");
    }
  });
}

window.addEventListener('appinstalled', () => {
  if (installBtn) {
    installBtn.style.display = 'none';
  }
  deferredPrompt = null;
  console.log('PWA was installed');
});

// ── Recharger la page ───────────────────────────────────────────────────────
const reloadBtn = document.getElementById("reload-btn");
if (reloadBtn) {
  reloadBtn.addEventListener("click", () => {
    window.location.reload();
  });
}

// ── Mode Écoute Permanente ──────────────────────────────────────────────────
const alwaysListenBtn = document.getElementById("always-listen-btn");
let alwaysListenActive = false;

function setAlwaysListenMobile(active) {
  alwaysListenActive = active;
  if (!alwaysListenBtn) return;

  if (active) {
    alwaysListenBtn.setAttribute("aria-pressed", "true");
    alwaysListenBtn.title = "Écoute permanente ACTIVE — Appuyer pour désactiver";
    // Style actif : vert pulsant (inline pour bypasser le cache CSS)
    alwaysListenBtn.style.background = "rgba(0, 200, 100, 0.2)";
    alwaysListenBtn.style.borderColor = "rgba(0, 255, 136, 0.8)";
    alwaysListenBtn.style.color = "#00ff88";
    alwaysListenBtn.style.boxShadow = "0 0 20px rgba(0, 255, 136, 0.5)";
    alwaysListenBtn.style.animation = "pulse-listen 2s ease-in-out infinite";
    // Feedback sonore / label
    if (statusEl) statusEl.textContent = "🎙 écoute permanente active...";
  } else {
    alwaysListenBtn.setAttribute("aria-pressed", "false");
    alwaysListenBtn.title = "Activer l'écoute permanente";
    // Retour au style normal (inline)
    alwaysListenBtn.style.background = "rgba(5, 5, 8, 0.6)";
    alwaysListenBtn.style.borderColor = "rgba(100, 200, 255, 0.5)";
    alwaysListenBtn.style.color = "rgba(100, 200, 255, 0.85)";
    alwaysListenBtn.style.boxShadow = "0 4px 16px rgba(0,0,0,0.4)";
    alwaysListenBtn.style.animation = "";
    if (statusEl) statusEl.textContent = "en attente";
  }
}

if (alwaysListenBtn) {
  alwaysListenBtn.addEventListener("click", () => {
    console.log("[ALWAYS LISTEN] Bouton cliqué, WS état:", ws ? ws.readyState : "null");
    if (!ws || ws.readyState !== WebSocket.OPEN) {
      if (userTextEl) userTextEl.textContent = "⚠ Non connecté à JARVIS";
      return;
    }
    ws.send(JSON.stringify({ type: "toggle_always_listen" }));
    console.log("[ALWAYS LISTEN] Message envoyé au backend");
  });
}

