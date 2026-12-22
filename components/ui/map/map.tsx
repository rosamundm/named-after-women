'use client';

import { FC, useEffect, useState } from 'react';

import parse from 'html-react-parser';
import 'leaflet/dist/leaflet.css';

import { MapContainer, Marker, Popup, TileLayer } from './map-components';
import MapLoading from '@/components/ui/map/map-loading';
import { camelizeStreetProps, checkAllEponymValuesTrue } from '@/hooks/helpers';
import { MapProps } from '@/types';

const Map: FC<MapProps> = ({ streets, filters }: MapProps) => {
  const [isClient, setIsClient] = useState(false);
  const mapDimensions = { height: '100%', width: '100%' };
  const url = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
  const attribution =
    '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>';

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient || !streets) {
    return <MapLoading />;
  }

  const { tag: tagFilter, district: districtFilter } = filters; 
  const camelizedStreets = camelizeStreetProps(streets);

  const filteredData = camelizedStreets.filter((street) => {
    const tagMatch = !tagFilter || tagFilter === 'all' || (street.tags && street.tags.includes(tagFilter));
    const districtMatch = !districtFilter || districtFilter === 'all' || street.district === districtFilter;
    return tagMatch && districtMatch;
  });

  return (
    <div className="space-y-6 p-6">
      <div className="w-full h-[600px] rounded-lg overflow-hidden border border-border">
        <MapContainer
          className="z-0"
          center={[52.5170124, 13.389094]}
          zoom={11}
          style={mapDimensions}
        >
          <TileLayer className="map-tiles" attribution={attribution} url={url} />
          {filteredData.map((street, i) => (
            <Marker key={i} position={street.geocode}>
              <Popup>
                <div className="p-2 min-w-[200px]">
                  <div className="flex items-start gap-2 mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm">{street.name}</h3>
                    </div>
                  </div>

                  {/* birth/death details not filled out yet */}
                  {!street.eponymDateOfBirth &&
                    !street.eponymPlaceOfBirth &&
                    !street.eponymDateOfDeath &&
                    !street.eponymPlaceOfDeath && (
                      <p className="text-xs text-bold">
                        Named after {street.eponymName}
                      </p>
                  )}

                  {/* person is still living (only in 2 cases, I think!) */}
                  {street.eponymDateOfBirth &&
                    street.eponymPlaceOfBirth &&
                    !street.eponymDateOfDeath &&
                    !street.eponymPlaceOfDeath && (
                      <p className="text-xs text-bold">
                        Named after {street.eponymName}, born{' '}
                        {street.eponymDateOfBirth} in{' '}
                        {street.eponymPlaceOfBirth}
                      </p>
                    )}
                  {/* happy path */}
                  {checkAllEponymValuesTrue(street) && (
                    <p className="text-xs text-bold">
                      Named after {street.eponymName},{' '}
                      {street.eponymDateOfBirth} ({street.eponymPlaceOfBirth}) -{' '}
                      {street.eponymDateOfDeath} ({street.eponymPlaceOfDeath})
                    </p>
                  )}
                  {/* description is available */}
                  {street.eponymDescription && (
                    <p className="text-xs mb-2">
                      {parse(String(street.eponymDescription))}
                    </p>
                  )}
                  {/* image is available */}
                  {street.imagePath && <img src={street.imagePath}></img>}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default Map;
