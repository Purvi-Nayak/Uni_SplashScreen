import { View } from 'react-native';
import React, { memo } from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useSelector } from 'react-redux';

import { Header, ImageContainer, StatusBar } from '@components';

import { ContainerProps } from './types';
import { useStyles } from './styles';
import { RootState } from '@store';

const Container = ({
  isHome = false,
  children,
  title,
  keyboardAware = false,
  absolute,
  positions = [],
  header = true,
}: ContainerProps) => {
  const styles = useStyles();

  const { useGradient } = useSelector((state: RootState) => state.theme);

  const Wrapper = useGradient ? ImageContainer : View;

  return (
    <Wrapper style={styles.wrapper} positions={useGradient ? positions : []}>
      <StatusBar absolute={absolute} />
      {header && <Header title={title} absolute={absolute} isHome={isHome} />}
      <>
        {keyboardAware ? (
          <KeyboardAwareScrollView
            contentContainerStyle={styles.keyboardAwareContainer}
          >
            {children}
          </KeyboardAwareScrollView>
        ) : (
          children
        )}
      </>
    </Wrapper>
  );
};

export default memo(Container);
