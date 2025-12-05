import { View } from 'react-native';
import React from 'react';

import {
  Container,
  Filter,
  FlatList,
  SearchCard,
  CustomInput,
  Text,
} from '@components';
import { constants } from '@utils';
import { colors } from '@assets';

import { useStyles } from './styles';
import { useSearch } from './useSearch';

const SearchTutorial = () => {
  const styles = useStyles();
  const {
    searchQuery,
    setSearchQuery,
    selectedCategories,
    searchResults,
    performSearch,
  } = useSearch();

  const renderItem = ({ item, index }: any) => {
    return <SearchCard item={item} />;
  };

  return (
    <Container isHome positions={[1, 2, 3]}>
      <View style={styles.wrapper}>
        {/* Show search query at top */}
        <View style={styles.searchHeader}>
          <CustomInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search for events..."
            containerStyle={styles.searchInput}
          />
          <Text
            label={`Results for "${searchQuery}"`}
            style={styles.resultsText}
          />
        </View>

        <View style={styles.filter}>
          {constants.SearchFilterOptions?.map((item, index) => (
            <Filter
              label={item?.label}
              Icon={item?.Icon}
              key={index}
              selected={selectedCategories.includes(item?.label)}
            />
          ))}
        </View>

        <FlatList
          data={
            searchResults.length > 0
              ? searchResults
              : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
          }
          renderItem={renderItem}
          contentContainerStyle={styles.contentContainerStyle}
        />
      </View>
    </Container>
  );
};

export default SearchTutorial;
