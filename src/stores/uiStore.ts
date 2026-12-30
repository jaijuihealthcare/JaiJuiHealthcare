import { atom } from 'nanostores';

export type OverlayType =
  | null
  | 'search'
  | 'cart'
  | 'welcome'
  | 'offer'
  | 'account'
  | 'video'
  | 'mobileMenu';

export interface ActiveVideoData {
  id: string;
  videoUrl: string;
  posterUrl: string;
  title: string;
  productTitle?: string;
  productPrice?: string;
  productImage?: string;
}

export const $activeOverlay = atom<OverlayType>(null);
export const $activeVideo = atom<ActiveVideoData | null>(null);

export function openOverlay(type: OverlayType) {
  $activeOverlay.set(type);
}

export function closeOverlay() {
  $activeOverlay.set(null);
}

export function openVideoLightbox(video: ActiveVideoData) {
  $activeVideo.set(video);
  $activeOverlay.set('video');
}
