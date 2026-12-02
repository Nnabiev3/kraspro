import type { ServiceLocation } from "../../service-locations";
import { columbiaPlan, columbiaVillages } from "../../cities/columbia";

export default {
  serviceSlug: "kitchen-remodeling",
  locationSlug: "columbia",
  status: "published",
  title: "Columbia Kitchen Layouts for Family Traffic",
  metaTitle: "Columbia Kitchen Layouts for Family Traffic",
  metaDescription: "Plan a Columbia kitchen around the trip from pantry to family room, island sightlines and storage that stays out of the main cooking lane.",
  introduction: "At the end of the afternoon in a Columbia home, the shortest path from the entry to the pantry can cross the busiest part of the kitchen. A room that opens to a family area has to handle snacks, homework and meals together. We trace those paths before sketching the island. Draw the route children take to the pantry when someone is using the oven.",
  focusTitle: "Why KrasPro tests the paths through a Columbia kitchen",
  paragraphs: [
    "In a Howard County home with an existing peninsula, we compare what it blocks with what it holds. Removing it may help movement yet leave you without the only long stretch of counter. A shorter end cabinet or a less deep base can change the route while preserving a place for prep.",
    "If an exterior vent or other outside detail is involved, bring any village or association guidance that applies to the address. Flagging that early helps us compare cabinet and ventilation choices in the same scope rather than reopening those choices once materials are selected."
  ],
  checklist: [
    "Path from entry to pantry",
    "Peninsula outlets and storage to replace",
    "Any exterior vent review for your address"
  ],
  faqs: [
    {
      question: "What does removing a peninsula mean for a Columbia townhome's floor?",
      answer: "We check whether the surface continues underneath it. The answer helps decide whether to add a patch, replace a zone or change the layout less."
    },
    {
      question: "Can I keep the island outlets where they are?",
      answer: "Tell us what you plan to plug in. The new cabinet layout and electrical scope need to be reviewed together before their locations are settled."
    },
    {
      question: "Should I ask about an outside hood cover early?",
      answer: "Yes, especially if your property has exterior design guidelines. The preferred outlet location can affect the route and the cabinet above the range."
    },
    {
      question: "Could a Columbia village townhouse use a pass-through instead of removing the wall?",
      answer: "A measured pass-through can open a view and preserve useful cabinet space. Check whether framing, wiring or shared elements affect the proposed opening before you decide."
    }
  ],
  guide: {
    nearby: [
      "ellicott-city",
      "laurel",
      "hanover",
      "severn",
      "catonsville"
    ],
    examples: [
      {
        title: "Snacks at the edge of the room",
        description: "A pantry cabinet nearest the family room could hold snacks and water bottles while the corner near the range stays available for cooking. The shelf depth would reflect what children can reach safely."
      },
      {
        title: "A short peninsula with a clear end",
        description: "Removing one base cabinet could straighten the route toward the table. Relocating daily utensils into the remaining bank would preserve their place near the prep surface."
      }
    ],
    sampleReviews: []
  },
  cta: {
    title: "Trace the Busiest Route in Your Columbia Kitchen",
    description: "Start at the entry and walk to the pantry, then out to the family room. Send a sketch marking the furniture and corners that slow you down."
  },
  localGuide: {
    processTitle: "Plan the work in Columbia",
    steps: [
      {
        title: "Draw the three trips you make daily",
        description: "Trace the route from the entry to the pantry, seating area and cleanup. Use those lines to position any island before selecting finishes."
      },
      {
        title: "Check what a wall currently carries",
        description: "Record outlets, switches and visible duct routes on the family-room wall. Compare a pass-through with a larger opening after the scope is reviewed."
      },
      {
        title: "Install storage outside the cooking lane",
        description: "Put everyday snacks and dishes where family members can reach them without opening the oven side of the room."
      },
      {
        title: "Match the two rooms at the handoff",
        description: "Stand in the family room with the kitchen lights on. Check the view of prep surfaces and make sure the cleanup area still has good task lighting."
      }
    ],
    homes: "Columbia developed as a planned community, starting with Wilde Lake in 1967. If your kitchen in a village townhouse sits between the entry and the family room, test a pass-through and a relocated pantry first. Either may improve circulation while keeping useful storage on the dividing wall.",
    notes: [
      {
        title: "Wilde Lake and Columbia's village plan",
        description: "Use the parcel and association documents to determine which review applies to the actual village or neighborhood.",
        sourceUrl: columbiaPlan
      },
      {
        title: "Read the village or association documents",
        description: "Village associations help administer property covenants. Ask your association what applies to a new exterior hood outlet before selecting equipment that needs it.",
        sourceUrl: columbiaVillages
      },
      {
        title: "Keep a floor sample from the peninsula edge",
        description: "Check where the floor ends under the toe kick. Save a loose piece for matching if you want to keep the surface outside the work area."
      }
    ],
    nearby: [
      "ellicott-city",
      "laurel",
      "hanover",
      "severn",
      "catonsville"
    ],
    relatedServices: [
      "basement-remodeling",
      "window-door-renewal",
      "bathroom-remodeling"
    ],
    image: {
      src: "/images/geo/kitchen-remodeling-columbia.webp",
      alt: "Columbia townhouse kitchen with wood cabinet fronts and a lit square pass-through",
      width: 412,
      height: 412
    },
    indexable: true
  }
} satisfies ServiceLocation;
