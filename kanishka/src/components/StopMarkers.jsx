import React from 'react';
import {Marker, Popup} from 'react-leaflet';

function StopMarkers({stations, icon})
{
    return(
        <>
        {stations.map((stop) => (
        <Marker key={stop.id} position={[stop.lat, stop.lang]} icon={icon}>
          <Popup>
            <strong>Station:</strong> {stop.title}
          </Popup>
        </Marker>
      ))}
        </>
    );
}

export default StopMarkers