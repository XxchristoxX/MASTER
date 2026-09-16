/**
 * WINDY WEBCAMS v3 SERVICE FOR JARVIS 3D GLOBE
 * API Doc: https://api.windy.com/webcams/docs
 */

export interface WindyWebcam {
  id: string;
  title: string;
  lat: number;
  lon: number;
  thumbnail: string;
  currentImage: string;
  lastUpdate: string;
  status: string;
  city?: string;
  country?: string;
  playerUrl?: string;
  detailUrl?: string;
}

interface CacheEntry {
  timestamp: number;
  webcams: WindyWebcam[];
}

export class WindyWebcamService {
  private apiKey: string = "";
  private cache: Map<string, CacheEntry> = new Map();
  private readonly CACHE_TTL_MS = 15 * 60 * 1000;
  private debounceTimer: number | null = null;

  constructor(apiKey?: string) {
    if (apiKey) this.apiKey = apiKey.trim();
  }

  public setApiKey(key: string) {
    this.apiKey = (key || "").trim();
  }

  public getApiKey(): string {
    return this.apiKey;
  }


  public getBoundingBox(lat: number, lon: number, altitude: number = 20000): { north: number, south: number, east: number, west: number, limit: number } {
    let span = 15;
    let limit = 30;

    if (altitude < 50000) {
      span = 4;
      limit = 45;
    } else if (altitude < 200000) {
      span = 10;
      limit = 35;
    } else if (altitude < 800000) {
      span = 25;
      limit = 30;
    }

    const north = Math.min(85, lat + span);
    const south = Math.max(-85, lat - span);
    const east = Math.min(180, lon + span);
    const west = Math.max(-180, lon - span);

    return { north, south, east, west, limit };
  }

  public async fetchWebcamsDebounced(
    bbox: { north: number, south: number, east: number, west: number, limit: number },
    onSuccess: (webcams: WindyWebcam[]) => void,
    onError?: (err: any) => void
  ) {
    if (this.debounceTimer) clearTimeout(this.debounceTimer);

    this.debounceTimer = window.setTimeout(async () => {
      try {
        const webcams = await this.fetchWebcams(bbox);
        onSuccess(webcams);
      } catch (err) {
        if (onError) onError(err);
      }
    }, 400);
  }

  public async fetchWebcams(bbox: { north: number, south: number, east: number, west: number, limit: number }): Promise<WindyWebcam[]> {
    if (!this.apiKey) {
      return [];
    }

    const cacheKey = `${bbox.north.toFixed(1)}_${bbox.south.toFixed(1)}_${bbox.east.toFixed(1)}_${bbox.west.toFixed(1)}_${bbox.limit}`;
    const cached = this.cache.get(cacheKey);
    if (cached && (Date.now() - cached.timestamp < this.CACHE_TTL_MS)) {
      return cached.webcams;
    }

    const url = `https://api.windy.com/webcams/api/v3/webcams?bbox=${bbox.north},${bbox.east},${bbox.south},${bbox.west}&limit=${bbox.limit}&include=images,location,player,urls`;

    try {
      const response = await fetch(url, {
        headers: {
          "x-windy-api-key": this.apiKey,
          "Accept": "application/json"
        }
      });

      if (response.status === 429) {
        console.warn("[WINDY] Quota API dépassé.");
        return [];
      }
      if (!response.ok) {
        console.warn(`[WINDY] Erreur API: ${response.status}`);
        return [];
      }

      const data = await response.json();
      const items = data.webcams || [];

      const parsed: WindyWebcam[] = items.map((item: any) => ({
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

      this.cache.set(cacheKey, { timestamp: Date.now(), webcams: parsed });
      return parsed;

    } catch (error) {
      console.error("[WINDY] Erreur fetch webcams:", error);
      return [];
    }
  }
}

export const windyService = new WindyWebcamService();
