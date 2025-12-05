import { View } from 'react-native';
import React from 'react';

import { Container, Filter, FlatList, SearchCard } from '@components';
import { constants } from '@utils';

import { useStyles } from './styles';

const Search = () => {
  const styles = useStyles();

  const renderItem = ({ item, index }: any) => {
    return <SearchCard item={item} />;
  };

  return (
    <Container isHome positions={[1, 2, 3]}>
      <View style={styles.wrapper}>
        <View style={styles.filter}>
          {constants.SearchFilterOptions?.map((item, index) => (
            <Filter label={item?.label} Icon={item?.Icon} key={index} />
          ))}
        </View>
        <FlatList
          data={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}
          renderItem={renderItem}
          contentContainerStyle={styles.contentContainerStyle}
        />
      </View>
    </Container>
  );
};

export default Search;
