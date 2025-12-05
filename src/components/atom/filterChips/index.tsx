import React, { memo, useCallback } from 'react';
import { View } from 'react-native';

import { FilterChipsProps, FilterChipItem } from './types';
import { useStyles } from './style';
import { Filter } from '@components';

const deriveKey = (item: FilterChipItem) =>
  (item.key || item.label || '').toString().trim().toLowerCase();

const FilterChips = ({
  data,
  multiSelection = false,
  selectedKey,
  selectedKeys,
  onChange,
  style,
  chipStyle,
}: FilterChipsProps) => {
  const styles = useStyles();

  // Normalize controlled selection into an array for internal logic
  const controlledSelectedKeys: string[] = multiSelection
    ? selectedKeys || []
    : selectedKey
    ? [selectedKey]
    : selectedKeys || []; // Use selectedKeys even in single selection mode

  const handlePress = useCallback(
    (item: FilterChipItem) => {
      const key = deriveKey(item);
      const currentlySelected = controlledSelectedKeys.includes(key);

      let nextSelected: string[];

      if (multiSelection) {
        if (currentlySelected) {
          nextSelected = controlledSelectedKeys.filter(k => k !== key);
        } else {
          nextSelected = [...controlledSelectedKeys, key];
        }
      } else {
        if (currentlySelected) {
          nextSelected = [key]; // Keep the current selection
        } else {
          nextSelected = [key]; // Select the new one
        }
      }

      onChange?.({
        selectedKeys: nextSelected,
        changedKey: key,
        isSelected: !currentlySelected,
      });
    },
    [controlledSelectedKeys, multiSelection, onChange],
  );

  return (
    <View style={[styles.container, style]}>
      {data.map(item => {
        const key = deriveKey(item);
        const isSelected = controlledSelectedKeys.includes(key);

        return (
          <Filter
            key={key}
            label={item.label}
            Icon={item.Icon}
            selected={isSelected} // Make sure to pass selected prop to Filter component
            onPress={() => handlePress(item)}
            style={[
              styles.chipBase,
              isSelected ? styles.selectedChip : styles.unselectedChip,
              chipStyle,
            ]}
          />
        );
      })}
    </View>
  );
};

export default memo(FilterChips);
