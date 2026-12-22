import dynamic from 'next/dynamic';

/*
   lazy-load the react-leaflet components to avoid SSR issues
   and 500 errors when rendering the map
*/

export const MapContainer = dynamic(
  () => import('react-leaflet').then((mod) => mod.MapContainer),
  { ssr: true }
);

export const Marker = dynamic(
  () => import('react-leaflet').then((mod) => mod.Marker),
  { ssr: true }
);

export const Popup = dynamic(() => import('react-leaflet').then((mod) => mod.Popup), {
  ssr: true,
});

export const TileLayer = dynamic(
  () => import('react-leaflet').then((mod) => mod.TileLayer),
  { ssr: true }
);