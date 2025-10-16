import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet.heat";
import "leaflet/dist/leaflet.css";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface FullAnalyticsMapProps {
  onClose: () => void;
  onDataUpdate: (counters: { alerts: number; regions: number; escalations: number }) => void;
}

interface HazardData {
    lat: number;
    lng: number;
    crimeCases: number;
    fraudCases: number;
    temperature: number;
    precipitationChance: number;
    marker?: L.CircleMarker;
}

// Existing Chandigarh University data
let initialHazardData: HazardData[] = [
  { lat: 30.7611, lng: 76.7735, crimeCases: 22, fraudCases: 10, temperature: 31, precipitationChance: 25 },
  { lat: 30.7628, lng: 76.7691, crimeCases: 15, fraudCases: 8, temperature: 32, precipitationChance: 20 },
  { lat: 30.7599, lng: 76.7783, crimeCases: 30, fraudCases: 12, temperature: 33, precipitationChance: 10 },
  { lat: 30.7572, lng: 76.7749, crimeCases: 18, fraudCases: 6, temperature: 30, precipitationChance: 30 },
  { lat: 30.7644, lng: 76.7812, crimeCases: 25, fraudCases: 14, temperature: 34, precipitationChance: 15 },
  { lat: 30.7658, lng: 76.7768, crimeCases: 10, fraudCases: 5, temperature: 29, precipitationChance: 35 },
  { lat: 30.7606, lng: 76.7703, crimeCases: 28, fraudCases: 16, temperature: 31, precipitationChance: 40 },
  { lat: 30.7639, lng: 76.7745, crimeCases: 12, fraudCases: 4, temperature: 28, precipitationChance: 50 },
  { lat: 30.7587, lng: 76.7810, crimeCases: 35, fraudCases: 20, temperature: 33, precipitationChance: 10 },
  { lat: 30.7664, lng: 76.7795, crimeCases: 8, fraudCases: 3, temperature: 27, precipitationChance: 60 }
];

// New sample points around 30.7690, 76.5753
const newAreaData: HazardData[] = [
  { lat: 30.7690, lng: 76.5753, crimeCases: 12, fraudCases: 5, temperature: 28, precipitationChance: 40 },
  { lat: 30.7702, lng: 76.5765, crimeCases: 18, fraudCases: 8, temperature: 29, precipitationChance: 35 },
  { lat: 30.7685, lng: 76.5740, crimeCases: 10, fraudCases: 3, temperature: 27, precipitationChance: 50 },
  { lat: 30.7698, lng: 76.5770, crimeCases: 20, fraudCases: 10, temperature: 30, precipitationChance: 30 }
];

// Merge new data with existing hazardData
initialHazardData = initialHazardData.concat(newAreaData);

const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${secs}`;
};

export function FullAnalyticsMap({ onClose, onDataUpdate }: FullAnalyticsMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const heatLayerRef = useRef<any>(null);
  const hazardDataRef = useRef<HazardData[]>(JSON.parse(JSON.stringify(initialHazardData)));
  // DEMO: Start with a 10-second countdown. Change to 360 for production.
  const [countdown, setCountdown] = useState(10);

  // Effect for map initialization
  useEffect(() => {
    if (mapContainerRef.current && !mapRef.current) {
      const map = L.map(mapContainerRef.current).setView([30.7659, 76.6722], 12);
      mapRef.current = map;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      hazardDataRef.current.forEach(d => {
        d.marker = L.circleMarker([d.lat, d.lng], {
          radius: 7,
          color: "blue",
          fillColor: "blue",
          fillOpacity: 0.8
        })
        .addTo(map)
        .bindTooltip(`
          📍 <b>Location</b>: ${d.lat.toFixed(4)}, ${d.lng.toFixed(4)}<br>
          🚔 Crime Cases: ${d.crimeCases}<br>
          💳 Fraud Cases: ${d.fraudCases}<br>
          🌡️ Temperature: ${d.temperature.toFixed(1)}°C<br>
          ☔ Precipitation: ${d.precipitationChance.toFixed(1)}%
        `, { permanent: false, direction: 'top', offset: [0,-5], opacity:0.9 });
      });

      const points = hazardDataRef.current.map(d => [
        d.lat,
        d.lng,
        (d.crimeCases/50 + d.fraudCases/30 + d.precipitationChance/100)/3
      ]);

      heatLayerRef.current = L.heatLayer(points, { radius: 25, blur: 15, maxZoom: 17 }).addTo(map);
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Effect for timer and data updates
  useEffect(() => {
    const updateDashboardCounters = () => {
      const totalAlerts = hazardDataRef.current.reduce((sum, d) => sum + d.crimeCases + d.fraudCases, 0);
      const totalRegions = hazardDataRef.current.length;
      const escalations = hazardDataRef.current.filter(d => d.crimeCases > 20 || d.fraudCases > 10).length;
      onDataUpdate({ alerts: totalAlerts, regions: totalRegions, escalations: escalations });
    };

    const updateHazardData = () => {
      hazardDataRef.current.forEach(d => {
        d.crimeCases = Math.max(0, d.crimeCases + Math.floor((Math.random() - 0.5) * 5));
        d.fraudCases = Math.max(0, d.fraudCases + Math.floor((Math.random() - 0.5) * 3));
        d.temperature = Math.max(-10, Math.min(50, d.temperature + (Math.random() - 0.5) * 2));
        d.precipitationChance = Math.max(0, Math.min(100, d.precipitationChance + (Math.random() - 0.5) * 10));
      });
    }

    const refreshMap = () => {
      console.log("Refreshing map with updated data:", hazardDataRef.current);
      if (heatLayerRef.current) {
        const points = hazardDataRef.current.map(d => [
          d.lat,
          d.lng,
          (d.crimeCases/50 + d.fraudCases/30 + d.precipitationChance/100)/3
        ]);
        heatLayerRef.current.setLatLngs(points);
      }

      hazardDataRef.current.forEach(d => {
        if (d.marker) {
          d.marker.setTooltipContent(`
            📍 <b>Location</b>: ${d.lat.toFixed(4)}, ${d.lng.toFixed(4)}<br>
            🚔 Crime Cases: ${d.crimeCases}<br>
            💳 Fraud Cases: ${d.fraudCases}<br>
            🌡️ Temperature: ${d.temperature.toFixed(1)}°C<br>
            ☔ Precipitation: ${d.precipitationChance.toFixed(1)}%
          `);
        }
      });
    }

    const timer = setInterval(() => {
      setCountdown(prevCountdown => {
        if (prevCountdown <= 1) {
          updateHazardData();
          refreshMap();
          updateDashboardCounters();
          // DEMO: Reset to 10 seconds. Change to 360 for production.
          return 10;
        }
        return prevCountdown - 1;
      });
    }, 1000);

    updateDashboardCounters(); // Initial call

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-background">
      <div ref={mapContainerRef} className="h-full w-full" />
      <div className="absolute top-4 left-4 z-[1000] rounded-lg bg-card/80 px-4 py-2 font-semibold text-card-foreground shadow-lg backdrop-blur-sm">
        Next update in: {formatTime(countdown)}
      </div>
      <Button
        className="absolute top-4 right-4 z-[1000] rounded-full"
        size="icon"
        onClick={onClose}
      >
        <X className="h-6 w-6" />
      </Button>
    </div>
  );
}
