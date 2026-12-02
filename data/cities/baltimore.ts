import type { SourcedText } from "./types";

const canton = "https://apps.mht.maryland.gov/nr/NRDetail.aspx?NRID=595";
const barreCircle = "https://apps.mht.maryland.gov/NR/NRDetail.aspx?NRID=716";
export const baltimorePermits = "https://dhcd.baltimorecity.gov/sites/default/files/Permit%20Handbook.pdf";
export const baltimorePreservation = "https://codes.baltimorecity.gov/us/md/cities/baltimore/code/6/8-4";
export const baltimoreWeather = "https://www.weather.gov/lwx/bwinme";

export const baltimoreRemodelingFacts: readonly SourcedText[] = [
  { text: "Canton's historic district includes extensive attached rowhouse blocks in southeast Baltimore.", sourceUrl: canton },
  { text: "Canton's early twentieth-century streetscapes include flat-roofed brick rowhouses.", sourceUrl: canton },
  { text: "Canton has narrow alley streets and short courts with limited access.", sourceUrl: canton },
  { text: "Eastern Avenue and Boston Street border the historic district on opposite sides.", sourceUrl: canton },
  { text: "Many of Barre Circle's brick rowhouses date to the years between about 1850 and the Civil War.", sourceUrl: barreCircle },
  { text: "Barre Circle includes narrow two-bay houses and small back buildings.", sourceUrl: barreCircle },
  { text: "Baltimore City's permit handbook describes separate building and trade permit questions.", sourceUrl: baltimorePermits },
  { text: "Exterior alterations on properties subject to Baltimore City's preservation ordinance may require CHAP review.", sourceUrl: baltimorePreservation },
  { text: "BWI station normals document cold winter nights and precipitation in every season for the region.", sourceUrl: baltimoreWeather },
];
