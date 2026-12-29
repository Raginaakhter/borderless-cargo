/** SAMPLE reviews, written for layout only. Replace with real customer reviews before launch. */
export const sampleReviews = [
  { name: "Sample customer", city: "Sydney", text: "I sent Eid gifts to my parents and could tell them which day to expect the box. The price was the one I saw when I booked." },
  { name: "Sample customer", city: "Melbourne", text: "I printed the AusPost label at home and never had to visit Sydney." },
  { name: "Sample customer", city: "Dhaka", text: "My documents went out by courier the same day I dropped them off." },
].map((r, i) => ({ ...r, name: `${r.name} ${i + 1}` }));
