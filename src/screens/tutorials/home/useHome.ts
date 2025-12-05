import { useCallback, useRef, useState } from 'react';
import MapView, { LatLng, Region } from 'react-native-maps';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { routes } from '@utils';
import { View } from 'react-native';

const MIN_ZOOM = 11;
const MAX_ZOOM = 16;

const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, n));

// Helpers to approximate zoom <-> delta when zoom is not available (Apple maps, some providers)
const zoomFromLngDelta = (lngDelta: number) => Math.log2(360 / lngDelta);
const lngDeltaFromZoom = (zoom: number) => 360 / Math.pow(2, zoom);

export const useHome = () => {
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const mapRef = useRef<MapView>(null);
  const navigation = useNavigation<NavigationProp<any, any>>();
  const [selectedMarkerColor, setSelectedMarkerColor] = useState<string>('');
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [searchInput, setSearchInput] = useState<string>('');
  const [showSearchTutorial, setShowSearchTutorial] = useState<boolean>(true);
  const searchInputRef = useRef<View>(null);

  const states = {
    selectedMarkerColor,
    selectedKeys,
    setSelectedKeys,
    searchInput,
    setSearchInput,
    showSearchTutorial,
    setShowSearchTutorial,
    searchInputRef,
  };

  // Track the latest region to fallback when camera.zoom is not available
  const regionRef = useRef<Region | null>(null);

  const onRegionChangeComplete = useCallback((r: Region) => {
    regionRef.current = r;
  }, []);

  const animateToCoordinate = useCallback(
    (coordinate: LatLng, duration = 600) => {
      mapRef.current?.animateToRegion(
        {
          latitude: coordinate.latitude,
          longitude: coordinate.longitude,
          latitudeDelta: regionRef.current?.latitudeDelta ?? 0.02,
          longitudeDelta: regionRef.current?.longitudeDelta ?? 0.02,
        },
        duration,
      );
    },
    [],
  );

  // const handleMarkerPress = useCallback(
  //   (markerColor: string, coordinate: LatLng) => {
  //     setSelectedMarkerColor(markerColor);
  //     animateToCoordinate(coordinate, 500);
  //     setTimeout(() => bottomSheetRef.current?.expand(), 350);
  //   },
  //   [animateToCoordinate],
  // );

  // Core zoom function with limits and robust fallbacks

  const handleMarkerPress = () => {
    navigation.navigate(routes.app.homeDetails);
  };

  const navigateToSearch = () => {
    navigation.navigate(routes.app.search);
  };

  const handleDiscover = useCallback(() => {
    if (searchInput.trim()) {
      navigation.navigate(routes.auth.searchTutorial, {
        searchQuery: searchInput,
        selectedCategories: selectedKeys,
      });
    }
  }, [searchInput, selectedKeys, navigation]);

  const zoomBy = useCallback(async (deltaSteps: number) => {
    const map = mapRef.current;
    if (!map) return;

    try {
      const cam = await map.getCamera();
      // If zoom is provided by the provider (e.g., Google Maps)
      if (typeof cam.zoom === 'number') {
        const nextZoom = clamp(cam.zoom + deltaSteps, MIN_ZOOM, MAX_ZOOM);
        if (nextZoom !== cam.zoom) {
          map.animateCamera({ ...cam, zoom: nextZoom }, { duration: 220 });
        }
        return;
      }
      // Fallback to region math if zoom is not available (e.g., Apple maps)
      const r = regionRef.current;
      if (!r) return;
      const currentZoom = zoomFromLngDelta(r.longitudeDelta);
      const nextZoom = clamp(currentZoom + deltaSteps, MIN_ZOOM, MAX_ZOOM);
      if (nextZoom === currentZoom) return;

      const nextLngDelta = lngDeltaFromZoom(nextZoom);
      const ratio = r.latitudeDelta / r.longitudeDelta;
      const nextLatDelta = nextLngDelta * ratio;

      map.animateToRegion(
        {
          latitude: r.latitude,
          longitude: r.longitude,
          latitudeDelta: nextLatDelta,
          longitudeDelta: nextLngDelta,
        },
        220,
      );
    } catch {
      // Silent fail
    }
  }, []);

  const zoomIn = useCallback(() => zoomBy(+1), [zoomBy]);
  const zoomOut = useCallback(() => zoomBy(-1), [zoomBy]);

  return {
    // refs
    bottomSheetRef,
    mapRef,

    // state
    states,

    // actions
    handleMarkerPress,
    navigateToSearch,
    handleDiscover,
    zoomIn,
    zoomOut,
  };
};
