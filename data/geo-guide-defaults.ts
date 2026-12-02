const washingSteps = [
  { title: "Send photos", description: "Include a wide view, a close-up and the route from the street. Name each surface you want washed and tell us about repairs or coatings you already know of." },
  { title: "Review the scope", description: "We check the surface and access, identify areas to protect, and describe the cleaning method and the work included in your written quote." },
  { title: "Wash and walk through", description: "On the agreed day we prepare the work area, wash suitable surfaces and review the result with you. We point out areas that may need separate repair or stain treatment." },
];

const basementGuide = {
  service: "Basement Remodeling",
  processTitle: "How Your Basement Remodel Works",
  steps: [
    { title: "Walk through the basement", description: "We discuss how you use the space and note stairs, headroom, mechanical equipment and signs of moisture. Tell us what happened during heavy rain as well as what you see on a dry day." },
    { title: "Review the layout and written scope", description: "We map the rooms, storage and access to utilities. The scope spells out finish choices, site preparation, optional work and which permit or inspection questions need to be resolved for your address." },
    { title: "Build, finish and walk through", description: "We sequence preparation and trade work before closing walls, then complete the agreed finishes. At the walkthrough, we show you where to reach shutoffs and equipment and review the work included in the quote." },
  ],
  exampleDisclosure: "Illustrative project scenarios based on common remodeling decisions.",
};

const kitchenGuide = {
  service: "Kitchen Remodeling",
  processTitle: "How Your Kitchen Remodel Works",
  steps: [
    { title: "Measure the room", description: "Walk us through a normal meal, from unloading groceries to cleaning up. We measure the existing room, check the delivery route and identify which fixtures, appliances and finishes you would like to keep." },
    { title: "Review options and scope", description: "Compare layout and cabinet choices for how you use the kitchen. The written scope identifies material allowances, utility changes, protection for adjoining rooms and any approvals to confirm before ordering." },
    { title: "Prepare and install", description: "Coordinate cabinet and appliance deliveries before removal begins. Prepare the room, complete the agreed trade work and set the cabinets before measuring for the countertop." },
    { title: "Walk through the kitchen", description: "Open doors and drawers with us, review the lighting and appliances, and go over any remaining items. We show you where the shutoffs are and discuss care for the new finishes." },
  ],
  exampleDisclosure: "Illustrative design scenarios for planning a kitchen remodel.",
};

const bathroomGuide = {
  service: "Bathroom Remodeling",
  processTitle: "How Your Bathroom Remodel Works",
  steps: [
    { title: "Measure the room", description: "Show us how you use the bath and which fixtures give you trouble. We look at clearances, visible moisture damage, stairs and the path for new materials. Tell us whether this is the only working bath in the home." },
    { title: "Review the scope and selections", description: "Compare fixture locations, tile coverage and storage with itemized allowances. We discuss protection for adjacent rooms, the expected interruptions and any building or permit requirements to confirm for the property." },
    { title: "Prepare, then install", description: "After removing the agreed materials, review what the work uncovered. Complete the required preparation and wet-area work before finishes go in. Measure custom glass once the finished opening is ready." },
    { title: "Test the room at the walkthrough", description: "Check the shower door, fixtures, drawers and lighting together. Review shutoff locations and care instructions for the selected finishes, and record any outstanding items." },
  ],
  exampleDisclosure: "Illustrative project scenarios for planning a bathroom remodel.",
};

const christmasLightGuide = {
  service: "Christmas Light Installation",
  processTitle: "How Seasonal Light Installation Works",
  steps: [
    { title: "Share the view and the dates", description: "Send a wide photo of the frontage and a closer view of the features you want lit. Include the occasions when you want the display ready, the outdoor power you know about and anything that limits access to the work area." },
    { title: "Review the layout and written estimate", description: "We discuss the primary sightline, color, mounting surfaces and what must stay accessible. The quote defines which elevations and accents are included. Ask which lights, timers, removal and storage are included." },
    { title: "Schedule installation and check the display", description: "Agree on a work window and a contact for access. A wet or icy surface can mean choosing another date. Review the installed layout and timer settings, and confirm who to contact if a section goes out or the removal schedule needs to change." },
  ],
  exampleDisclosure: "Illustrative project scenarios for planning a seasonal display.",
};

export const projectGuides: Partial<Record<string, typeof bathroomGuide>> = {
  "power-washing": { service: "Power Washing", processTitle: "How the Wash Goes", steps: washingSteps, exampleDisclosure: "Hypothetical scopes based on common exterior surfaces." },
  "basement-remodeling": basementGuide,
  "kitchen-remodeling": kitchenGuide,
  "bathroom-remodeling": bathroomGuide,
  "christmas-light-installation": christmasLightGuide,
};
