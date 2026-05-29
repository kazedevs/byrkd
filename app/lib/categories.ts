import { CATEGORIES } from "@/app/lib/constants";

export type Category = {
  id: string;
  name: string;
};

export function getCategoryById(id: string): Category | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function getCategoryURL(id: string): string {
  return `/category/${id}`;
}
