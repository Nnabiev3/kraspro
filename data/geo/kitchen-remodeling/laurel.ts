import type { ServiceLocation } from "../../service-locations";

export default {
  serviceSlug: "kitchen-remodeling",
  locationSlug: "laurel",
  status: "published",
  title: "Laurel Kitchen Plans for Older and Open Layouts",
  metaTitle: "Laurel Kitchen Plans for Older and Open Layouts",
  metaDescription: "Use your Laurel address and actual entry route to plan kitchen permits, cabinet delivery and storage where the house needs it.",
  introduction: "A Laurel mailing address can cover different parts of central Maryland, and two houses with the same place name can be very different jobs. In one, an older first-floor kitchen may be reached through a short front hall. In another, the kitchen may open to a busy living area. Share one photo from the hall and another from the room where you unpack groceries.",
  focusTitle: "Why KrasPro plans kitchen access by address in Laurel",
  paragraphs: [
    "We ask for the ZIP code, the way in from the street and photos of the corners most likely to hold new cabinets. That lets us sort questions about access and jurisdiction early. A homeowner who knows where to park, what walls stay and where cooking will happen can compare decisions more easily.",
    "Inside the room, we look for a place to stage groceries without losing food preparation space. A pantry close to the entry may work better than a deeper one beside the stove. We can compare both locations using the dimensions of appliances and cabinet doors you will actually use."
  ],
  checklist: [
    "Address and likely delivery route",
    "Landing counter next to dry storage",
    "Temporary cooking or coffee area"
  ],
  faqs: [
    {
      question: "Could my Laurel mailing address be outside the city's permit jurisdiction?",
      answer: "Use the full property address to identify the relevant authority. The proposed electrical, plumbing or structural scope determines which questions need follow-up."
    },
    {
      question: "Can we move in before the kitchen is ready?",
      answer: "Tell us your move date and the earliest you need basic food preparation. That timing can influence the cabinet order and when demolition makes sense."
    },
    {
      question: "What if the pantry door blocks the entry?",
      answer: "Test both open positions or send a sketch. Shallow drawers or a cabinet that opens from another side may preserve the passage."
    },
    {
      question: "Can I check a Main Street Laurel kitchen's designation before changing the back door?",
      answer: "Start with the city's historic district parcel map and ask the city to confirm designation and exterior review for the street address."
    }
  ],
  guide: {
    nearby: [
      "columbia",
      "hanover",
      "severn",
      "college-park",
      "silver-spring"
    ],
    examples: [
      {
        title: "An entry wall with a drop zone",
        description: "A low counter and shallow drawers near the passage could give bags a place to sit while groceries make their way to the cabinets. A warm light over the surface could make it usable after dark."
      },
      {
        title: "A first-floor kitchen remodeled in place",
        description: "Retaining the sink wall could leave funds for a better pantry and improved lighting. Cabinet drawings would check how a taller storage unit affects the view from the living room."
      }
    ],
    sampleReviews: []
  },
  cta: {
    title: "Tell Us How You Enter Your Laurel Kitchen",
    description: "Send the property ZIP code and a sketch showing where you drop shopping bags. Name the change you want ready before your next busy week."
  },
  localGuide: {
    processTitle: "Plan the work in Laurel",
    steps: [
      {
        title: "Identify the parcel before discussing walls",
        description: "Find whether the property is inside Laurel city limits and note any designated exterior. Draw the wall or appliance route you want to change."
      },
      {
        title: "Measure the real approach into the room",
        description: "Check the shoulders of the short hall or the edges of an open living room. Identify furniture and flooring that need protection during delivery."
      },
      {
        title: "Divide the work by what you want to keep",
        description: "Decide if the kitchen can stand alone or needs a matching transition into the adjoining room. Use the existing floor edge to choose where to stop demolition."
      },
      {
        title: "Try the trip you make most",
        description: "Enter with shopping from the actual door. Check that the first cabinet you open and the counter you use can both be reached without crossing hot equipment."
      }
    ],
    homes: "The City of Laurel's historic district includes properties near Main Street and Montgomery Street. A Laurel mailing address by itself cannot tell you whether the parcel is in the city, so start with the actual address when checking permit jurisdiction.",
    notes: [
      {
        title: "City of Laurel Historic District Map",
        description: "A Main Street address inside the City of Laurel and a postal Laurel address elsewhere may have different review paths.",
        sourceUrl: "https://laurelmd.gov/DocumentCenter/View/406/Historic-District-Map-PDF"
      },
      {
        title: "Confirm the actual authority for the parcel",
        description: "Ask whether a Laurel address falls inside the city before filing a request based only on the mailing label."
      },
      {
        title: "Put delivery instructions on the work order",
        description: "Provide the street entrance and any shared access instructions separately from the postal address so suppliers arrive at the right door."
      }
    ],
    nearby: [
      "columbia",
      "hanover",
      "severn",
      "college-park",
      "silver-spring"
    ],
    relatedServices: [
      "historic-window-restoration",
      "window-door-renewal",
      "bathroom-remodeling"
    ],
    image: {
      src: "/images/geo/kitchen-remodeling-laurel.webp",
      alt: "Laurel kitchen in an older house with cream cabinets and a black and white floor",
      width: 412,
      height: 412
    },
    indexable: true
  }
} satisfies ServiceLocation;
