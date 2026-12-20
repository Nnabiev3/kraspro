type ProjectAnswer = { question: string; answer: string; source: string; url: string };

export const geoProjectAnswers: Partial<Record<string, ProjectAnswer>> = {
  "/deck-building-columbia-md": {
    question: "Who should I ask before finalizing a deck design in Columbia?",
    answer: "If village covenants apply to your address, start with your village association. Before ordering materials, ask what it needs to review: the deck footprint, railing, stairs or other changes outside the house.",
    source: "Find your village association",
    url: "https://columbiaassociation.org/explore-columbia/columbia-villages/",
  },
  "/exterior-painting-carpentry-baltimore-md": {
    question: "Can I change my home's exterior paint color in Baltimore?",
    answer: "First check whether the property is designated by Baltimore City's preservation program. For properties covered by the city's preservation rules, changing the exterior color is treated as an alteration. Confirm what approval applies before buying paint.",
    source: "Baltimore City preservation code",
    url: "https://codes.baltimorecity.gov/us/md/cities/baltimore/code/6/8-2",
  },
  "/window-door-renewal-frederick-md": {
    question: "Who reviews replacement windows in Frederick's historic overlay?",
    answer: "If the address is in a City of Frederick Historic Preservation Overlay, check with the Historic Preservation Commission before choosing replacement windows. Most exterior work requires approval; the city lists exceptions for minor rehabilitation.",
    source: "City of Frederick historic preservation guidance",
    url: "https://www.cityoffrederickmd.gov/225/Historic-Preservation",
  },
};
