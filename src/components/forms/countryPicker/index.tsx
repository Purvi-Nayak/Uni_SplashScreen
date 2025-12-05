import React, { useEffect, useState, useRef, memo, useCallback } from 'react';
import {
  View,
  TouchableOpacity,
  Text as RNText,
  FlatList,
  ActivityIndicator,
  TextInput as RNTextInput,
  Modal,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
} from 'react-native';
import axios from 'axios';

import { useStyles } from './styles';
import { colors, Icon as Icons } from '@assets';
import { Text } from '@components';
import { responsive } from '@utils';
import { CountryPickerProps, CountryItem } from './types';

const DEFAULT_COUNTRY_API_URL =
  'http://192.168.0.39:4000/api/v1/static/countries';
const DEFAULT_MOBILE_PLACEHOLDER = 'Mobile number';
const DEFAULT_COUNTRY_PLACEHOLDER = 'Select country';
const DEFAULT_COUNTRY_NAME = 'United States';

const cleanDigits = (input?: string | null) =>
  (input || '').toString().replace(/\D/g, '');

const CountryPicker: React.FC<CountryPickerProps> = ({
  label,
  placeholder = DEFAULT_COUNTRY_PLACEHOLDER,
  countryError = null,
  countryTouched = false,
  mobileValue = '',
  mobileError = null,
  mobileTouched = false,
  selectedCountryCode,
  onCountryChange,
  onMobileChange,
  onBlur,
  showMobileInput = true,
  countryApiUrl = DEFAULT_COUNTRY_API_URL,
  editable = true,
  mobilePlaceholder = DEFAULT_MOBILE_PLACEHOLDER,
  mobileKeyboardType = Platform.OS === 'ios' ? 'number-pad' : 'phone-pad',
  testID,
  error = '',
  setError,
  style,
  Icon,
}) => {
  const styles = useStyles();
  const { width } = responsive;
  const mountedRef = useRef(true);

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<CountryItem | null>({
    name: 'United States',
    code: '+1',
    flag: 'US',
  });
  const [countryData, setCountryData] = useState<CountryItem[]>([]);
  const [filteredData, setFilteredData] = useState<CountryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const hasCountryError = Boolean(countryError && countryTouched);
  const hasMobileError = Boolean(mobileError && mobileTouched);
  const hasAnyError = hasCountryError || hasMobileError || Boolean(error);

  const fetchCountryData = useCallback(async () => {
    if (!mountedRef.current) return;

    setIsLoading(true);
    try {
      const response = await axios.get(countryApiUrl);

      const countries: CountryItem[] =
        response?.data?.data?.map((country: any) => ({
          name: country.Country || '',
          flag: country.ISOCode || '',
          code: `${country.DialingCode || ''}`,
        })) || [];

      if (!mountedRef.current) return;

      setCountryData(countries);
      setFilteredData(countries);

      const defaultCountry =
        countries.find(c => c.name === DEFAULT_COUNTRY_NAME) ||
        countries[0] ||
        null;

      if (selectedCountryCode) {
        const existingCountry = countries.find(
          item => item.code === selectedCountryCode,
        );
        const chosen = existingCountry || defaultCountry;
        setSelectedCountry(chosen);
        if (chosen && onCountryChange) onCountryChange(chosen);
      } else {
        setSelectedCountry(defaultCountry);
        if (defaultCountry && onCountryChange) onCountryChange(defaultCountry);
      }
    } catch (error) {
      console.error('Failed to fetch country data:', error);
    } finally {
      if (mountedRef.current) {
        setIsLoading(false);
      }
    }
  }, [countryApiUrl, selectedCountryCode, onCountryChange]);

  const filterCountries = useCallback(() => {
    if (!searchTerm.trim()) {
      setFilteredData(countryData);
      return;
    }

    const query = searchTerm.toLowerCase();
    const filtered = countryData.filter(
      country =>
        country.name.toLowerCase().includes(query) ||
        country.code.toLowerCase().includes(query),
    );
    setFilteredData(filtered);
  }, [searchTerm, countryData]);

  useEffect(() => {
    mountedRef.current = true;
    fetchCountryData();

    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    filterCountries();
  }, []);

  useEffect(() => {
    if (selectedCountryCode && countryData.length > 0) {
      const foundCountry = countryData.find(
        c => c.code === selectedCountryCode,
      );
      if (foundCountry && foundCountry !== selectedCountry) {
        setSelectedCountry(foundCountry);
      }
    }
  }, [selectedCountryCode, countryData, selectedCountry]);

  const handleOpenModal = useCallback(() => {
    if (!editable) return;
    setModalVisible(true);
  }, [editable]);

  const handleCloseModal = useCallback(() => {
    setModalVisible(false);
    setSearchTerm('');
  }, []);

  const handleSelectCountry = useCallback(
    (country: CountryItem) => {
      setSelectedCountry(country);
      if (onCountryChange) onCountryChange(country);
      handleCloseModal();
    },
    [onCountryChange, handleCloseModal],
  );

  const handleMobileChangeText = useCallback(
    (text: string) => {
      if (!editable) return;

      // Remove all non-digits
      const cleaned = cleanDigits(text);

      // Limit to 10 digits
      const limited = cleaned.slice(0, 10);

      if (onMobileChange) onMobileChange(limited);
      if (setError) setError('');
    },
    [editable, onMobileChange, setError],
  );

  const handleMobileBlur = useCallback(() => {
    if (onBlur) onBlur();
  }, [onBlur]);

  const handleDismissKeyboard = useCallback(() => {
    Keyboard.dismiss();
  }, []);

  const handleClearSearch = useCallback(() => {
    setSearchTerm('');
  }, []);

  const renderCountryItem = useCallback(
    ({ item }: { item: CountryItem }) => {
      const isSelected = selectedCountry?.code === item.code;

      return (
        <TouchableOpacity
          onPress={() => handleSelectCountry(item)}
          style={[styles.countryItem, isSelected && styles.selectedCountryItem]}
          testID={`country-item-${item.code}`}
        >
          <RNText style={styles.countryItemText}>
            {item.code} {item.flag} {item.name}
          </RNText>
        </TouchableOpacity>
      );
    },
    [selectedCountry, handleSelectCountry, styles],
  );

  const renderNoData = useCallback(
    () => (
      <View style={styles.noDataContainer}>
        <RNText style={styles.noDataText}>No search results found</RNText>
      </View>
    ),
    [styles],
  );

  const renderCountrySection = () => (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.countrySection}
      onPress={handleOpenModal}
      disabled={!editable}
      testID="country-selector"
    >
      {selectedCountry ? (
        <RNText style={styles.countryText} numberOfLines={1}>
          {selectedCountry.flag} {selectedCountry.code}
        </RNText>
      ) : (
        <RNText style={styles.placeholderText}>{placeholder}</RNText>
      )}
    </TouchableOpacity>
  );

  const renderMobileInput = () => {
    if (!showMobileInput) return null;

    return (
      <View style={styles.mobileSection}>
        <RNTextInput
          style={styles.input}
          placeholder={mobilePlaceholder}
          value={mobileValue}
          onChangeText={handleMobileChangeText}
          onBlur={handleMobileBlur}
          placeholderTextColor={colors.gray54}
          editable={editable}
          keyboardType={mobileKeyboardType}
          testID="mobile-input"
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="done"
          maxLength={10}
        />
      </View>
    );
  };

  const renderModal = () => (
    <Modal
      visible={modalVisible}
      animationType="slide"
      onRequestClose={handleCloseModal}
      testID="country-modal"
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <TouchableOpacity onPress={handleCloseModal} testID="close-modal">
            <Icons.BackBrowserIcon
              width={width(5)}
              height={width(5)}
              color={colors.white}
            />
          </TouchableOpacity>
          <RNText style={styles.modalTitle}>Select Country</RNText>
        </View>

        <View style={styles.searchContainer}>
          <RNTextInput
            style={styles.searchInput}
            placeholder="Search Country..."
            value={searchTerm}
            onChangeText={setSearchTerm}
            placeholderTextColor={colors.gray54}
            testID="search-input"
          />
          {searchTerm ? (
            <TouchableOpacity onPress={handleClearSearch} testID="clear-search">
              <Icons.CloseCircle
                width={width(5)}
                height={width(5)}
                color={colors.gray54}
              />
            </TouchableOpacity>
          ) : null}
        </View>

        <View style={styles.modalContent}>
          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color={colors.blue01} />
            </View>
          ) : filteredData.length === 0 ? (
            renderNoData()
          ) : (
            <FlatList
              data={filteredData}
              keyExtractor={item => `${item.name}-${item.code}`}
              renderItem={renderCountryItem}
              showsVerticalScrollIndicator={false}
              testID="countries-list"
            />
          )}
        </View>
      </View>
    </Modal>
  );

  return (
    <TouchableWithoutFeedback onPress={handleDismissKeyboard}>
      <View testID={testID}>
        <View
          style={[
            styles.wrapper,
            {
              outlineColor: hasAnyError ? colors.red : colors.skyBlueOpacity5,
            },
            style,
          ]}
        >
          {Icon && (
            <View style={{ paddingLeft: width(3) }}>
              <Icon width={width(5.5)} height={width(5.5)} />
            </View>
          )}

          {renderCountrySection()}
          {renderMobileInput()}
        </View>

        {renderModal()}

        {hasCountryError && (
          <Text label={String(countryError)} style={styles.error} medium />
        )}
        {hasMobileError && (
          <Text label={String(mobileError)} style={styles.error} medium />
        )}
        <Text label={error} style={styles.error} medium />
      </View>
    </TouchableWithoutFeedback>
  );
};

export default memo(CountryPicker);
