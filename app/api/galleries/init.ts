// Initialize OSM data on app startup
import { fetchGalleriesFromOSM } from './osm';

export async function initializeOSMData() {
  try {
    console.log('[Flaner] Initializing OpenStreetMap gallery data...');
    const galleries = await fetchGalleriesFromOSM();
    console.log(`[Flaner] ✅ Loaded ${galleries.length} galleries from OpenStreetMap`);
    return galleries;
  } catch (error) {
    console.error('[Flaner] ⚠️ Failed to initialize OSM data:', error);
    return [];
  }
}
