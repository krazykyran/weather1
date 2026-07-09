import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  viewChild,
} from '@angular/core';
import * as L from 'leaflet';

// Leaflet's default marker icon paths break under bundlers; use public assets instead.
const defaultMarkerIcon = L.icon({
  iconRetinaUrl: '/media/marker-icon-2x.png',
  iconUrl: '/media/marker-icon.png',
  shadowUrl: '/media/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41],
});

// Sample city temperatures for Stage 1 demo markers; live data deferred to Stage 2.
const SAMPLE_LOCATIONS = [
  { name: 'Sydney', lat: -33.87, lng: 151.21, temp: '22°C' },
  { name: 'Melbourne', lat: -37.81, lng: 144.96, temp: '18°C' },
  { name: 'Brisbane', lat: -27.47, lng: 153.03, temp: '26°C' },
  { name: 'Perth', lat: -31.95, lng: 115.86, temp: '24°C' },
  { name: 'Darwin', lat: -12.46, lng: 130.84, temp: '31°C' },
  { name: 'Adelaide', lat: -34.93, lng: 138.6, temp: '20°C' },
  { name: 'Port Lincoln', lat: -34.73, lng: 135.86, temp: '19°C' },
  { name: 'Alice Springs', lat: -23.7, lng: 133.87, temp: '28°C' },
];

const AUSTRALIA_CENTER: L.LatLngExpression = [-25.27, 133.77];
const AUSTRALIA_BOUNDS = L.latLngBounds(
  L.latLng(-45, 110),
  L.latLng(-8, 158),
);

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements AfterViewInit, OnDestroy {
  private readonly mapContainer = viewChild.required<ElementRef<HTMLElement>>('map');
  private map?: L.Map;

  ngAfterViewInit(): void {
    const container = this.mapContainer().nativeElement;

    this.map = L.map(container, {
      center: AUSTRALIA_CENTER,
      zoom: 5,
      minZoom: 3,
      maxBounds: AUSTRALIA_BOUNDS,
      maxBoundsViscosity: 0.8,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 18,
    }).addTo(this.map);

    for (const location of SAMPLE_LOCATIONS) {
      L.marker([location.lat, location.lng], { icon: defaultMarkerIcon })
        .addTo(this.map)
        .bindPopup(`<strong>${location.name}</strong><br>${location.temp}`);
    }

    requestAnimationFrame(() => this.map?.invalidateSize());
  }

  ngOnDestroy(): void {
    this.map?.remove();
    this.map = undefined;
  }
}
