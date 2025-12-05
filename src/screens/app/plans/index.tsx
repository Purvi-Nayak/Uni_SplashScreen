import React from 'react';
import { Container, Text } from '@components';
import { useStyles } from './styles';
import { View } from 'react-native';

const Plans = () => {
  const styles = useStyles();

  return (
    <Container positions={[1, 2, 3]}>
      <View style={styles.container}>
        <Text label="Plans Screen" style={styles.title} />
      </View>
    </Container>
  );
};

export default Plans;
