import React, { useMemo } from 'react';
import { Pressable, TouchableOpacity, View } from 'react-native';
import {
  AppBottomSheet,
  Button,
  Container,
  CustomGlow,
  CustomInput,
  CustomMarker,
  FilterChips,
  HomeCard,
} from '@components';
import MapView, { Marker } from 'react-native-maps';
import { colors, Icon } from '@assets';
import { constants, responsive } from '@utils';
import { useStyles } from './styles';
import { useHome } from './useHome';

const { width } = responsive;

const Home = () => {
  const styles = useStyles();
  const {
    mapRef,
    bottomSheetRef,
    states,
    handleMarkerPress,
    navigateToSearch,
    // onRegionChangeComplete,
    zoomIn,
    zoomOut,
  } = useHome();

  const categories = [
    { label: 'Nightlife', Icon: Icon.BellIcon },
    { label: 'Foodie', Icon: Icon.BellIcon },
    { label: 'Vibey' },
    { label: 'Music', Icon: Icon.BellIcon },
    { label: 'Sports', Icon: Icon.BellIcon },
    { label: 'News', Icon: Icon.BellIcon },
    { label: 'Outdoorsy', Icon: Icon.BellIcon },
    { label: 'Tourist', Icon: Icon.BellIcon },
  ];

  const avatars = [
    {
      id: 1,
      uri: 'https://randomuser.me/api/portraits/women/44.jpg',
      name: 'Alice',
    },
    {
      id: 2,
      uri: 'https://randomuser.me/api/portraits/men/32.jpg',
      name: 'Brian',
    },
    {
      id: 3,
      uri: 'https://randomuser.me/api/portraits/men/58.jpg',
      name: 'Carlos',
    },
    {
      id: 4,
      uri: 'https://randomuser.me/api/portraits/women/68.jpg',
      name: 'Diana',
    },
    {
      id: 5,
      uri: 'https://randomuser.me/api/portraits/men/81.jpg',
      name: 'Evan',
    },
    {
      id: 6,
      uri: 'https://randomuser.me/api/portraits/men/11.jpg',
      name: 'Frank',
    },
  ];

  const markerData = useMemo(
    () => [
      {
        id: '1',
        coordinate: { latitude: 23.0249769, longitude: 72.5045738 },
        color: 'blue',
        size: 22,
        image: 'https://randomuser.me/api/portraits/women/68.jpg',
      },
      {
        id: '2',
        coordinate: { latitude: 23.0584718, longitude: 72.466151 },
        color: 'red',
        size: 22,
        image: 'https://randomuser.me/api/portraits/women/68.jpg',
      },
      {
        id: '3',
        coordinate: { latitude: 23.0487758, longitude: 72.48615 },
        color: 'pink',
        size: 22,
        image: 'https://randomuser.me/api/portraits/women/68.jpg',
      },
      {
        id: '4',
        coordinate: { latitude: 23.0584411, longitude: 72.527101 },
        color: 'green',
        size: 22,
        image: 'https://randomuser.me/api/portraits/women/68.jpg',
      },
      {
        id: '5',
        coordinate: { latitude: 23.0584728, longitude: 72.496557 },
        color: 'yellow',
        size: 22,
        image: 'https://randomuser.me/api/portraits/women/68.jpg',
      },
      {
        id: '6',
        coordinate: { latitude: 23.057471, longitude: 72.456567 },
        color: 'purple',
        size: 22,
        image: 'https://randomuser.me/api/portraits/women/68.jpg',
      },
    ],
    [],
  );

  const renderMarker = (item: {
    id: React.Key | null | undefined;
    coordinate: { latitude: number; longitude: number };
    color: string;
    size: number;
    image: unknown;
  }) => (
    <Marker
      style={styles.marker}
      key={item.id}
      coordinate={item.coordinate}
      flat={true}
      zIndex={100}
      onPress={() => handleMarkerPress(item.color, item.coordinate)}
    >
      <CustomMarker
        size={item.size}
        imageSource={item.image}
        color={item.color}
      />
    </Marker>
  );

  return (
    <Container>
      <View style={styles.inputContainer}>
        <CustomGlow color={colors.glow} glow="low" direction="all">
          <Pressable onPress={navigateToSearch}>
            <CustomInput
              containerStyle={styles.customInput}
              focusOnAiIcon
              onPress={navigateToSearch}
            />
          </Pressable>
        </CustomGlow>
        <Button
          onPress={() => console.log('Button Pressed')}
          label="Discover"
          style={styles.searchButton}
        />
      </View>

      {/* Wrap map and buttons together */}
      <View style={styles.mapWrapper}>
        <MapView
          ref={mapRef}
          zoomEnabled={true}
          style={styles.mapView}
          initialRegion={constants.AHMEDABAD_COORDS}
          customMapStyle={constants.mapCustomStylingJSON}
          showsMyLocationButton={false}
          showsCompass={true}
          rotateEnabled={true}
          pitchEnabled={false}
          scrollEnabled={true}
          toolbarEnabled={false}
          moveOnMarkerPress={false}
          loadingEnabled={true}
          loadingIndicatorColor={colors.secondary}
          maxZoomLevel={16}
          minZoomLevel={11}
          userInterfaceStyle="dark" // ios google map dark mode
        >
          {markerData.map(renderMarker)}
        </MapView>

        <TouchableOpacity style={styles.plusIcon} onPress={zoomIn}>
          <Icon.PlusIcon
            width={width(3)}
            height={width(3)}
            color={colors.black}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.minusIcon} onPress={zoomOut}>
          <Icon.MinusIcon
            width={width(3)}
            height={width(3)}
            color={colors.black}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.vibeIcon}>
          <Icon.VibeIcon
            width={width(3)}
            height={width(3)}
            color={colors.black}
          />
        </TouchableOpacity>
      </View>

      <AppBottomSheet ref={bottomSheetRef} height={['15%', '95%']}>
        <Container header={false} positions={[2, 3]}>
          <View style={styles.bottomSheetContainer}>
            <FilterChips
              data={categories}
              multiSelection
              selectedKeys={states.selectedKeys}
              onChange={({ selectedKeys: next }) =>
                states.setSelectedKeys(next)
              }
            />
            <HomeCard
              title="Spring Concert"
              dateTime="March 09, 2025 (9:00 PM - 1:00 AM)"
              location="Student Center (123 KM, ABC)"
              avatars={avatars}
            />
          </View>
        </Container>
      </AppBottomSheet>
    </Container>
  );
};

export default Home;
