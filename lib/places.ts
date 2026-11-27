export type GuideSection = {
  heading: string;
  paragraphs: string[];
};

export type Neighborhood = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  sections: GuideSection[];
};

export const neighborhoods: Neighborhood[] = [
  {
    slug: "windsor-forest",
    name: "Windsor Forest",
    summary: "Newer houses and larger yards on the west side of Florence.",
    description:
      "Windsor Forest is a west Florence neighborhood of newer houses on larger lots, close to Revell Park and everyday shopping.",
    sections: [
      {
        heading: "The houses",
        paragraphs: [
          "Windsor Forest is one of the west Florence neighborhoods people mean when they say they want a newer house and a yard. Lots are more generous than the older streets closer to downtown, and most of the homes were built for families who drive.",
          "It is a residential pocket, not a place where you walk to dinner. Errands, schools, and work are a short drive. That is the trade, and for a lot of buyers it is the right one.",
        ],
      },
      {
        heading: "Day to day",
        paragraphs: [
          "Revell Park and the Florence Tennis Center are the nearby recreation. West Florence’s shops and restaurants along the commercial corridors cover groceries, kids’ activities, and a weeknight meal.",
          "If you want to be near downtown or a park you can walk to, look at Timrod Park or Forest Hills instead. If you want a newer floor plan and space between houses, start here.",
        ],
      },
      {
        heading: "Buying or selling here",
        paragraphs: [
          "Buyers comparing Windsor Forest are usually also looking at other west-side sections. The useful question is which streets feel finished, which lots back up to something you will hear, and how the house compares with what is actually for sale this month.",
          "Prices move. The current listings, including anything Forrest has for sale, are on his Palmetto Realtors profile rather than copied onto this page.",
        ],
      },
    ],
  },
  {
    slug: "forest-hills",
    name: "Forest Hills",
    summary: "Established streets between the parks and Irby Street.",
    description:
      "Forest Hills is an established Florence neighborhood of older homes near Lucas Park, Jeffries Creek, and Irby Street.",
    sections: [
      {
        heading: "The houses",
        paragraphs: [
          "Forest Hills is an older neighborhood, and that is the point. The houses have had decades of owners, the trees are up, and the streets do not feel like a section that was paved last year.",
          "Floor plans vary more than they do in a new subdivision. Two houses on the same street can live very differently. A walkthrough matters more here than a brochure.",
        ],
      },
      {
        heading: "Day to day",
        paragraphs: [
          "Lucas Park and Jeffries Creek Park are the green space. Irby Street is the practical spine: groceries, restaurants, and the drive toward the rest of Florence. Downtown is closer than it is from the far west side, without being in the middle of it.",
          "People who like Forest Hills usually want an established address and are willing to take on an older house. People who want a warranty and a brand-new kitchen usually keep looking west.",
        ],
      },
      {
        heading: "Buying or selling here",
        paragraphs: [
          "On an older house, the inspection is the second half of the decision. Roof, plumbing, windows, and drainage tell you more than the paint color. Forrest will talk through what is normal for these houses and what should change the price.",
          "School assignment follows the address. He will check the specific house rather than describe the whole neighborhood as one school zone.",
        ],
      },
    ],
  },
  {
    slug: "timrod-park",
    name: "Timrod Park",
    summary: "Older homes gathered around the park, close to downtown.",
    description:
      "The Timrod Park neighborhood is older Florence housing around the park, with tennis, pickleball, a playground, and a short trip downtown.",
    sections: [
      {
        heading: "The place",
        paragraphs: [
          "Timrod Park is the reason people look at this part of Florence. The park has tennis, pickleball, a playground, and room to walk. The houses around it are older and mixed: some carefully kept, some ready for a new owner who wants a project.",
          "It feels like a neighborhood organized around a park, not around a shopping center. Downtown is close. The west-side commercial strip is a drive, not a walk.",
        ],
      },
      {
        heading: "Who it fits",
        paragraphs: [
          "Buyers who want to be near downtown, who like an older house, or who care about the park tend to understand Timrod Park quickly. Buyers who want a new construction floor plan and a big suburban yard usually do not.",
          "Street by street, the noise, the lot, and the condition change. The park is the constant. The house is not.",
        ],
      },
      {
        heading: "Buying or selling here",
        paragraphs: [
          "Sellers here win by being honest about the house and clear about the park. Buyers win by deciding how much renovation they actually want before they write an offer.",
          "Forrest can put the current options next to Forest Hills and the west-side neighborhoods so the choice is about how you want to live, not about which kitchen photographed better.",
        ],
      },
    ],
  },
];

export function getNeighborhood(slug: string) {
  return neighborhoods.find((place) => place.slug === slug);
}
