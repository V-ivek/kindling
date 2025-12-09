import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix for default markers in React-Leaflet
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export function PublisherMap() {
  const [position, setPosition] = useState<[number, number] | null>(null);

  useEffect(() => {
    // Default to San Francisco for demo
    setPosition([37.7749, -122.4194]);
  }, []);

  if (!position) return <div className="w-full h-[400px] bg-secondary/20 animate-pulse rounded-lg" />;

  return (
    <div className="w-full h-[500px] rounded-lg overflow-hidden border border-white/10 shadow-2xl relative">
      <div className="absolute top-4 right-4 z-[400] bg-background/90 backdrop-blur px-3 py-1 rounded text-xs font-mono border border-white/10">
        Network Status: Active
      </div>
      
      <MapContainer 
        center={position} 
        zoom={13} 
        style={{ height: "100%", width: "100%" }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        
        {/* User Location */}
        <Marker position={position} icon={icon}>
          <Popup>
            <div className="p-2">
              <h3 className="font-bold text-primary">Your Node</h3>
              <p className="text-sm">Providing storage & compute</p>
            </div>
          </Popup>
        </Marker>

        {/* Coverage Area */}
        <Circle 
          center={position}
          radius={2000}
          pathOptions={{ 
            color: "hsl(32, 95%, 55%)", 
            fillColor: "hsl(32, 95%, 55%)", 
            fillOpacity: 0.1,
            weight: 1,
            dashArray: "5, 10"
          }} 
        />

        {/* Other Nodes (Mock) */}
        <Marker position={[37.785, -122.40]} icon={icon}>
          <Popup>Node ID: K-8291</Popup>
        </Marker>
        <Marker position={[37.765, -122.43]} icon={icon}>
          <Popup>Node ID: K-1123</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}