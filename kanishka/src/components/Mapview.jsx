import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// --- ICON FIX START ---


import StopMarkers from './StopMarkers';
import BusMarkers from './BusMarkers';

const locationIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
    iconSize: [30, 30],
    iconAnchor: [15, 30],
});

const busIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/3448/3448339.png',
    iconSize: [35, 35],
    iconAnchor: [17, 17],
});

// --- ICON FIX END ---

function Mapview() {
    const locations = [
        { id: 1, lat: 51.505, lang: -0.09, title: "London Bridge" },
        { id: 2, lat: 51.515, lang: -0.10, title: "Central London" },
        { id: 3, lat: 51.525, lang: -0.08, title: "Shoreditch" },
    ];


    const buses = [
        { id: 101, pos: [51.520, -0.08], title: "Bus Route 24 - Moving" },
    ];

    // Pick ONE coordinate for the map to start at
    const mapCenter = [51.515, -0.10]; 
        
    return (
      
      <MapContainer center={mapCenter} zoom={13} style={{ height: "100vh" }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

           <StopMarkers stations={locations} icon={locationIcon} />
            <BusMarkers buses={buses} icon={busIcon} />
      </MapContainer>
    );
}

export default Mapview;