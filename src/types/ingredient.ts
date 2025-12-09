// types/ingredient.ts
export interface Ingredient {
    id: string;
    name: string;
    icon: string;
    description: string;
    status: 'Active' | 'Inactive';
  }
  