import type { FAQItem } from "./types";

/**
 * Typed FAQ content shared between the visible on-page accordions and the
 * FAQPage JSON-LD on /travel-guide and /contact — keep the visible copy and
 * the structured data in exact sync by consuming these arrays in both places.
 */
export const travelFaq: FAQItem[] = [
  {
    question: "What does the 'from' price include?",
    answer:
      "Tour prices are per person, twin sharing, and cover everything on the ground: hotels, the meals listed, boats, transfers, guides and every entrance and environmental fee. Flights and travel insurance are not included, so you can book flights with your own airline miles or promos.",
  },
  {
    question: "Can I travel solo?",
    answer:
      "Yes. You can join a small-group departure and we'll pair you with a same-gender roommate where possible, or pay a single supplement for your own room (usually 30 to 40 percent of the twin-share price).",
  },
  {
    question: "Can you make a tour private or change the itinerary?",
    answer:
      "Every tour can run privately, and every itinerary can be stretched, shortened or combined. Palawan plus Siargao, or Bohol plus Cebu, are popular pairings. Tell us your dates and pace and we'll send back a custom plan.",
  },
  {
    question: "What happens if a typhoon hits during my trip?",
    answer:
      "Safety comes first: the Coast Guard cancels boats when seas are rough, and we follow that without argument. We rearrange tour days around the weather where we can, keep buffer days in weather-sensitive trips like Batanes, and refund unused tours that can't be rescheduled.",
  },
  {
    question: "Do Filipino travellers get local rates?",
    answer:
      "Yes. Some environmental and entrance fees are lower for Filipino citizens and residents, and we pass those savings on. Just let us know when you enquire.",
  },
  {
    question: "When should I book?",
    answer:
      "For December to May, and especially Holy Week, Christmas and the January festivals, book two to three months ahead. Batanes and El Nido have limited flights and capped lagoon slots, so earlier is better there too.",
  },
];

export const contactFaq: FAQItem[] = [
  {
    question: "How quickly will I hear back?",
    answer:
      "Within one working day, Philippine time. Every enquiry is answered by a trip planner, not an auto-responder, with a draft itinerary and a clear quote in pesos.",
  },
  {
    question: "Do I need to pay anything to get a plan?",
    answer:
      "No. Planning is free. We only ask for a 30 percent deposit once you're happy with the itinerary, and the balance is due 30 days before you travel.",
  },
  {
    question: "What happens to the details I send?",
    answer:
      "We use them only to plan your trip. No mailing lists unless you ask, and we never share them with third parties.",
  },
];

const faq = { travelFaq, contactFaq };

export default faq;
