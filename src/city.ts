export type SortMethod = "default" | "a-z" | "price-asc" | "price-desc";

export type City = {
  id: number;
  name: string;
  slug: string;
  country: string;
  continent: string;
  dailyCostPln: number;
  description: string;
};
