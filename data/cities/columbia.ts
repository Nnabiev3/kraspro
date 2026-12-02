import type { SourcedText } from "./types";

export const columbiaPlan = "https://columbiaassociation.org/open-space/development/planned-community-of-columbia/";
export const columbiaVillages = "https://columbiaassociation.org/explore-columbia/columbia-villages/";
const planningHistory = "https://www.columbiaassociation.org/wp-content/uploads/2022/02/FINAL_2022CABoardInfoSession-2.pdf";

export const columbiaRemodelingFacts: readonly SourcedText[] = [
  { text: "Columbia was developed as a planned community in Howard County.", sourceUrl: columbiaPlan },
  { text: "Wilde Lake, dedicated in 1967, was Columbia's first village.", sourceUrl: columbiaPlan },
  { text: "Columbia's villages have their own village associations.", sourceUrl: columbiaVillages },
  { text: "Village organizations help administer the covenants on properties they serve.", sourceUrl: columbiaVillages },
  { text: "The Columbia Association owns village community facilities, while village associations operate them.", sourceUrl: columbiaVillages },
  { text: "Howard County adopted New Town zoning before Columbia's development.", sourceUrl: planningHistory },
  { text: "Early development included the Town Center area and the first residential neighborhood in Wilde Lake.", sourceUrl: planningHistory },
  { text: "Columbia's plan integrated residential development with village centers and common open space.", sourceUrl: columbiaPlan },
];
