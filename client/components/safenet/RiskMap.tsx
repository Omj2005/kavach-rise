import L from "leaflet";
import "leaflet.heat";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";

// Tomorrow.io API key
const API_KEY = "aGBnBukYUzbj5dSMtM8gQUidRME8rpHF";

// Chandigarh University coordinates
const CU_LAT = 30.7365;
const CU_LNG = 76.782;

// --- Data Types ---
interface HazardData {
  lat: number;
  lng: number;
  crimeCases: number;
  fraudCases: number;
  temperature: number;
  precipitationChance: number;
}

// --- API Functions ---
async function getWeather(
  lat: number,
  lng: number,
  setStatus: (status: "loading" | "success" | "error") => void,
): Promise<{ temperature: number; precipitationChance: number }> {
  try {
    setStatus("loading");
    const response = await fetch(
      `https://api.tomorrow.io/v4/timelines?location=${lat},${lng}&fields=temperature,precipitationProbability&timesteps=1h&units=metric&apikey=${API_KEY}`,
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    const values = data.data?.timelines?.[0]?.intervals?.[0]?.values;
    if (!values) {
      throw new Error("Invalid API response format");
    }
    const temperature = values.temperature;
    const precipitationChance = values.precipitationProbability;
    console.log("Weather data received:", {
      temperature,
      precipitationChance,
      location: [lat, lng],
    });
    setStatus("success");
    return { temperature, precipitationChance };
  } catch (error) {
    console.error("Weather API error:", error);
    setStatus("error");
    return { temperature: 25, precipitationChance: 10 }; // Fallback values
  }
}

// --- Initial Data Generation ---
function generateHazardData(): HazardData[] {
  const data: HazardData[] = [];
  const numPoints = 30;
  const scatterRadius = 0.005; // ~500m radius

  for (let i = 0; i < numPoints; i++) {
    const angle = Math.random() * 2 * Math.PI;
    const radius = Math.random() * scatterRadius;
    const latOffset = Math.cos(angle) * radius;
    const lngOffset = Math.sin(angle) * radius;

    data.push({
      lat: CU_LAT + latOffset,
      lng: CU_LNG + lngOffset,
      crimeCases: Math.floor(Math.random() * 50), // 0-49 cases
      fraudCases: Math.floor(Math.random() * 30), // 0-29 cases
      temperature: 25, // Placeholder
      precipitationChance: 10, // Placeholder
    });
  }
  return data;
}

// --- Normalization Function ---
function normalize(value: number, max: number): number {
  return Math.min(1, Math.max(0, value / max));
}

// --- React Component ---
export function RiskMap() {
  const mapRef = useRef<L.Map | null>(null);
  const heatLayerRef = useRef<any>(null);
  const markersRef = useRef<L.CircleMarker[]>([]);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [hazardData, setHazardData] = useState<HazardData[]>(
    generateHazardData(),
  );
  const [apiStatus, setApiStatus] = useState<"loading" | "success" | "error">(
    "loading",
  );

  // --- Map Initialization and Data Updates ---
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current).setView([CU_LAT, CU_LNG], 15);
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    // Initial visualization with placeholder data
    updateVisualization(hazardData);

    // --- Real-time Data Fetching Logic ---
    const updateDataWithWeather = async () => {
      // In development, use mock data to avoid hitting the API
      if (import.meta.env.DEV) {
        const mockData = hazardData.map((d) => ({
          ...d,
          temperature: 20 + Math.random() * 10, // 20-30°C
          precipitationChance: Math.random() * 100, // 0-100%
        }));
        setHazardData(mockData);
        setApiStatus("success");
        return;
      }

      // In production, fetch real data sequentially
      const newData = [...hazardData];
      for (let i = 0; i < newData.length; i++) {
        try {
          const weather = await getWeather(
            newData[i].lat,
            newData[i].lng,
            setApiStatus,
          );
          newData[i] = {
            ...newData[i],
            crimeCases: Math.max(
              0,
              newData[i].crimeCases + Math.floor((Math.random() - 0.4) * 2),
            ),
            fraudCases: Math.max(
              0,
              newData[i].fraudCases + Math.floor((Math.random() - 0.4) * 2),
            ),
            temperature: weather.temperature,
            precipitationChance: weather.precipitationChance,
          };
          setHazardData([...newData]);
          await new Promise((r) => setTimeout(r, 500)); // Rate limit
        } catch (e) {
          console.error("API error during update:", e);
        }
      }
    };

    const interval = setInterval(updateDataWithWeather, 15 * 60 * 1000);
    updateDataWithWeather(); // Initial fetch

    return () => {
      clearInterval(interval);
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // --- Visualization Update Logic ---
  function updateVisualization(data: HazardData[]) {
    if (!mapRef.current) return;

    // Define max values for normalization
    const maxCrime = 50;
    const maxFraud = 50;
    const maxPrecipitation = 100;

    // --- Update Heatmap ---
    const points = data.map((d) => {
      const crimeNorm = normalize(d.crimeCases, maxCrime);
      const fraudNorm = normalize(d.fraudCases, maxFraud);
      const weatherNorm = normalize(d.precipitationChance, maxPrecipitation);
      const intensity = (crimeNorm + fraudNorm + weatherNorm) / 3;
      return [d.lat, d.lng, intensity];
    });

    if (heatLayerRef.current) {
      heatLayerRef.current.setLatLngs(points);
    } else {
      heatLayerRef.current = L.heatLayer(points, {
        radius: 25,
        blur: 15,
        maxZoom: 17,
        gradient: { 0.4: "#22c55e", 0.6: "#f97316", 0.8: "#ef4444" },
      }).addTo(mapRef.current);
    }

    // --- Update Markers ---
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];

    data.forEach((d) => {
      const crimeNorm = normalize(d.crimeCases, maxCrime);
      const fraudNorm = normalize(d.fraudCases, maxFraud);
      const weatherNorm = normalize(d.precipitationChance, maxPrecipitation);
      const risk = (crimeNorm + fraudNorm + weatherNorm) / 3;
      const color =
        risk > 0.6 ? "#ef4444" : risk > 0.4 ? "#f97316" : "#22c55e";

      const marker = L.circleMarker([d.lat, d.lng], {
        radius: 8,
        color,
        fillColor: color,
        fillOpacity: 0.8,
      })
        .addTo(mapRef.current!)
        .bindTooltip(
          `<b>Crime Cases:</b> ${d.crimeCases}<br>` +
            `<b>Fraud Cases:</b> ${d.fraudCases}<br>` +
            `<b>Temp:</b> ${d.temperature.toFixed(1)}°C<br>` +
            `<b>Precipitation:</b> ${d.precipitationChance.toFixed(0)}%`,
          {
            permanent: false,
            sticky: true,
            direction: "top",
            className: "custom-tooltip", // Optional: for custom styling
          },
        );
      markersRef.current.push(marker);
    });
  }

  // Effect to re-run visualization when data changes
  useEffect(() => {
    updateVisualization(hazardData);
  }, [hazardData]);

  return (
    <div className="relative">
      <div
        ref={mapContainerRef}
        className="h-[500px] w-full rounded-2xl border border-white/10 bg-card/70 shadow-lg"
      />
      <div
        className="absolute top-4 right-4 z-[400] rounded-full px-3 py-1 text-sm font-medium text-white shadow-lg"
        style={{
          backgroundColor:
            apiStatus === "success"
              ? "rgba(34, 197, 94, 0.9)"
              : apiStatus === "error"
              ? "rgba(239, 68, 68, 0.9)"
              : "rgba(249, 115, 22, 0.9)",
        }}
      >
        Weather API: {apiStatus}
      </div>
    </div>
  );
}
