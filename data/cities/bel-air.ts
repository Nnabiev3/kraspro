import type { SourcedText } from "./types";

const courthouse = "https://apps.mht.maryland.gov/NR/NRDetail.aspx?NRID=891";
const heigheHouse = "https://apps.mht.maryland.gov/nr/NRDetail.aspx?NRID=1074";
export const belAirPermits = "https://www.belairmd.org/172/Building-Permits";
export const harfordPermits = "https://www.harfordcountymd.gov/985/Permits";

export const belAirRemodelingFacts: readonly SourcedText[] = [
  { text: "Bel Air's Courthouse Historic District includes portions of Main Street, Office Street and Courtland Street.", sourceUrl: courthouse },
  { text: "Most buildings in the small courthouse district are two or three stories, in brick or frame construction.", sourceUrl: courthouse },
  { text: "The courthouse district inventory includes buildings constructed or renovated between the mid nineteenth century and the 1930s.", sourceUrl: courthouse },
  { text: "The Heighe House inventory on Southampton Road identifies a stone-and-frame Colonial Revival house.", sourceUrl: heigheHouse },
  { text: "The Town Building Permit Clerk administers the Town of Bel Air's building permit process.", sourceUrl: belAirPermits },
  { text: "Harford County's Permit Center is on South Main Street, in Bel Air.", sourceUrl: harfordPermits },
  { text: "Harford County publishes different application instructions for building, electrical, gas and mechanical work.", sourceUrl: harfordPermits },
  { text: "The region has precipitation in all seasons, as shown by National Weather Service station normals at BWI.", sourceUrl: "https://www.weather.gov/lwx/bwinme" },
];
