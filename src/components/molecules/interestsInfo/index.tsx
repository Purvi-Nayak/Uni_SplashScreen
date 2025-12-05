import { View, Pressable } from 'react-native';

import React, { useState, useCallback } from 'react';

import { Text, Filter, FlatList, Interest, Button } from '@components';
import { TitleDesc } from '@components';

import { useStyles } from './styles';
import { PARENT_CATEGORIES } from './data';
import {
  InterestsInfoProps,
  SelectedItem,
  ParentCategory,
  InterestItemProps,
} from './types';
import { colors } from '@assets';

// Interest Item Component (using Filter for consistent styling)
const InterestItem: React.FC<InterestItemProps> = ({
  item,
  isSelected,
  onPress,
}) => {
  const styles = useStyles();

  const combinedStyle = [isSelected ? styles.selectedItem : styles.item].reduce(
    (acc, curr) => ({ ...acc, ...curr }),
    {},
  );

  // return <Filter label={item?.name} onPress={onPress} style={combinedStyle} />;
  return (
    <Interest label={item?.name} onPress={onPress} style={combinedStyle} />
  );
};

const InterestsInfo: React.FC<InterestsInfoProps> = ({
  onSelectionChange,
  maxSelections = 10,
  onBack,
  showNavigationButtons = true,
  onParentCategorySelect,
  currentSelections = [],
  onNext,
}) => {
  const [selectedItems, setSelectedItems] =
    useState<SelectedItem[]>(currentSelections);

  const styles = useStyles();

  // Sync with external state when currentSelections changes
  React.useEffect(() => {
    if (
      currentSelections &&
      JSON.stringify(currentSelections) !== JSON.stringify(selectedItems)
    ) {
      setSelectedItems(currentSelections);
    }
  }, [currentSelections]);

  // Get parent categories from selectedItems instead of separate state
  const selectedParentCategories = selectedItems.filter(
    item => item?.type === 'parent',
  );
  const selectedParentCategoryObjects = selectedParentCategories
    ?.map?.(item => PARENT_CATEGORIES?.find?.(cat => cat?.id === item?.id))
    ?.filter(Boolean) as ParentCategory[];

  // Get selection counts - only count parent categories for parent limit
  const parentSelectionCount = selectedParentCategories?.length;
  const isParentMaxReached = parentSelectionCount >= maxSelections;

  // Handle parent category selection - allow multiple selections without navigation
  const handleParentCategoryPress = useCallback(
    (category: ParentCategory) => {
      const isSelected = selectedParentCategories?.some?.(
        item => item?.id === category?.id,
      );

      if (isSelected) {
        const newSelectedItems = selectedItems?.filter?.(
          item =>
            !(item?.type === 'parent' && item?.id === category?.id) &&
            !(item?.type === 'subcategory' && item?.parentId === category?.id),
        );

        setSelectedItems(newSelectedItems);
        onSelectionChange?.(newSelectedItems);
      } else {
        if (isParentMaxReached) {
          console.log('⚠️ Maximum parent categories reached');
          return;
        }

        const newSelectedItems = [
          ...selectedItems,
          {
            id: category?.id,
            name: category?.name,
            type: 'parent' as const,
          },
        ];

        setSelectedItems(newSelectedItems);
        onSelectionChange?.(newSelectedItems);
      }
    },
    [
      selectedParentCategories,
      selectedItems,
      isParentMaxReached,
      maxSelections,
      onSelectionChange,
    ],
  );

  const handleContinue = useCallback(() => {
    if (selectedParentCategoryObjects.length > 0) {
      onParentCategorySelect?.();
    }
  }, [selectedParentCategoryObjects, onParentCategorySelect]);

  const handleReselect = useCallback(() => {
    setSelectedItems([]);
    onSelectionChange?.([]);
  }, [onSelectionChange]);

  return (
    <View style={styles.container}>
      <TitleDesc
        title="Choose Your Interests"
        desc="Pick up to 10 categories you love. This helps personalize your feed."
      />

      <Text
        label="Pick up to 10 interests"
        style={{
          ...styles.selectionCounterText,
          ...(isParentMaxReached ? styles.maxReachedText : {}),
        }}
      />

      <View style={styles.categoriesContainer}>
        {PARENT_CATEGORIES?.map?.(category => {
          const isSelected = selectedParentCategories?.some?.(
            item => item?.id === category?.id,
          );

          return (
            <InterestItem
              key={category?.id}
              item={category}
              isSelected={isSelected}
              onPress={() => handleParentCategoryPress(category)}
            />
          );
        })}
      </View>

      {/* Single Next Button for Stepper Integration */}
      {!showNavigationButtons && selectedParentCategoryObjects?.length > 0 && (
        <Button
          colors={[colors.blue01, colors.blue02]}
          angle={1}
          label="Next"
          onPress={() => {
            if (selectedParentCategoryObjects.length > 0) {
              onParentCategorySelect?.();
              onNext?.();
            }
          }}
        />
      )}

      {/* Navigation Buttons (only when showNavigationButtons is true) */}
      {showNavigationButtons && (
        <View style={styles.navigationContainer}>
          <Pressable
            style={[styles.navigationButton, styles.backButton]}
            onPress={onBack}
          >
            <Text
              label="Back"
              style={{
                ...styles.buttonText,
                ...styles.backButtonText,
              }}
            />
          </Pressable>

          <Pressable
            style={[styles.navigationButton, styles.reselectButton]}
            onPress={handleReselect}
          >
            <Text
              label="Reselect"
              style={{
                ...styles.buttonText,
                ...styles.reselectButtonText,
              }}
            />
          </Pressable>

          {selectedParentCategoryObjects?.length > 0 && (
            <Pressable
              style={[styles.navigationButton, styles.continueButton]}
              onPress={handleContinue}
            >
              <Text
                label="Continue"
                style={{
                  ...styles.buttonText,
                  ...styles.continueButtonText,
                }}
              />
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
};

export default InterestsInfo;
