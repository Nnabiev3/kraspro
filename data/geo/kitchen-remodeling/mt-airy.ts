import type { ServiceLocation } from "../../service-locations";
import { mountAiryDistrict } from "../../cities/mt-airy";

export default {
  serviceSlug: "kitchen-remodeling",
  locationSlug: "mt-airy",
  status: "published",
  title: "Mount Airy Kitchen Layouts and Utility Routes",
  metaTitle: "Mount Airy Kitchen Layouts and Utility Routes",
  metaDescription: "Plan a Mount Airy kitchen around real plumbing, power and ventilation routes before moving the range, sink or pantry.",
  introduction: "An appliance drawing describes a box, and the room has to accommodate everything attached to that box. In a Mt. Airy kitchen, the preferred range wall or new sink position may be on the other side of the room from existing connections. We look at those routes alongside the pantry and cabinet plan. Photograph connections and, where accessible, the area below the kitchen before picking a new appliance wall.",
  focusTitle: "Why KrasPro plans the Mt. Airy kitchen by its connections",
  paragraphs: [
    "Bring appliance specifications and point out any utility details you already know, especially where the house uses fuel or systems that affect your choice of equipment. The actual property conditions matter. In the Mount Airy area, the town name alone will not settle which local questions apply to the proposed work.",
    "We also plan for space to stand while unloading, cooking and cleaning. A center island that replaces a table will feel different if the stools end up in the aisle to the garage. A floor sketch can make that visible before you give up the place you sit now."
  ],
  checklist: [
    "Equipment model numbers and connections",
    "Door and stool positions near the garage route",
    "Which utility questions the quote should address"
  ],
  faqs: [
    {
      question: "What fuel or electrical details should I bring for a Mount Airy kitchen visit?",
      answer: "Bring whatever you know and any appliance specifications. Existing equipment and the proposed models guide which utility conditions the team needs to review."
    },
    {
      question: "How much counter should go next to a range?",
      answer: "Consider your widest pan and the side you usually set it down on. We can compare cabinet lengths once the appliance dimensions and required clearances are known."
    },
    {
      question: "Can we keep a table and add a cabinet island?",
      answer: "Measure both in use, including pulled-out chairs. A movable cart may answer the prep need if fixed seating already occupies most of the space."
    },
    {
      question: "Which address details does a Mount Airy kitchen contractor need for a trade permit?",
      answer: "Send the full street address, parcel jurisdiction and the equipment you're moving. Ask the relevant permitting office about the work itself before buying fixtures."
    }
  ],
  guide: {
    nearby: [
      "frederick",
      "westminster",
      "finksburg",
      "ellicott-city",
      "reisterstown"
    ],
    examples: [
      {
        title: "A range wall with a better landing counter",
        description: "Shifting a tall cabinet away from the range could free counter space for hot cookware while keeping the appliance on its existing wall. The cabinet plan would confirm the remaining storage and the chosen hood arrangement."
      },
      {
        title: "A pantry arranged for weekly shopping",
        description: "Shallow shelves could display dry food while one deeper bay holds large items. Placing the unit near the grocery entrance saves steps and separates unloading from the cooking aisle."
      }
    ],
    sampleReviews: []
  },
  cta: {
    title: "Bring Your Appliance Plans for Mt. Airy",
    description: "Send model numbers if you have them, plus a photo of the range wall and the route to the table. We can talk through the changes in order."
  },
  localGuide: {
    processTitle: "Plan the work in Mount Airy",
    steps: [
      {
        title: "Mark equipment footprints with doors open",
        description: "Include the appliance handles, back connections and side clearances before selecting a taller or deeper cabinet."
      },
      {
        title: "Compare retaining the utility wall with moving it",
        description: "Draw the drain, electrical and ventilation routes on a measured plan. Locate access points and discuss any review needed for the planned connections."
      },
      {
        title: "Choose cabinet lengths after the trade scope",
        description: "Keep space for reachable shutoffs and removable access where needed. Confirm the duct approach before closing cabinets around it."
      },
      {
        title: "Confirm access with everything fitted",
        description: "Open the deepest drawer and stand at the shutoffs. Check where service technicians would reach appliance connections later."
      }
    ],
    homes: "The Mount Airy Historic District follows Main Street and nearby streets, with late nineteenth- and early twentieth-century buildings in a town that spans Carroll and Frederick counties. In a house with a sink or range on an outside wall, measure the existing connections and confirm the parcel jurisdiction before moving either appliance.",
    notes: [
      {
        title: "Mount Airy Historic District inventory",
        description: "Share which side of the house the new exhaust would leave and use the exact property location to find the right reviewer.",
        sourceUrl: mountAiryDistrict
      },
      {
        title: "Check the town and county boundary",
        description: "Use the full address rather than the mailing name to establish who reviews the project."
      },
      {
        title: "Avoid relying on unavailable work access",
        description: "If equipment connections run under a finished area, arrange a way to inspect them before setting an installation date."
      }
    ],
    nearby: [
      "frederick",
      "westminster",
      "finksburg",
      "ellicott-city",
      "reisterstown"
    ],
    relatedServices: [
      "bathroom-remodeling",
      "basement-remodeling",
      "window-door-renewal"
    ],
    image: {
      src: "/images/geo/kitchen-remodeling-mt-airy.webp",
      alt: "Mount Airy kitchen with a green island and a country view through its side window",
      width: 412,
      height: 412
    },
    indexable: true
  }
} satisfies ServiceLocation;
