import { MapContainer, TileLayer, Marker, Popup, CircleMarker, useMap } from 'react-leaflet'
import { useEffect } from 'react'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Fix leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const fireIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

function RecenterMap({ center }) {
  const map = useMap()
  useEffect(() => {
    map.setView(center, map.getZoom())
  }, [center, map])
  return null
}

export default function MapWidget({ events }) {
  const defaultCenter = [15.8, 78.8] // Nallamala Forest
  const center = events.length > 0 ? [events[0].latitude, events[0].longitude] : defaultCenter

  return (
    <MapContainer center={center} zoom={10} className="w-full h-full z-0">
      <RecenterMap center={center} />
      <TileLayer
        attribution='&copy; <a href="https://carto.com/">CartoDB</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      {events.map((event, idx) => (
        <div key={idx}>
          {event.fireDetected ? (
            <Marker position={[event.latitude, event.longitude]} icon={fireIcon}>
              <Popup className="custom-popup">
                <div className="font-sans">
                  <strong className="text-rose-600 flex items-center gap-1">🔥 FIRE DETECTED</strong>
                  <br/>
                  Risk Index: {(event.riskIndex * 100).toFixed(1)}%
                  <br/>
                  Time: {new Date(event.timestamp).toLocaleTimeString()}
                </div>
              </Popup>
            </Marker>
          ) : (
            <CircleMarker 
              center={[event.latitude, event.longitude]} 
              pathOptions={{ 
                color: event.riskIndex > 0.8 ? '#f43f5e' : event.riskIndex > 0.5 ? '#f59e0b' : '#10b981',
                fillColor: event.riskIndex > 0.8 ? '#f43f5e' : event.riskIndex > 0.5 ? '#f59e0b' : '#10b981',
                fillOpacity: 0.5
              }}
              radius={8}
            >
              <Popup>
                Risk: {(event.riskIndex * 100).toFixed(1)}%
              </Popup>
            </CircleMarker>
          )}
        </div>
      ))}
    </MapContainer>
  )
}
