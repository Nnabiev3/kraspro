import type { SourcedText } from "./types";

export const westminsterDistrict = "https://apps.mht.maryland.gov/nr/NRDetail.aspx?NRID=1041";
const nomination = "https://apps.mht.maryland.gov/medusa/PDF/NR_PDFs/NR-1039.pdf";

export const westminsterRemodelingFacts: readonly SourcedText[] = [
  { text: "Westminster's National Register district is in Carroll County.", sourceUrl: westminsterDistrict },
  { text: "The district inventory documents buildings from 1764 into the early twentieth century.", sourceUrl: westminsterDistrict },
  { text: "The historic district includes a number of early vernacular houses influenced by Pennsylvania and Georgian traditions.", sourceUrl: westminsterDistrict },
  { text: "The two common early residential materials described in the nomination are brick and wood frame.", sourceUrl: nomination },
  { text: "Early vernacular houses in the district include examples with cross-gabled roofs.", sourceUrl: westminsterDistrict },
  { text: "The nomination distinguishes commercial and residential fabric along Westminster's main street corridor.", sourceUrl: nomination },
  { text: "Symmetric window arrangement and restrained detailing appear in the early house form described by Maryland Historical Trust.", sourceUrl: westminsterDistrict },
  { text: "National Weather Service normals document regional winter freezes and precipitation in every season.", sourceUrl: "https://www.weather.gov/lwx/bwinme" },
];
