import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapPin } from "lucide-react";
import type { Content } from "@shared/schema";

// Fix for default markers in React-Leaflet
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
  className: "hue-rotate-[140deg] invert"
});

export function PublisherMap() {
  const [position, setPosition] = useState<[number, number] | null>(null);

  const { data: content = [] } = useQuery<Content[]>({
    queryKey: ["content"],
    queryFn: async () => {
      const response = await fetch("/api/content");
      if (!response.ok) throw new Error("Failed to fetch content");
      return response.json();
    },
  });

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setPosition([pos.coords.latitude, pos.coords.longitude]);
        },
        () => {
          setPosition([37.7749, -122.4194]);
        }
      );
    } else {
      setPosition([37.7749, -122.4194]);
    }
  }, []);

  if (!position) return <div className="w-full h-[400px] bg-secondary/20 animate-pulse rounded-none" />;

  return (
    <div className="w-full h-[500px] overflow-hidden border border-primary/30 shadow-[0_0_20px_rgba(255,95,31,0.1)] relative group">
      {/* Map Overlay UI */}
      <div className="absolute top-4 right-4 z-[400] bg-black/80 backdrop-blur px-4 py-2 text-xs font-mono border border-primary/50 text-primary uppercase tracking-widest clip-corner">
        <span className="animate-pulse mr-2">●</span>
        Net_Status: Live
      </div>
      
      <div className="absolute bottom-4 left-4 z-[400] bg-black/80 backdrop-blur px-4 py-2 text-xs font-mono border border-cyan-500/50 text-cyan-400 uppercase tracking-widest clip-corner">
        Signals: {content.length}
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 z-[300] pointer-events-none bg-[linear-gradient(rgba(255,95,31,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,95,31,0.1)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
      <div className="absolute inset-0 z-[300] pointer-events-none shadow-[inset_0_0_50px_rgba(0,0,0,0.8)]" />

      <MapContainer 
        center={position} 
        zoom={13} 
        style={{ height: "100%", width: "100%", background: '#050505' }}
        className="z-0 grayscale contrast-[1.2] brightness-75"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        
        {/* User Location */}
        <Marker position={position} icon={icon}>
          <Popup className="font-mono text-xs">
            <div className="p-2 bg-black text-primary border border-primary">
              <h3 className="font-bold uppercase tracking-wider mb-1">Your_Node</h3>
              <p className="text-white">Current Location</p>
            </div>
          </Popup>
        </Marker>

        {/* Coverage Area */}
        <Circle 
          center={position}
          radius={2000}
          pathOptions={{ 
            color: "#ff5f1f", 
            fillColor: "#ff5f1f", 
            fillOpacity: 0.1,
            weight: 1,
            dashArray: "4, 8"
          }} 
        />

        {/* Content Markers */}
        {content.map((item) => (
          <Marker 
            key={item.id} 
            position={[item.latitude, item.longitude]} 
            icon={icon}
          >
            <Popup className="font-mono text-xs">
              <div className="p-2 bg-black text-primary border border-primary min-w-[200px]">
                <h3 className="font-bold uppercase tracking-wider mb-1 text-white">{item.title}</h3>
                <p className="text-white text-xs mb-2">{item.body.substring(0, 100)}...</p>
                <div className="text-[10px] text-cyan-400">
                  Precision: {item.precision.toUpperCase()}
                </div>
                <div className="text-[10px] text-muted-foreground">
                  {new Date(item.createdAt).toLocaleString()}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}