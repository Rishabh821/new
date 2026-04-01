import React from 'react';
import {Marker, Popup} from 'react-leaflet';

function BusMarkers({bus, icon})
{
    return(
        <>
        {bus.map((bus) => (
        <Marker key={bus.id} position={bus.pos} icon={icon}>
          <Popup>
            <div style={{ color: 'blue' }}>
              <strong>Bus ID:</strong> {bus.id} <br />
              {bus.title}
            </div>
          </Popup>
        </Marker>
      ))}
        </>
    );
}

export default BusMarkers