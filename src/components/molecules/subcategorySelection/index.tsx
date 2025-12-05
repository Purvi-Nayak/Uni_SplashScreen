import { View, Pressable } from 'react-native';
import React, { useCallback } from 'react';

import { Text, Filter, Button } from '@components';
import { TitleDesc } from '@components';
import { colors } from '@assets';

import { Subcategory, SelectedItem } from '../interestsInfo/types';
import { PARENT_CATEGORIES } from '../interestsInfo/data';
import useStyles from './styles';

interface SubcategorySelectionProps {
  parentCategory: any; // We'll get the category info from the data
  selectedItems: SelectedItem[];
  onSelectionChange: (selections: SelectedItem[]) => void;
  onBack: () => void;
  onNext: () => void;
  maxSelections: number;
  currentIndex: number;
  totalCategories: number;
}

const SubcategorySelection: React.FC<SubcategorySelectionProps> = ({
  parentCategory,
  selectedItems,
  onSelectionChange,
  onNext,
  maxSelections,
  currentIndex,
  totalCategories,
}) => {
  const styles = useStyles();

  // Get the full parent category data with subcategories
  const fullParentCategory = PARENT_CATEGORIES?.find?.(
    cat => cat?.id === parentCategory?.id,
  );

  if (!fullParentCategory) {
    console.error('Parent category not found:', parentCategory);
    return null;
  }

  // Get current selections for this parent category
  const currentSubcategorySelections = selectedItems?.filter?.(
    item =>
      item?.type === 'subcategory' && item?.parentId === fullParentCategory?.id,
  );

  // For subcategory limit, only count selections within this specific parent category
  const subcategorySelectionCount = currentSubcategorySelections.length;
  const isSubcategoryMaxReached = subcategorySelectionCount >= maxSelections;

  // Handle subcategory selection - allow multiple selections
  const handleSubcategoryPress = useCallback(
    (subcategory: Subcategory) => {
      const existingIndex = selectedItems?.findIndex?.(
        item =>
          item?.id === subcategory?.id &&
          item?.parentId === fullParentCategory?.id &&
          item?.type === 'subcategory',
      );

      if (existingIndex !== -1) {
        // Remove subcategory
        const newSelectedItems = selectedItems.filter(
          (_, index) => index !== existingIndex,
        );
        onSelectionChange(newSelectedItems);
      } else {
        // Check if adding subcategory would exceed limit for this parent category
        if (isSubcategoryMaxReached) {
          console.log(
            `⚠️ Maximum subcategories reached for ${fullParentCategory.name} (${maxSelections})`,
          );
          return;
        }

        // Add subcategory
        const newSelectedItems = [
          ...selectedItems,
          {
            id: subcategory.id,
            name: subcategory.name,
            type: 'subcategory' as const,
            parentId: fullParentCategory.id,
            parentName: fullParentCategory.name,
          },
        ];

        onSelectionChange(newSelectedItems);
      }
    },
    [
      selectedItems,
      fullParentCategory,
      isSubcategoryMaxReached,
      maxSelections,
      onSelectionChange,
    ],
  );

  const isLastCategory = currentIndex >= totalCategories - 1;

  return (
    <View style={styles.container}>
      <TitleDesc
        title={`Select ${fullParentCategory.name} Interests`}
        desc={`Choose specific ${fullParentCategory.name.toLowerCase()} activities that interest you. You can select up to ${maxSelections} items from this category. (${
          currentIndex + 1
        } of ${totalCategories})`}
      />

      <View style={styles.selectionCounter}>
        <Text
          label={`${subcategorySelectionCount}/${maxSelections} selected from ${
            fullParentCategory.name
          }${isSubcategoryMaxReached ? ' (Max reached)' : ''}`}
          style={{
            ...styles.selectionCounterText,
            ...(isSubcategoryMaxReached ? styles.maxReachedText : {}),
          }}
        />
      </View>

      <View style={styles.subcategoryGrid}>
        {fullParentCategory.subcategories.map((subcategory: Subcategory) => {
          const isSelected = currentSubcategorySelections.some(
            item => item.id === subcategory.id,
          );

          const combinedStyle = [
            isSelected ? styles.selectedItem : styles.item,
          ].reduce((acc, curr) => ({ ...acc, ...curr }), {});

          return (
            <Filter
              key={subcategory.id}
              label={subcategory.name}
              onPress={() => handleSubcategoryPress(subcategory)}
              style={combinedStyle}
            />
          );
        })}
      </View>

      <Button
        colors={[colors.blue01, colors.blue02]}
        angle={1}
        label={isLastCategory ? 'Finish' : 'Next'}
        onPress={() => {
          onNext();
        }}
      />
    </View>
  );
};

export default SubcategorySelection;
