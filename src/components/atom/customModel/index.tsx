import React from 'react';
import { Modal, View, TouchableOpacity } from 'react-native';
import { useStyles } from './styles';
import { Icon } from '@assets';
import { BlurView } from '@react-native-community/blur';

type CustomModalProps = {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

const CustomModal: React.FC<CustomModalProps> = ({
  visible,
  onClose,
  children,
}) => {
  const styles = useStyles();
  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      onRequestClose={onClose}
    >
      <BlurView style={styles.blurView} blurType="dark" blurAmount={10}>
        <View style={styles.modalContainer}>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Icon.crossIcon />
          </TouchableOpacity>
          {children}
        </View>
      </BlurView>
    </Modal>
  );
};

export default CustomModal;
