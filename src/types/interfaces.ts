import type { Step } from "./addIngredient";
import type { Ingredient } from "./ingredient";
import type { ViewType } from "./navigation";

export interface StepperProps {
  steps: Step[];
  currentStep: number;
}

export interface DropdownOption {
  label: string;
  view: ViewType;
}

export interface MenuItem {
  id: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: any;
  label: string;
  options?: DropdownOption[];
}

export interface SidebarProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
}

export interface IngredientRowProps {
    ingredient: Ingredient;
    isSelected: boolean;
    onSelect: (id: string) => void;
  }
