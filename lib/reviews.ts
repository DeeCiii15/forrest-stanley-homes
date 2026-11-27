export type ClientReview = {
  quote: string;
  name: string;
  role: string;
  place: string;
  year: string;
};

export const reviewSource = {
  href: "https://usdaproperties.com/property/agents/56cda8dfbb954c01006dc9d6/",
  label: "USDA Properties",
} as const;

export const reviewBackdrop = {
  src: "/moments/closing-lawn.webp",
  alt: "Forrest Stanley with a client on the lawn of a brick house, holding a sold sign.",
} as const;

export const experienceRating = {
  href: "https://www.experience.com/reviews/forrest-6454429",
  label: "Experience",
  score: "5.0",
  count: 28,
} as const;

export const reviews: ClientReview[] = [
  {
    quote:
      "Forrest is a fantastic realtor! He worked with us when we were a new family in town and helped us buy a wonderful home for a great deal. He helped us sell that same home this year and had it under contract for full asking price in under 24 hours! He is the best in the business and will help you every step of the way.",
    name: "The Mintons",
    role: "Seller",
    place: "Florence, SC",
    year: "2019",
  },
  {
    quote:
      "Could not have been a better experience in buying our new house and selling our old house! Forrest helped us make a successful offer while we were on vacation and could not see the house in person. Our old house hit the market on a Thursday and we had a contract on Saturday over the asking! You will not go wrong with Forrest as your Realtor.",
    name: "David & Cindy Arwood",
    role: "Buyer and seller",
    place: "Florence, SC",
    year: "2023",
  },
  {
    quote:
      "Forrest Stanley was fantastic. His knowledge of the area was impressive, and he was able to use this to our advantage when listing our property. He was incredibly organized and always kept us informed. We would recommend him without reservation. Forrest is professional, helpful, and quick to respond. He helped put our house on the market faster than we ever thought possible. His keen eye for detail and understanding of our needs were commendable. Thank you for all that you have done for the Montgomery family.",
    name: "Rokeita Montgomery",
    role: "Seller",
    place: "Florence, SC",
    year: "2023",
  },
  {
    quote:
      "Forrest represented us for the sale of our old house and purchase of our new house. He did an excellent job guiding us through the process and helping us negotiate. He was attentive and professional.",
    name: "Ron & Tricia",
    role: "Seller",
    place: "Florence, SC",
    year: "2020",
  },
  {
    quote:
      "Forrest provided us with the highest quality service we could ever hope for. He is honest, professional, empathetic, and maintains a sense of humor throughout the process. Selling a property is not always an easy, seamless process, but Forrest did his best to maneuver around the obstacles and reduce everyone's stress. I couldn't recommend anyone better.",
    name: "Bob B",
    role: "Seller",
    place: "Florence, SC",
    year: "2019",
  },
  {
    quote:
      "My husband and I enjoyed working with Forrest. He was very knowledgeable about the market and helped us find exactly what we were looking for!",
    name: "Jessica",
    role: "Buyer",
    place: "Florence, SC",
    year: "2020",
  },
];
