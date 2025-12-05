import { ListEmptyComponentDefault } from '@components';
import React, { Ref, forwardRef, memo } from 'react';
import { FlatList, FlatListProps } from 'react-native';

interface ListProps extends FlatListProps<any> {}

const List = forwardRef(
  (
    { initialNumToRender, ListEmptyComponent, ...rest }: ListProps,
    ref: Ref<any>,
  ) => {
    return (
      <FlatList
        {...rest}
        ref={ref}
        keyExtractor={(_, index) => index.toString()}
        initialNumToRender={initialNumToRender ? initialNumToRender : 10}
        maxToRenderPerBatch={20}
        windowSize={5}
        removeClippedSubviews={true}
        onScrollToIndexFailed={info => {
          const wait = new Promise(resolve => setTimeout(resolve, 500));
          wait.then(() => {
            ref?.current?.scrollToIndex({ index: info.index, animated: true });
          });
        }}
        ListEmptyComponent={
          ListEmptyComponent ? (
            ListEmptyComponent
          ) : (
            <ListEmptyComponentDefault />
          )
        }
      />
    );
  },
);

export default memo(List);
