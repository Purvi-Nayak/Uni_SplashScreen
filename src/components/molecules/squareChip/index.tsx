import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Text } from '@components';
import { useStyles } from './styles';
import { responsive } from '@utils';

interface SquareChipProps {
  text: string;
  icon?: string;
  isSelected?: boolean;
  onPress?: () => void;
  disabled?: boolean;
}

const MyComponent = ({ text }: { text: string }) => {
  let parts: string[] = [];

  const firstSpaceIndex = text.indexOf(' ');
  if (firstSpaceIndex !== -1) {
    parts = [text.slice(0, firstSpaceIndex), text.slice(firstSpaceIndex + 1)];
  } else {
    parts = [text]; // no spaces found
  }
  return (
    <>
      {parts.map((part, index) => (
        <Text
          key={index}
          label={part.trim()}
          style={{
            textAlign: 'center',
            fontSize: responsive.height(1.5),
            marginTop: responsive.height(0.5),
          }}
        />
      ))}
    </>
  );
};

const SquareChip: React.FC<SquareChipProps> = ({
  text,
  isSelected = false,
  onPress,
  disabled = false,
}) => {
  const styles = useStyles();

  return (
    <TouchableOpacity
      style={[styles.container, isSelected && styles.selectedContainer]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <MyComponent text={text} />
    </TouchableOpacity>
  );
};

export default SquareChip;
