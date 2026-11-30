export interface LatLng {
  getLat(): number;
  getLng(): number;
}
export interface KakaoMap {
  setBounds(bounds: Bounds): void;
  panTo(point: LatLng): void;
  relayout(): void;
}
export interface Bounds {
  extend(point: LatLng): void;
}
interface Overlay {
  setMap(map: KakaoMap | null): void;
}
export interface KakaoSDK {
  maps: {
    load(callback: () => void): void;
    Map: new (
      element: HTMLElement,
      options: { center: LatLng; level: number },
    ) => KakaoMap;
    LatLng: new (latitude: number, longitude: number) => LatLng;
    LatLngBounds: new () => Bounds;
    CustomOverlay: new (options: {
      map: KakaoMap;
      position: LatLng;
      content: HTMLElement;
      yAnchor: number;
      zIndex: number;
    }) => Overlay;
    Polyline: new (options: {
      map: KakaoMap;
      path: LatLng[];
      strokeWeight: number;
      strokeColor: string;
      strokeOpacity: number;
      strokeStyle: string;
      endArrow?: boolean;
    }) => Overlay;
    event: {
      addListener(
        map: KakaoMap,
        name: string,
        callback: (event: { latLng: LatLng }) => void,
      ): void;
      removeListener(
        map: KakaoMap,
        name: string,
        callback: (event: { latLng: LatLng }) => void,
      ): void;
    };
    services: {
      Places: new () => {
        keywordSearch(
          query: string,
          callback: (data: unknown, status: string) => void,
        ): void;
      };
    };
  };
}
declare global {
  interface Window {
    kakao?: KakaoSDK;
  }
}
