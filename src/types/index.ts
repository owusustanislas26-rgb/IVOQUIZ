export type MainSection = "Accueil" | "Jouer" | "Classements" | "Communauté" | "Nova IA" | "Mon profil";
export type SubscriptionPlan = "free" | "premium" | "vip";
export interface PlayerProfile {
  id: string;
  username: string;
  country: string;
  plan: SubscriptionPlan;
  totalPoints: number;
  currentLevel: number;
}