import React, { useMemo } from 'react';
import { Pressable, TouchableOpacity, View, ScrollView } from 'react-native';
import {
  AppBottomSheet,
  Button,
  Container,
  CustomGlow,
  CustomInput,
  CustomMarker,
  FilterChips,
  HomeCard,
  FlatList,
  GradientModal,
} from '@components';
import MapView, { Marker } from 'react-native-maps';
import { colors, Icon } from '@assets';
import { constants, responsive } from '@utils';
import { useStyles } from './styles';
import { useHome } from './useHome';

const { width } = responsive;

const HomeTutorial = () => {
  const styles = useStyles();
  const {
    mapRef,
    bottomSheetRef,
    states,
    handleMarkerPress,
    navigateToSearch,
    handleDiscover,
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

  // Add card data array
  const cardData = [
    {
      id: 1,
      title: 'Spring Concert',
      dateTime: 'March 09, 2025 (9:00 PM - 1:00 AM)',
      location: 'Student Center (123 KM, ABC)',
      avatars: avatars,
    },
    {
      id: 2,
      title: 'Summer Festival',
      dateTime: 'March 15, 2025 (7:00 PM - 11:00 PM)',
      location: 'City Park (89 KM, XYZ)',
      avatars: avatars,
    },
    {
      id: 3,
      title: 'Art Exhibition',
      dateTime: 'March 20, 2025 (10:00 AM - 6:00 PM)',
      location: 'Gallery Hall (45 KM, DEF)',
      avatars: avatars,
    },
  ];

  // Render item for horizontal list
  const renderCardItem = ({ item, index }: any) => (
    <HomeCard
      title={item.title}
      dateTime={item.dateTime}
      location={item.location}
      avatars={item.avatars}
    />
  );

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
        {/* Anchor wrapper with ref so GradientModal can measure */}
        <View ref={states.searchInputRef} collapsable={false}>
          <CustomGlow color={colors.glow} glow="low" direction="all">
            <CustomInput
              containerStyle={styles.customInput}
              focusOnAiIcon
              value={states.searchInput}
              onChangeText={states.setSearchInput}
              placeholder="Search for events..."
              onPress={navigateToSearch}
            />
          </CustomGlow>
        </View>
        <Button
          onPress={handleDiscover}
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
            <FlatList
              data={cardData}
              renderItem={renderCardItem}
              keyExtractor={item => item.id.toString()}
              horizontal
              // showsHorizontalScrollIndicator={false}
              ItemSeparatorComponent={() => (
                <View style={{ width: width(4) }} />
              )}
            />
          </View>
        </Container>
      </AppBottomSheet>
      <GradientModal
        visible={states.showSearchTutorial}
        onClose={() => states.setShowSearchTutorial(false)}
        textRef={states.searchInputRef}
        title="Whatever you need, just type it here."
        descriptions={[
          'Think of this search as your shortcut to everything you need.',
          'From restaurants and events to tutorials and inspiration —',
          'Simply start typing what’s on your mind, and discover it instantly.',
        ]}
        placement="auto" // NEW: auto | above | below
        verticalOffset={8} // optional fine‑tuning
      />
    </Container>
  );
};

export default HomeTutorial;
