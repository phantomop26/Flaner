// OpenStreetMap Overpass API integration
import { Gallery } from './data';

interface OSMNode {
  id: number;
  lat: number;
  lon: number;
  tags: {
    name?: string;
    'contact:website'?: string;
    'contact:phone'?: string;
    'opening_hours'?: string;
    'art_gallery'?: string;
  };
}

interface OSMResponse {
  elements: OSMNode[];
}

export async function fetchGalleriesFromOSM(): Promise<Gallery[]> {
  const bbox = '40.7,-74.02,40.76,-73.93'; // NYC bounding box (south,west,north,east)
  
  const query = `
    [bbox:${bbox}];
    (
      node["shop"="art"];
      node["amenity"="arts_centre"];
      node["tourism"="museum"]["art_gallery"="yes"];
      way["shop"="art"];
      way["amenity"="arts_centre"];
      relation["shop"="art"];
      relation["amenity"="arts_centre"];
    );
    out center;
  `;

  try {
    const response = await fetch('https://overpass-api.de/api/interpreter', {
      method: 'POST',
      body: query,
    });

    if (!response.ok) {
      throw new Error('OSM API error');
    }

    const data: OSMResponse = await response.json();
    
    return data.elements
      .filter(element => element.tags.name)
      .map((element, index) => ({
        id: 100 + index, // Offset from main gallery list
        name: element.tags.name!,
        location: 'Manhattan/NYC',
        neighborhood: getNeighborhoodFromCoords(element.lat, element.lon),
        address: element.tags.name + ', NYC',
        latitude: element.lat,
        longitude: element.lon,
        website: element.tags['contact:website'],
        phone: element.tags['contact:phone'],
        hours: element.tags.opening_hours,
        specialty: ['Gallery', 'Art'],
        established: 2020,
        rating: 4.0 + Math.random() * 0.9, // Random rating 4.0-4.9
        reviewCount: Math.floor(Math.random() * 300) + 50,
        description: `Art gallery located in NYC discovered via OpenStreetMap.`,
      }));
  } catch (error) {
    console.error('Error fetching from OSM:', error);
    return [];
  }
}

function getNeighborhoodFromCoords(lat: number, lon: number): string {
  // Rough NYC neighborhood mapping
  if (lat > 40.753 && lon < -73.983) return 'Upper East Side';
  if (lat > 40.753 && lon > -73.983) return 'Upper West Side';
  if (lat > 40.730 && lat < 40.753) return 'Midtown';
  if (lat > 40.710 && lat < 40.730 && lon < -73.980) return 'Chelsea';
  if (lat > 40.710 && lat < 40.730 && lon > -73.980) return 'Lower East Side';
  if (lat > 40.700 && lat < 40.710) return 'SoHo';
  if (lat < 40.700 && lon < -74.0) return 'Tribeca';
  if (lon > -73.950) return 'Williamsburg';
  return 'NYC';
}
