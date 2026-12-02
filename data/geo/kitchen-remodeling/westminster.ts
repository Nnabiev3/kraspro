import type { ServiceLocation } from "../../service-locations";
import { westminsterDistrict } from "../../cities/westminster";

export default {
  serviceSlug: "kitchen-remodeling",
  locationSlug: "westminster",
  status: "published",
  title: "Westminster Kitchens With Uneven Floor Edges",
  metaTitle: "Westminster Kitchens With Uneven Floor Edges",
  metaDescription: "Plan a Westminster kitchen around older window heights, previous additions and how the finished floors meet under the new cabinets.",
  introduction: "An older Westminster kitchen can tell the story of several renovations at once. The floor may change under a pantry, a window may be at a different height from its neighbor, and a newer appliance may sit in a space built for a smaller one. We use those clues to decide what to measure first. Photograph the places where the floor surface changes, including the edge beneath an appliance if it is accessible.",
  focusTitle: "Why KrasPro looks behind the cabinet line in Westminster",
  paragraphs: [
    "In Carroll County's older houses and newer family homes alike, we check the places where work will join the room that stays. A doorway into the dining room may offer a clear line for new flooring, while an exposed cabinet end may need a panel that can handle daily bumps and cleaning.",
    "If the scope includes removing a former cabinet or appliance platform, we talk about what can be seen before demolition and what should be assessed after it opens up. That includes a practical conversation about cabinet fillers, patching and whether you want alternates for keeping a useful wall or shelf."
  ],
  checklist: [
    "Changes in floor height across the room",
    "Appliance width compared with old openings",
    "Home features and finishes that should remain"
  ],
  faqs: [
    {
      question: "What if we find a patched floor beneath the cabinets in an older Westminster kitchen?",
      answer: "Ask the proposal to identify available information and a process for any newly visible repairs. Photos of gaps or earlier work can help narrow the questions before demolition."
    },
    {
      question: "Can a newer range use the old opening?",
      answer: "Compare the appliance specifications with the finished opening and nearby doors. We check clearances and connections before finalizing cabinet sizes."
    },
    {
      question: "Should I match the flooring to the dining room?",
      answer: "Consider how the surfaces meet and how the kitchen gets cleaned. A deliberate joint can work whether you choose a close match or a distinct kitchen finish."
    },
    {
      question: "What should a Westminster kitchen remodel preserve if the old and new floors meet beneath the pantry?",
      answer: "Check what each floor is made of and where the boards are supported. Decide where to keep a visible transition before planning the cabinet toe kick."
    }
  ],
  guide: {
    nearby: [
      "finksburg",
      "mt-airy",
      "frederick",
      "reisterstown",
      "owings-mills"
    ],
    examples: [
      {
        title: "A full-height pantry beyond a low window",
        description: "A tall cabinet could fit on the quieter side of the doorway, leaving the lower window open to the kitchen. Shallow shelves would help it hold commonly used food without crowding the way in."
      },
      {
        title: "A new floor stopping at an older threshold",
        description: "Replacement flooring could meet the dining-room boards at a defined line under the open doorway. The layout would settle which direction the seams run before choosing a transition."
      }
    ],
    sampleReviews: []
  },
  cta: {
    title: "Tell Us the Story of Your Westminster Kitchen",
    description: "Show us which parts were changed before and where the floor or wall finishes meet. Tell us what you hope to keep through the next remodel."
  },
  localGuide: {
    processTitle: "Plan the work in Westminster",
    steps: [
      {
        title: "Record the evidence left by earlier work",
        description: "Take levels at the pantry, outside threshold and appliance spaces. Show where a later room meets the original floor."
      },
      {
        title: "Plan a continuous working height",
        description: "Consider existing sill and opening heights together with cabinet heights. Identify where to resolve a level change before the new floor is ordered."
      },
      {
        title: "Set appliances before locking the floor detail",
        description: "Confirm how the dishwasher can come out later and leave enough room for appliance service. Template counters on their actual bases."
      },
      {
        title: "Inspect the changes at three points",
        description: "Check the new surface at the original door, former pantry and refrigerator. Confirm that the edges are accessible for cleaning and maintenance."
      }
    ],
    homes: "The Westminster Historic District includes brick and frame houses, with some early examples built in vernacular Georgian forms. In a house remodeled in stages, the floor under a cabinet run may differ from the floor beyond the doorway. Record where earlier work begins and ends before specifying a single finish.",
    notes: [
      {
        title: "Westminster Historic District inventory",
        description: "Where an older wall meets a later addition, measure both sides of the joint before deciding where to stop new flooring.",
        sourceUrl: westminsterDistrict
      },
      {
        title: "Check city review for exterior changes",
        description: "If work near Main Street changes a door or window, confirm the designation and permit authority at that parcel."
      },
      {
        title: "Protect the evidence of previous work",
        description: "Photograph baseboard cuts and old floor edges before removing them. The work can reveal useful clues about which room surfaces run through the doorway."
      }
    ],
    nearby: [
      "finksburg",
      "mt-airy",
      "frederick",
      "reisterstown",
      "owings-mills"
    ],
    relatedServices: [
      "house-restoration",
      "historic-window-restoration",
      "window-door-renewal"
    ],
    image: {
      src: "/images/geo/kitchen-remodeling-westminster.webp",
      alt: "Westminster kitchen with painted cabinets, wood floorboards and two windows at different heights",
      width: 412,
      height: 412
    },
    indexable: true
  }
} satisfies ServiceLocation;
