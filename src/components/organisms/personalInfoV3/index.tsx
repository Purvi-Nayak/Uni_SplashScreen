import { View } from 'react-native';
import React, { memo } from 'react';

import { InterestsInfo } from '@components';

import { useStyles } from './styles';

export interface SelectedItem {
  id: number;
  name: string;
  type: 'parent' | 'subcategory';
  parentId?: number;
}

interface PersonalInfoV3Props {
  onSelectionChange?: (selections: SelectedItem[]) => void;
  onBack?: () => void;
}

const PersonalInfoV3 = ({ onSelectionChange, onBack }: PersonalInfoV3Props) => {
  const styles = useStyles();

  return (
    <View style={styles.container}>
      <InterestsInfo
        onSelectionChange={onSelectionChange}
        maxSelections={10}
        onBack={onBack}
        showNavigationButtons={false}
      />
    </View>
  );
};

export default memo(PersonalInfoV3);
