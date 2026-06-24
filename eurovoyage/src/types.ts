export interface RouteOption {
  id: string;
  tag: string;
  origin: string;
  transferHub: string;
  destination: string;
  estCostEUR: string;
  estCostCNY: string;
  transportType: string;
  providers: string[];
  duration: string;
  bookingHacks: string;
  prosCons: string;
}

export interface CheapestRouteData {
  summary: string;
  recommendedTiming: string;
  routes: RouteOption[];
  actionSteps: string[];
}

export interface DayPlan {
  day: number;
  cityName: string;
  theme: string;
  morning: string;
  afternoon: string;
  evening: string;
  transportTip: string;
  dailyBudgetEUR: string;
}

export interface FoodRec {
  name: string;
  estPrice: string;
  tip: string;
}

export interface ScamWarning {
  type: string;
  description: string;
}

export interface ItineraryData {
  title: string;
  vibeSummary: string;
  estTotalEUR: string;
  dailySchedule: DayPlan[];
  foodRecommendations: FoodRec[];
  scamWarnings: ScamWarning[];
  packingEssentials: string[];
}

export interface CityBudgetIndex {
  id: string;
  city: string;
  country: string;
  avgDailyCostEUR: number;
  avgDailyCostCNY: number;
  cheapestFlightHub: string;
  hostelBedPriceEUR: number;
  mealPriceEUR: number;
  vibe: string;
  topFreeAttraction: string;
  budgetHack: string;
  imageUrl: string;
}

export interface HowToGuide {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  badge: string;
  questionPrompt: string;
  quickAnswer: string[];
  calculatorType?: 'ryanair_bag' | 'eurail_pass' | 'schengen_visa';
}
