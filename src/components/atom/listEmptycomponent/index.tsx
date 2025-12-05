import React, { ReactElement, memo } from 'react';
import { View, ViewStyle } from 'react-native';

import { Text } from '@components';
import { strings } from '@assets';

import useStyles from './styles';

type ListEmptyComponentProps = {
  message?: string;
  style?: ViewStyle;
};

const ListEmptyComponent = ({
  message,
  style,
}: ListEmptyComponentProps): ReactElement => {
  const styles = useStyles();

  return (
    <View style={[styles.wrapper, style]}>
      <Text label={message || strings.noDatafound} />
    </View>
  );
};

export default memo(ListEmptyComponent);
