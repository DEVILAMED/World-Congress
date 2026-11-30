// Registration pricing and complimentary benefits supplied by the organiser.
// Amounts are INR, excluding GST. The promotion intentionally has no expiry.
export const registrationTiers = [
  { id: "super-early", title: "Super Early Bird", note: "Up to 31 January 2027" },
  { id: "early", title: "Early Bird", note: "Up to 31 July 2027" },
  { id: "regular", title: "Regular", note: "Standard rates" },
];

export const registrationRates = [
  { category: "2 Days Conference", prices: [8500, 12500, 15000] },
  { category: "Hands-on Workshops", prices: [5000, 7500, 10000] },
  { category: "Masterclasses", prices: [4000, 5500, 7000] },
  { category: "Exhibitions", prices: [2500, 2500, 2500] },
  { category: "Gala Dinner", prices: [5000, 7500, 10000] },
];

export const earlyBirdBenefits = [
  { title: "Complimentary Workshop", description: "Complimentary access to any one hands-on workshop of your choice, led by international aesthetic medicine experts." },
  { title: "Complimentary Masterclass", description: "Complimentary access to any one masterclass of your choice, featuring advanced techniques and real-world case insights." },
  { title: "Complimentary COSCON Access Pass", description: "Complimentary entry to a COSCON exhibition and networking session, plus access to select congress session recordings." },
];
