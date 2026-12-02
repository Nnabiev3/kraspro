import type { SourcedText } from "./types";

export const collegeParkHousing = "https://www.achp.gov/preserve-america/community/college-park-maryland";
const oldTown = "https://apps.mht.maryland.gov/nr/NRDetail.aspx?NRID=1617";
const calvertHills = "https://apps.mht.maryland.gov/nr/NRDetail.aspx?NRID=1392";

export const collegeParkRemodelingFacts: readonly SourcedText[] = [
  { text: "College Park is in Prince George's County.", sourceUrl: collegeParkHousing },
  { text: "US Route 1 runs through the city.", sourceUrl: collegeParkHousing },
  { text: "Some houses in Old Town and Berwyn date back more than a century.", sourceUrl: collegeParkHousing },
  { text: "The town's main period of early residential expansion ran from the 1920s to the end of World War II.", sourceUrl: collegeParkHousing },
  { text: "The Old Town district developed primarily from 1889 to 1950.", sourceUrl: oldTown },
  { text: "Calvert Hills includes Craftsman and several revival styles, including Colonial Revival and Tudor Revival.", sourceUrl: collegeParkHousing },
  { text: "Calvert Hills lies between Old Town College Park and Riverdale Park.", sourceUrl: calvertHills },
  { text: "Later Calvert Hills subdivisions added more curved streets from 1928 through the 1940s.", sourceUrl: calvertHills },
];
