'use client';

import { useEffect, useRef } from 'react';
import * as maptilersdk from '@maptiler/sdk';
import '@maptiler/sdk/dist/maptiler-sdk.css';

interface MapTilerMapProps {
  center?: [number, number];
  zoom?: number;
  markers?: Array<{
    id: number;
    position: [number, number];
    mood: string;
    icon: string;
    color: string;
  }>;
  onMarkerClick?: (id: number) => void;
}

export default function MapTilerMap({
  center = [0, 0],
  zoom = 10,
  markers = [],
  onMarkerClick
}: MapTilerMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maptilersdk.Map | null>(null);
  const markerRefs = useRef<maptilersdk.Marker[]>([]);

  useEffect(() => {
    // Check if we're in a browser environment
    if (typeof window === 'undefined' || !mapContainer.current) {
      return;
    }

    // Check if maptilersdk is properly loaded
    if (!maptilersdk) {
      console.error('MapTiler SDK failed to load');
      return;
    }

    // Initialize MapTiler SDK
    const apiKey = process.env.NEXT_PUBLIC_MAPTILER_API_KEY;
    if (!apiKey || apiKey === 'YOUR_MAPTILER_API_KEY_HERE') {
      console.error('MapTiler API key is not set in environment variables. Please add your API key to .env file.');
      // Display an error message in the map container
      if (mapContainer.current) {
        mapContainer.current.innerHTML = `
          <div class="w-full h-full flex flex-col items-center justify-center bg-gray-100 rounded-xl">
            <div class="text-2xl mb-2">🗺️</div>
            <h3 class="text-lg font-bold text-gray-800 mb-2">Map Unavailable</h3>
            <p class="text-gray-600 text-center px-4">
              MapTiler API key is missing.<br/>
              Please add your API key to the .env file.
            </p>
          </div>
        `;
      }
      return;
    }

    // Ensure maptilersdk.config exists before setting apiKey
    if (maptilersdk.config) {
      maptilersdk.config.apiKey = apiKey;
    } else {
      console.error('MapTiler SDK config is not available');
      return;
    }

    // Clean up existing map if it exists
    if (map.current) {
      try {
        map.current.remove();
      } catch (error) {
        console.error('Error removing existing map:', error);
      }
      markerRefs.current.forEach((marker: maptilersdk.Marker) => {
        try {
          marker.remove();
        } catch (error) {
          console.error('Error removing marker:', error);
        }
      });
      markerRefs.current = [];
    }

    try {
      // Create new map
      map.current = new maptilersdk.Map({
        container: mapContainer.current,
        style: maptilersdk.MapStyle.STREETS,
        center: center,
        zoom: zoom,
      });

      // Add markers to the map
      markers.forEach((markerData) => {
        const el = document.createElement('div');
        el.className = `w-8 h-8 ${markerData.color} rounded-full border-2 border-white shadow-lg flex items-center justify-center text-sm cursor-pointer hover:scale-110 transition-transform`;
        el.innerHTML = markerData.icon;
        
        const marker = new maptilersdk.Marker({
          element: el,
        })
          .setLngLat(markerData.position)
          .addTo(map.current!);
        
        if (onMarkerClick) {
          marker.getElement().addEventListener('click', () => {
            onMarkerClick(markerData.id);
          });
        }
        
        markerRefs.current.push(marker);
      });
    } catch (error) {
      console.error('Error initializing MapTiler map:', error);
      // Ensure map is null if initialization fails
      map.current = null;
    }

    // Clean up function
    return () => {
      if (map.current) {
        try {
          map.current.remove();
        } catch (error) {
          console.error('Error removing map during cleanup:', error);
        }
        map.current = null;
      }
      markerRefs.current.forEach((marker: maptilersdk.Marker) => {
        try {
          marker.remove();
        } catch (error) {
          console.error('Error removing marker during cleanup:', error);
        }
      });
      markerRefs.current = [];
    };
  }, [center, zoom, markers, onMarkerClick]);

  return (
    <div 
      ref={mapContainer} 
      className="w-full h-64 rounded-xl overflow-hidden"
    />
  );
}