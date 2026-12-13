import type { MonthGuide, SeasonKind } from "./types";

/**
 * Month-by-month planner for the home page and /travel-guide. Season bands
 * follow PAGASA's two monsoons: amihan (northeast, cool and dry, roughly
 * November to February), the hot dry months (March to May), and habagat
 * (southwest, wet, roughly June to October, with July to September the peak
 * of typhoon season). The east coast (Siargao, Samar) runs on a different
 * rain pattern, which destination pages call out.
 */
export const seasonLabels: Record<SeasonKind, { name: string; summary: string }> = {
  "cool-dry": {
    name: "Cool and dry",
    summary: "Amihan season: breezy, sunny, and the busiest time to travel.",
  },
  "hot-dry": {
    name: "Hot and dry",
    summary: "Summer: calm, clear seas and the best island-hopping weather.",
  },
  wet: {
    name: "Wet",
    summary: "Habagat season: afternoon storms, typhoon risk, fewer crowds and lower prices.",
  },
};

export const months: MonthGuide[] = [
  {
    month: "January",
    short: "Jan",
    season: "cool-dry",
    weather: "Cool mornings, sunny days. Peak season, so book ahead.",
    event: "Sinulog in Cebu and Ati-Atihan in Kalibo (third Sunday), Dinagyang in Iloilo (fourth Sunday)",
  },
  {
    month: "February",
    short: "Feb",
    season: "cool-dry",
    weather: "The driest, most comfortable month for most of the country.",
    event: "Panagbenga flower festival fills Baguio all month",
  },
  {
    month: "March",
    short: "Mar",
    season: "hot-dry",
    weather: "Seas settle and visibility climbs. Great for Palawan and Batanes.",
    event: "Tubbataha Reef opens to liveaboard divers (to mid-June)",
  },
  {
    month: "April",
    short: "Apr",
    season: "hot-dry",
    weather: "Hot and still, with glassy lagoons. Holy Week is the busiest week of the year.",
    event: "Holy Week rites, Moriones in Marinduque, and Siquijor's healing festival",
  },
  {
    month: "May",
    short: "May",
    season: "hot-dry",
    weather: "The hottest month. Calm seas, and rice terraces at their greenest.",
    event: "Pahiyas in Lucban, Quezon (15 May), when houses are decorated in rice and harvest crops",
  },
  {
    month: "June",
    short: "Jun",
    season: "wet",
    weather: "The habagat arrives. Mostly afternoon showers, and prices start to drop.",
    event: "Independence Day (12 June)",
  },
  {
    month: "July",
    short: "Jul",
    season: "wet",
    weather: "Among the wettest months, with typhoon risk. Keep plans flexible.",
  },
  {
    month: "August",
    short: "Aug",
    season: "wet",
    weather: "Wet in the west, but Siargao's surf season begins.",
    event: "Kadayawan harvest festival in Davao (third week)",
  },
  {
    month: "September",
    short: "Sep",
    season: "wet",
    weather: "Typhoon peak in the north. The best swell of the year hits Cloud 9.",
    event: "Peñafrancia in Naga, and Christmas carols start playing as the 'ber months' begin",
  },
  {
    month: "October",
    short: "Oct",
    season: "wet",
    weather: "Rains begin to ease late in the month. A good shoulder-season deal window.",
    event: "MassKara in Bacolod and Lanzones Festival in Camiguin",
  },
  {
    month: "November",
    short: "Nov",
    season: "cool-dry",
    weather: "The amihan returns. Fresh, green and not yet crowded.",
    event: "Undas (1 November), when families gather at cemeteries nationwide",
  },
  {
    month: "December",
    short: "Dec",
    season: "cool-dry",
    weather: "Cool and festive. Book Christmas and New Year months ahead.",
    event: "Simbang Gabi dawn masses (16 to 24 December) and the Giant Lantern Festival in Pampanga",
  },
];

export default months;
