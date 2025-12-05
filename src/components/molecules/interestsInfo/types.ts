export interface Subcategory {
  id: number;
  name: string;
}

export interface ParentCategory {
  id: number;
  name: string;
  subcategories: Subcategory[];
}

export interface SelectedItem {
  id: number;
  name: string;
  type: 'parent' | 'subcategory';
  parentId?: number;
}

export interface InterestsInfoProps {
  onSelectionChange?: (selections: SelectedItem[]) => void;
  maxSelections?: number;
  onBack?: () => void;
  showNavigationButtons?: boolean;
  onParentCategorySelect?: () => void;
  currentSelections?: SelectedItem[];
  onNext?: () => void;
}

export interface InterestItemProps {
  item: ParentCategory | Subcategory;
  isSelected: boolean;
  onPress: () => void;
  style?: any;
}

export interface SubcategoryGroupProps {
  parentCategory: ParentCategory;
  selectedSubcategories: SelectedItem[];
  onSubcategoryPress: (subcategory: Subcategory, parentId: number) => void;
}
