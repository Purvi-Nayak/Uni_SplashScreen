import React, { memo } from 'react';
import { View } from 'react-native';
import { Dropdown as CustomDropdown } from 'react-native-element-dropdown';

import { Text } from '@components';

import { useStyles } from './styles';
import { DropdownProps } from './types';
import { colors } from '@assets';

const Dropdown = ({
  renderItem,
  data,
  placeholder,
  value,
  onChange,
  topLabel,
  viewStyle,
  position = 'bottom',
  error = '',
  search = false,
  disable = false,
  onFocus,
}: DropdownProps) => {
  const styles = useStyles();

  return (
    <View style={viewStyle}>
      {topLabel && <Text medium label={topLabel} style={styles.topLabel} />}

      <CustomDropdown
        activeColor={colors.navyBlue}
        containerStyle={styles.dropdownContainer}
        itemTextStyle={styles.dropdownTextStyle}
        renderItem={renderItem}
        dropdownPosition={position}
        style={[
          styles.dropdown,
          { borderColor: error ? colors.red : colors.skyBlueOpacity5 },
        ]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        iconStyle={styles.iconStyle}
        data={data}
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disable={disable || data?.length <= 0}
        search={search}
        onFocus={onFocus}
      />
      <Text label={error} style={styles.error} medium />
    </View>
  );
};

export default memo(Dropdown);
