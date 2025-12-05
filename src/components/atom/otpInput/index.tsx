import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { colors } from '@assets';

interface OTPInputProps {
  length: number;
  value: string[];
  onChange: (value: string[]) => void;
  style?: ViewStyle;
}

const OTPInput: React.FC<OTPInputProps> = ({
  length,
  value,
  onChange,
  style,
}) => {
  const handleDigitPress = (index: number, digit: string) => {
    const newValue = [...value];
    newValue[index] = digit;
    onChange(newValue);
  };

  return (
    <View style={[styles.container, style]}>
      {Array.from({ length }, (_, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.digitContainer, value[index] && styles.filledDigit]}
          onPress={() => {
            // In a real implementation, you'd handle keyboard input
            // This is just for the UI demonstration
          }}
        >
          <Text style={styles.digitText}>{value[index] || ''}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  digitContainer: {
    width: 50,
    height: 50,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.darkGray,
    backgroundColor: colors.darkBlue,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filledDigit: {
    borderColor: colors.secondary,
    backgroundColor: colors.secondary + '20',
  },
  digitText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '600',
  },
});

export default OTPInput;
