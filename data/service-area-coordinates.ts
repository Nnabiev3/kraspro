export type Coordinates = [latitude: number, longitude: number];

// Current cities and CDPs use Census TIGERweb internal points. Unincorporated
// communities use USGS GNIS populated-place locations. Lutherville-Timonium
// uses the Census 2000 reference point for the combined CDP.
export const serviceAreaCoordinates: Partial<Record<string, Coordinates>> = {
  Baltimore: [39.3000606, -76.6105181],
  "Bel Air": [39.5349419, -76.3463230],
  Bethesda: [38.9872924, -77.1186117],
  Catonsville: [39.2641639, -76.7424420],
  "College Park": [38.9966919, -76.9364073],
  Columbia: [39.2011460, -76.8590498],
  Dundalk: [39.2672669, -76.4976005],
  "Ellicott City": [39.2758089, -76.8344269],
  Essex: [39.3003410, -76.4427209],
  Finksburg: [39.49278, -76.88944],
  Frederick: [39.4385283, -77.4116870],
  "Glen Burnie": [39.1562712, -76.6069956],
  Hanover: [39.19288, -76.724137],
  Laurel: [39.0950255, -76.8610960],
  "Lutherville-Timonium": [39.436456, -76.618461],
  "Mt. Airy": [39.3746930, -77.1538072],
  "Owings Mills": [39.4104939, -76.7893710],
  Parkton: [39.6409378, -76.6591376],
  Phoenix: [39.51639, -76.61611],
  Pikesville: [39.3916599, -76.6996387],
  Reisterstown: [39.4529232, -76.8158741],
  Rockville: [39.0836661, -77.1555855],
  Severn: [39.1355786, -76.6956002],
  "Silver Spring": [39.0024409, -77.0207908],
  Sparks: [39.5309390, -76.6458043],
  Towson: [39.3942100, -76.6177512],
  Westminster: [39.5791541, -77.0066906],
};
