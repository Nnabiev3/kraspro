import type { SourcedText } from "./types";

export const mountAiryDistrict = "https://apps.mht.maryland.gov/nr/nrdetail.aspx?nrid=834";
const nomination = "https://apps.mht.maryland.gov/medusa/PDF/Carroll/CARR-964.pdf";

export const mountAiryRemodelingFacts: readonly SourcedText[] = [
  { text: "The Town of Mount Airy straddles the Carroll and Frederick county boundary.", sourceUrl: mountAiryDistrict },
  { text: "The National Register district lies inside the town's corporate limits.", sourceUrl: mountAiryDistrict },
  { text: "The old town district clusters along Main Street and intersecting streets.", sourceUrl: nomination },
  { text: "Much of the district's residential and commercial fabric dates from the late nineteenth and early twentieth centuries.", sourceUrl: mountAiryDistrict },
  { text: "The historic inventory identifies frame and brick construction, with separate residential and commercial building descriptions.", sourceUrl: nomination },
  { text: "The former railroad station is a brick building on Main Street.", sourceUrl: mountAiryDistrict },
  { text: "The nomination describes a hillside setting around the railroad and Main Street.", sourceUrl: nomination },
  { text: "The Maryland Historical Trust records 1838–1930 as the district's construction period.", sourceUrl: mountAiryDistrict },
];
