export interface Review {
  id: number;
  name: string;
  guide?: boolean;
  reviews: number;
  photos: number;
  when: string;
  months: number;
  meta?: string;
  text: string;
  likes?: number;
  feature?: boolean;
}

export const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Mayank Golwalkar",
    guide: true,
    reviews: 1190,
    photos: 5790,
    when: "2 months ago",
    months: 2,
    text: "Good vibes, cozy atmosphere and had a great experience enjoying my coffee here.",
    feature: true,
  },
  {
    id: 2,
    name: "Sanket Patil",
    reviews: 2,
    photos: 3,
    when: "a month ago",
    months: 1,
    text: "The ambience, the quality of food and drinks, the service, and the value for money. Overall good experience.",
  },
  {
    id: 3,
    name: "Ahens Gupta",
    reviews: 1,
    photos: 1,
    when: "2 months ago",
    months: 2,
    meta: "Lunch · ₹1–200",
    text: "Loved the vibe, loved the food! Everything was fresh, tasty and perfectly presented. Staff was very polite. Service was 10/10. Highly recommended!",
    feature: true,
  },
  {
    id: 4,
    name: "Amit Kadam",
    guide: true,
    reviews: 21,
    photos: 19,
    when: "3 months ago",
    months: 3,
    meta: "Dine in · Brunch · ₹200–400",
    text: "Really enjoyed the food and the overall vibe of this cafe. The place is calm, quiet, and perfect for a relaxing time. Highly recommended!",
    likes: 1,
    feature: true,
  },
  {
    id: 5,
    name: "Shweta Sharma",
    reviews: 2,
    photos: 2,
    when: "5 months ago",
    months: 5,
    meta: "Dine in · Dinner · ₹200–400",
    text: "Had manchow soup and veg fried rice with oyster sauce. Delicious food, cozy ambience and friendly service. Must visit!",
  },
  {
    id: 6,
    name: "Sanket Tari",
    guide: true,
    reviews: 6,
    photos: 20,
    when: "5 months ago",
    months: 5,
    meta: "Dine in · Dinner · ₹400–600",
    text: "Great ambience, amazing food — best place in Airoli to chill.",
    feature: true,
  },
  {
    id: 7,
    name: "Atharv Shedbale",
    reviews: 2,
    photos: 4,
    when: "3 months ago",
    months: 3,
    meta: "Dinner · ₹200–400",
    text: "Very nice place, really a must-visit.",
  },
  {
    id: 8,
    name: "Nikita Dhuri",
    guide: true,
    reviews: 13,
    photos: 3,
    when: "2 months ago",
    months: 2,
    meta: "₹400–600",
    text: "Had a lovely experience at this café! The ambience was beautiful and cozy, perfect for clicking pictures and spending quality time. The food was delicious, especially the cheesy garlic bread and peri-peri fries. The presentation was lovely too.",
    feature: true,
  },
  {
    id: 9,
    name: "Hrithika M",
    guide: true,
    reviews: 158,
    photos: 208,
    when: "a month ago",
    months: 1,
    meta: "Dinner · ₹200–400",
    text: "Some items of this place selectively stand out more than the others — Chinese items mainly. Steel straws are a winner move. Good for late night hangouts.",
  },
];

export const MENTIONS = [
  { label: "cheese garlic bread", n: 3 },
  { label: "spacious seating", n: 3 },
  { label: "paneer momos", n: 2 },
  { label: "dragon burger", n: 2 },
];
