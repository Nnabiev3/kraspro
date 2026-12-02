import type { SourcedText } from "./types";

export const dundalkDistrict = "https://apps.mht.maryland.gov/nr/NRDetail.aspx?NRID=775";
export const dundalkPermits = "https://citizenaccess.baltimorecountymd.gov/CitizenAccess/Default.aspx";
const northPoint = "https://www.bcpl.info/locations/north-point";
const sollersPoint = "https://www.bcpl.info/locations/sollers-point";

export const dundalkRemodelingFacts: readonly SourcedText[] = [
  { text: "Dundalk is an unincorporated Baltimore County community southeast of Baltimore City.", sourceUrl: dundalkDistrict },
  { text: "The National Register district includes Old Dundalk and St. Helena and reaches into Baltimore City.", sourceUrl: dundalkDistrict },
  { text: "Most buildings in the district were constructed between about 1910 and 1940.", sourceUrl: dundalkDistrict },
  { text: "Colonial Revival and Tudor Revival are represented in the district.", sourceUrl: dundalkDistrict },
  { text: "The district contains First World War housing developed for the U.S. Shipping Board program.", sourceUrl: dundalkDistrict },
  { text: "The district retains a planned pattern of open spaces associated with Garden City planning.", sourceUrl: dundalkDistrict },
  { text: "The North Point branch on Merritt Boulevard uses Dundalk ZIP code 21222.", sourceUrl: northPoint },
  { text: "The library branch on Sollers Point Road also uses Dundalk ZIP code 21222.", sourceUrl: sollersPoint },
  { text: "Baltimore County has an online property lookup and separate tools for building and trade permit applications.", sourceUrl: dundalkPermits },
];
