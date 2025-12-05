import React, { useState, useMemo, useEffect } from 'react';
import { View, FlatList } from 'react-native';
import { SquareChip, FilterChips, CustomInput } from '@components';
import { useStyles } from './styles';
import { colors } from '@assets';

interface Interest {
  id: number;
  name: string;
  slug: string;
  categoryId: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface Category {
  id: number;
  name: string;
  slug: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  interests: Interest[];
}

interface CategoryComponentProps {
  categoriesData?: Category[]; // New prop for dynamic data
  onCategoryChange?: (category: string) => void;
  onSelectionChange?: (selectedItems: number[]) => void; // Changed to number[] for IDs
  selectedItems?: number[]; // Changed to number[] for IDs
  maxSelection?: number;
}

interface CategoryState {
  selectedCategory: string;
  selectedSquareChips: Set<number>; // Changed to number for IDs
  selectedKeys: string[];
  searchText: string;
}

const CategoryComponent: React.FC<CategoryComponentProps> = ({
  categoriesData = [], // Default to empty array
  onCategoryChange,
  onSelectionChange,
  selectedItems = [],
  maxSelection = 10,
}) => {
  const styles = useStyles();

  // Helper function to generate key from category name
  const generateKey = (categoryName: string) =>
    categoryName.toLowerCase().replace(/\s+/g, '-');

  // Transform categories data to match FilterChips format
  const filterChipsData = useMemo(
    () =>
      categoriesData.map(category => ({
        label: category.name,
        key: generateKey(category.name),
      })),
    [categoriesData],
  );

  // Single state object
  const [state, setState] = useState<CategoryState>({
    selectedCategory: categoriesData[0]?.name || '',
    selectedSquareChips: new Set(selectedItems),
    selectedKeys: [generateKey(categoriesData[0]?.name || '')],
    searchText: '',
  });

  // Update selectedSquareChips when selectedItems prop changes
  useEffect(() => {
    setState(prev => ({
      ...prev,
      selectedSquareChips: new Set(selectedItems),
    }));
  }, [selectedItems]);

  // Update selected category when categoriesData changes
  useEffect(() => {
    if (categoriesData.length > 0 && !state.selectedCategory) {
      setState(prev => ({
        ...prev,
        selectedCategory: categoriesData[0].name,
        selectedKeys: [generateKey(categoriesData[0].name)],
      }));
    }
  }, [categoriesData]);

  // Get current category data based on selected category
  const currentCategoryData = useMemo(() => {
    const selectedCategoryData = categoriesData.find(
      cat => cat.name === state.selectedCategory,
    );

    if (!selectedCategoryData) return [];

    let interests = selectedCategoryData.interests;

    // Filter by search text if provided
    if (state.searchText.trim()) {
      interests = interests.filter(interest =>
        interest.name.toLowerCase().includes(state.searchText.toLowerCase()),
      );
    }

    return interests;
  }, [categoriesData, state.selectedCategory, state.searchText]);

  const handleCategoryChange = ({
    selectedKeys: next,
  }: {
    selectedKeys: string[];
  }) => {
    const selectedKey = next[0];
    const selectedCategoryData = filterChipsData.find(
      cat => cat.key === selectedKey,
    );
    const newCategory =
      selectedCategoryData?.label || categoriesData[0]?.name || '';

    setState(prev => ({
      ...prev,
      selectedKeys: next,
      selectedCategory: newCategory,
      searchText: '', // Clear search when category changes
    }));

    onCategoryChange?.(newCategory);
  };

  const handleSquareChipPress = (interestId: number) => {
    const newSelection = new Set(state.selectedSquareChips);
    const isCurrentlySelected = newSelection.has(interestId);

    if (isCurrentlySelected) {
      // Always allow deselection
      newSelection.delete(interestId);
    } else {
      // Check if we've reached max selection before allowing selection
      if (newSelection.size >= maxSelection) {
        // Don't add new item if max reached
        return;
      }
      newSelection.add(interestId);
    }

    setState(prev => ({
      ...prev,
      selectedSquareChips: newSelection,
    }));

    onSelectionChange?.(Array.from(newSelection));
  };

  const handleSearchChange = (text: string) => {
    setState(prev => ({
      ...prev,
      searchText: text,
    }));
  };

  const renderSquareChip = ({ item }: { item: Interest }) => {
    const isSelected = state.selectedSquareChips.has(item.id);
    const isDisabled =
      !isSelected && state.selectedSquareChips.size >= maxSelection;

    return (
      <SquareChip
        text={item.name}
        isSelected={isSelected}
        onPress={() => handleSquareChipPress(item.id)}
        disabled={isDisabled}
        style={isDisabled ? { opacity: 0.5 } : undefined}
      />
    );
  };

  const renderSearchBar = () => (
    <View style={styles.searchContainer}>
      <CustomInput
        placeholder={`Search ${state.selectedCategory}`}
        value={state.searchText}
        onChangeText={handleSearchChange}
      />
    </View>
  );

  // Don't render if no categories data
  if (!categoriesData.length) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.categoryContainer}>
        <FilterChips
          data={filterChipsData}
          selectedKeys={state.selectedKeys}
          onChange={handleCategoryChange}
        />
      </View>

      {renderSearchBar()}

      <View style={styles.gridContainer}>
        <FlatList
          data={currentCategoryData}
          renderItem={renderSquareChip}
          keyExtractor={item => item.id.toString()}
          numColumns={3}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.gridList}
          columnWrapperStyle={styles.row}
          scrollEnabled={false}
        />
      </View>
    </View>
  );
};

export default CategoryComponent;
