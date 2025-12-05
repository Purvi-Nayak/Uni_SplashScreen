import React, { memo, useRef, useState } from 'react';
import {
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import DatePicker from 'react-native-date-picker';

import { colors, Icon } from '@assets';
import { Button, GradientView, Text } from '@components';

import { helpers, responsive } from '@utils';
import { DOBPickerProps } from './types';
import useStyles from './styles';

const DOBPicker = ({
  date,
  error = '',
  setDate,
  label = '',
  setError,
}: DOBPickerProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [dropdownTop, setDropdownTop] = useState(0);

  const { activeOpacity } = helpers;

  const styles = useStyles();
  const { height } = responsive;
  const ref = useRef<TouchableOpacity>();

  const openDropdown = (): void => {
    ref.current.measure((_fx, _fy, _w, h, _px, py) => {
      setDropdownTop(py + h);
    });
    setIsOpen(true);
  };

  const toggleHandler = () => {
    isOpen ? setIsOpen(false) : openDropdown();
  };

  const clearHandler = () => {
    setIsOpen(false);
  };

  const renderDropdown = () => {
    const onDateChange = (date: Date) => {
      setDate && setDate(date);
      setError && setError('');
    };
    return (
      <Modal visible={isOpen} transparent animationType="none">
        <TouchableWithoutFeedback onPress={toggleHandler}>
          <View style={styles.overlay}></View>
        </TouchableWithoutFeedback>
        <View style={[styles.list, { top: dropdownTop }]}>
          <Text medium label={'Date of Birth'} style={styles.selectDate} />
          <DatePicker
            date={date || new Date()}
            onDateChange={onDateChange}
            mode="date"
            style={styles.datePicker}
            maximumDate={new Date()}
            dividerColor={colors.lightGray}
            theme={'dark'}
            fadeToColor={colors.primary}
          />
          <Button
            label={'Confirm'}
            style={styles.button}
            onPress={toggleHandler}
          />
        </View>
      </Modal>
    );
  };

  const isValidDate: boolean = false;
  const DynamicBorder = isValidDate ? GradientView : View;

  return (
    <View>
      <TouchableOpacity
        ref={ref}
        activeOpacity={activeOpacity}
        onPress={toggleHandler}
      >
        <DynamicBorder
          style={
            isValidDate
              ? styles.validWrapper
              : [
                  styles.wrapper,
                  isOpen && styles.openWrapper,
                  { outlineColor: error ? colors.red : colors.skyBlueOpacity5 },
                ]
          }
        >
          <View style={styles.input}>
            <Text
              label={date ? helpers.dateFormatter(date) : 'dd-mm-yyyy'}
              color={isOpen || isValidDate ? colors.gray54 : colors.white}
            />
            <View style={styles.iconsWrapper}>
              {isValidDate && (
                <TouchableOpacity
                  style={styles.closeWrapper}
                  onPress={clearHandler}
                >
                  <Icon.CloseCircle height={height(2)} width={height(2)} />
                </TouchableOpacity>
              )}
              <Icon.CalendarOutlined height={height(2)} width={height(2)} />
            </View>
          </View>
        </DynamicBorder>
      </TouchableOpacity>
      {renderDropdown()}

      <Text label={error} style={styles.error} color={colors.red} medium />
    </View>
  );
};

export default memo(DOBPicker);
