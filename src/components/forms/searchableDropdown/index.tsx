import React, { memo, useCallback, useRef, useState, useEffect } from 'react';
import { View, Dimensions } from 'react-native';
import { AutocompleteDropdown } from 'react-native-autocomplete-dropdown';

import { Text } from '@components';
import { colors, fonts } from '@assets';
import { responsive } from '@utils';

import { useStyles } from './styles';

interface SearchableDropdownProps {
  dataSet?: any[];
  placeholder?: string;
  onSelectItem?: (item: any) => void;
  selectedItem?: any;
  loading?: boolean;
  searchPlaceholder?: string;
  maxHeight?: number;
  disable?: boolean;
  error?: string;
  label?: string;
}

const SearchableDropdown: React.FC<SearchableDropdownProps> = ({
  dataSet = [],
  placeholder = 'Type to search',
  onSelectItem,
  selectedItem,
  loading = false,
  searchPlaceholder = 'Type to search',
  maxHeight,
  disable = false,
  error = '',
  label,
}) => {
  const [suggestionsList, setSuggestionsList] = useState(dataSet.slice(0, 10));
  const [searchText, setSearchText] = useState('');
  const dropdownController = useRef(null);

  const styles = useStyles();
  const searchRef = useRef(null);

  useEffect(() => {
    setSuggestionsList(dataSet.slice(0, 10));
  }, [dataSet]);

  useEffect(() => {
    if (selectedItem && dropdownController.current) {
      const displayText =
        selectedItem.title || selectedItem.label || selectedItem.value || '';
      dropdownController.current?.setInputText(displayText);
    }
  }, [selectedItem]);

  const getSuggestions = useCallback(
    (q: string) => {
      setSearchText(q);
      if (!q) {
        setSuggestionsList(dataSet.slice(0, 10));
        return;
      }

      const filterToken = q.toLowerCase();
      const suggestions = dataSet.filter(item => {
        const searchIn = item.title || item.label || item.value || '';
        return searchIn.toLowerCase().includes(filterToken);
      });
      setSuggestionsList(suggestions);
    },
    [dataSet],
  );

  const onClearPress = useCallback(() => {
    setSearchText('');
    setSuggestionsList(dataSet.slice(0, 10));
    if (onSelectItem) {
      onSelectItem(null);
    }
  }, [dataSet, onSelectItem]);

  const onOpenSuggestionsList = useCallback(
    isOpened => {
      if (isOpened && searchText.length === 0) {
        setSuggestionsList(dataSet.slice(0, 10));
      }
    },
    [searchText, dataSet],
  );

  const handleSelectItem = useCallback(
    item => {
      if (item && onSelectItem) {
        onSelectItem(item);
      }
      if (item && dropdownController.current) {
        const displayText = item.title || item.label || item.value || '';
        dropdownController.current?.setInputText(displayText);
      }
    },
    [onSelectItem],
  );

  return (
    <View>
      <AutocompleteDropdown
        ref={searchRef}
        controller={controller => {
          dropdownController.current = controller;
        }}
        dataSet={suggestionsList}
        onChangeText={getSuggestions}
        onSelectItem={handleSelectItem}
        debounce={300}
        suggestionsListMaxHeight={
          maxHeight || Dimensions.get('window').height * 0.4
        }
        onClear={onClearPress}
        onOpenSuggestionsList={onOpenSuggestionsList}
        loading={loading}
        editable={!disable}
        textInputProps={{
          placeholder: searchPlaceholder,
          autoCorrect: false,
          autoCapitalize: 'none',
          placeholderTextColor: colors.gray9A,
          editable: !disable,
          style: {
            fontFamily: fonts.regular,
            fontSize: responsive.height(1.8),
            color: colors.white,
          },
        }}
        inputContainerStyle={[
          styles.suggestionContainer,
          {
            borderColor: error
              ? colors.red
              : styles.suggestionContainer.borderColor,
          },
        ]}
        suggestionsListContainerStyle={{
          backgroundColor: colors.darkBlue,
        }}
        containerStyle={{ flexGrow: 1, flexShrink: 1 }}
        renderItem={item => (
          <Text
            label={item.title || item.label || item.value}
            style={styles.items}
          />
        )}
        inputHeight={50}
        showChevron={true}
        closeOnBlur={true}
      />

      <Text label={error} style={styles.errorText} medium />
    </View>
  );
};

export default memo(SearchableDropdown);
