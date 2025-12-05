import React, { useCallback, useState } from 'react';
import { View, Image, TouchableOpacity, StyleSheet } from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';

import {
  TextInput,
  Button,
  ButtonV2,
  Text,
  CountryPicker,
  Dropdown,
  DOBPicker,
  Filter,
  CategoryComponent,
  CustomInput,
  TitleDesc,
} from '@components';
import { colors, Icon, IMAGES } from '@assets';
import { responsive } from '@utils';
import { FieldRendererProps } from './types';
import { useStyles } from './styles';

const FieldRenderer: React.FC<FieldRendererProps> = ({
  fields,
  submitButtonText = 'Submit',
  onSubmit,
}) => {
  const styles = useStyles();

  const [searchTexts, setSearchTexts] = useState<{ [key: string]: string }>({});

  const handleImagePicker = (
    onChange: (value: any) => void,
    onBlur?: () => void,
  ) => {
    ImagePicker.openCamera({
      width: 300,
      height: 300,
      cropping: true,
      cropperCircleOverlay: true,
      compressImageMaxWidth: 300,
      compressImageMaxHeight: 300,
      compressImageQuality: 0.8,
      includeBase64: false,
      mediaType: 'photo',
    })
      .then(image => {
        const imageData = {
          uri: image.path,
          type: image.mime,
          name: image.filename || `photo_${Date.now()}.jpg`,
          size: image.size,
          width: image.width,
          height: image.height,
        };
        onChange(imageData);
        if (onBlur) onBlur();
      })
      .catch(error => {
        if (error.code !== 'E_PICKER_CANCELLED') {
          console.error('Failed to open camera:', error);
        }
      });
  };

  const handleMajorToggle = useCallback(
    (
      majorName: string,
      selectedMajor: string,
      onChange: (value: string) => void,
    ) => {
      if (selectedMajor === majorName) {
        onChange('');
      } else {
        onChange(majorName);
      }
    },
    [],
  );

  const handleActivityToggle = useCallback(
    (
      activityId: number,
      selectedActivities: number[],
      onChange: (value: number[]) => void,
      maxSelection: number = 3,
    ) => {
      const currentActivities = selectedActivities || [];
      const isSelected = currentActivities.includes(activityId);

      if (isSelected) {
        const updatedActivities = currentActivities.filter(
          (id: number) => id !== activityId,
        );
        onChange(updatedActivities);
      } else {
        if (currentActivities.length < maxSelection) {
          const updatedActivities = [...currentActivities, activityId];
          onChange(updatedActivities);
        }
      }
    },
    [],
  );

  const handleSearchChange = (fieldName: string, text: string) => {
    setSearchTexts(prev => ({
      ...prev,
      [fieldName]: text,
    }));
  };

  const getFilteredOptions = (options: any[], fieldName: string) => {
    const searchText = searchTexts[fieldName] || '';
    if (!searchText.trim()) {
      return options;
    }

    return options.filter(option => {
      const searchTarget = typeof option === 'string' ? option : option.name;
      return searchTarget.toLowerCase().includes(searchText.toLowerCase());
    });
  };

  const renderSearchBar = (fieldName: string, placeholder: string) => (
    <CustomInput
      placeholder={placeholder}
      value={searchTexts[fieldName] || ''}
      onChangeText={text => handleSearchChange(fieldName, text)}
      style={selectorStyles.searchInput}
    />
  );

  const renderField = (field: any) => {
    if (field.type === 'sectionHeader') {
      return <TitleDesc title={field.title} desc={field.description} />;
    }

    if (
      field.type === 'text' ||
      field.type === 'email' ||
      field.type === 'number'
    ) {
      return (
        <TextInput
          placeholder={field.placeholder}
          value={field.value}
          onChangeText={field.handleChange}
          onBlur={field.handleBlur}
          error={field.error}
          keyboardType={
            field.type === 'number'
              ? 'numeric'
              : field.type === 'email'
              ? 'email-address'
              : 'default'
          }
          maxLength={field.maxLength}
          multiline={field.multiline}
          numberOfLines={field.numberOfLines}
          editable={!field.disable}
          Icon={field.icons}
        />
      );
    }

    if (field.type === 'password' || field.type === 'confirmPassword') {
      return (
        <TextInput
          placeholder={field.placeholder}
          value={field.value}
          onChangeText={field.handleChange}
          onBlur={field.handleBlur}
          error={field.error}
          secureTextEntry
          password
          maxLength={field.maxLength || 20}
          editable={!field.disable}
          Icon={field.icons}
        />
      );
    }

    if (field.type === 'mobileNumber') {
      return (
        <TextInput
          placeholder={field.placeholder}
          keyboardType="phone-pad"
          value={field.value}
          onChangeText={field.handleChange}
          onBlur={field.handleBlur}
          error={field.error}
          mobileNumber
          maxLength={10}
          editable={!field.disable}
          Icon={field.icons}
        />
      );
    }

    if (field.type === 'countryPicker') {
      return (
        <View>
          <CountryPicker
            label={field.label}
            placeholder={field.placeholder}
            selectedCountryCode={field.value?.code}
            mobileValue={field.value?.mobile || ''}
            onCountryChange={country => {
              if (field.handleChange) {
                field.handleChange({
                  ...field.value,
                  code: country.code,
                  name: country.name,
                  flag: country.flag,
                });
              }
            }}
            onMobileChange={mobile => {
              if (field.handleChange) {
                field.handleChange({
                  ...field.value,
                  mobile: mobile,
                });
              }
            }}
            onBlur={field.handleBlur}
            error={field.error}
            showMobileInput={field.showMobileInput !== false}
            editable={!field.disable}
            countryApiUrl={field.countryApiUrl}
            mobilePlaceholder={field.mobilePlaceholder}
          />
        </View>
      );
    }

    if (field.type === 'dropdown') {
      return (
        <View>
          <Dropdown
            topLabel={field.label}
            placeholder={field.placeholder}
            data={field.options || []}
            value={field.value}
            onChange={item => {
              if (field.handleChange) {
                field.handleChange(item.value);
              }
            }}
            error={field.error}
            search={field.search || false}
            disable={field.disable || false}
            position={field.position || 'bottom'}
            viewStyle={field.viewStyle}
            renderItem={field.renderItem}
          />
        </View>
      );
    }

    if (field.type === 'dob') {
      return (
        <DOBPicker
          label={field.label}
          date={field.value ? new Date(field.value) : null}
          setDate={date => {
            if (field.handleChange) {
              field.handleChange(date?.toISOString());
            }
          }}
          error={field.error}
        />
      );
    }

    if (field.type === 'categorySelector') {
      return (
        <View>
          <CategoryComponent
            categoriesData={field.categoriesData || []}
            selectedItems={field.value || []}
            maxSelection={field.maxSelection || 10}
            onSelectionChange={(selectedItems: number[]) => {
              field.handleChange(selectedItems);
              if (field.handleBlur) {
                field.handleBlur();
              }
            }}
          />
          <Text label={field.error} style={selectorStyles.errorText} medium />
        </View>
      );
    }

    if (field.type === 'majorSelector') {
      const selectedMajor = field.value || '';
      const filteredOptions = getFilteredOptions(
        field.availableOptions || [],
        field.name,
      );

      return (
        <View>
          {renderSearchBar(field.name, `Search ${field.label || 'majors'}...`)}

          <View style={selectorStyles.container}>
            {filteredOptions.map((major, index) => {
              const isSelected = selectedMajor === major;
              const combinedStyle = [
                isSelected ? selectorStyles.selectedItem : selectorStyles.item,
              ].reduce((acc, curr) => ({ ...acc, ...curr }), {});

              return (
                <Filter
                  key={index}
                  label={major}
                  onPress={() =>
                    handleMajorToggle(major, selectedMajor, field.handleChange)
                  }
                  style={combinedStyle}
                />
              );
            })}
          </View>
          <Text label={field.error} style={selectorStyles.errorText} medium />
        </View>
      );
    }

    if (field.type === 'extraCurricularSelector') {
      const selectedActivities = field.value || [];
      const maxSelection = field.maxSelection || 3;
      const filteredOptions = getFilteredOptions(
        field.availableOptions || [],
        field.name,
      );

      return (
        <View>
          {renderSearchBar(
            field.name,
            `Search ${field.label || 'activities'}...`,
          )}

          <View style={selectorStyles.container}>
            {filteredOptions.map((activity, index) => {
              const isSelected = selectedActivities.includes(activity.id);
              const isDisabled =
                !isSelected && selectedActivities.length >= maxSelection;
              const combinedStyle = [
                isSelected ? selectorStyles.selectedItem : selectorStyles.item,
              ].reduce((acc, curr) => ({ ...acc, ...curr }), {});

              return (
                <Filter
                  key={activity.id}
                  label={activity.name}
                  onPress={() =>
                    !isDisabled &&
                    handleActivityToggle(
                      activity.id,
                      selectedActivities,
                      field.handleChange,
                      maxSelection,
                    )
                  }
                  style={combinedStyle}
                />
              );
            })}
          </View>

          <Text label={field.error} style={selectorStyles.errorText} medium />
        </View>
      );
    }

    if (field.type === 'imagePicker') {
      return (
        <View>
          <View style={styles.imageWrapper}>
            <Image
              source={
                field.value?.uri ? { uri: field.value.uri } : IMAGES.dummyImage
              }
              style={styles.image}
            />
            <TouchableOpacity
              onPress={() =>
                handleImagePicker(field.handleChange, field.handleBlur)
              }
              style={styles.edit}
            >
              <Icon.GalleryExportIcon width={18} height={18} />
            </TouchableOpacity>
          </View>
          <Text
            label={!field.value?.uri ? field.error : ''}
            style={styles.errorText2}
            medium
          />
        </View>
      );
    }

    if (field.type === 'button') {
      return (
        <Button
          label={field.buttonProps?.label || 'Button'}
          onPress={field.buttonProps?.onPress || (() => {})}
          colors={field.buttonProps?.colors}
        />
      );
    }

    if (field.type === 'buttonV2') {
      return (
        <ButtonV2
          label={field.buttonProps?.label || 'Button V2'}
          onPress={field.buttonProps?.onPress || (() => {})}
        />
      );
    }

    return null;
  };

  const getSubmitButtonText = () => {
    for (const field of fields) {
      if (field.type === 'categorySelector') {
        const selectedCount = (field.value || []).length;
        const maxSelection = field.maxSelection || 10;
        return `Next ${selectedCount}/${maxSelection}`;
      }

      if (field.type === 'extraCurricularSelector') {
        const selectedCount = (field.value || []).length;
        const maxSelection = field.maxSelection || 3;
        return `Next ${selectedCount}/${maxSelection}`;
      }
    }

    return submitButtonText;
  };

  return (
    <View>
      {fields.map((field, index) => (
        <View key={`${field.name}_${index}`} style={styles.fieldWrapper}>
          {renderField(field)}
        </View>
      ))}

      {onSubmit && (
        <Button
          colors={[colors.blue01, colors.blue02]}
          angle={1}
          label={getSubmitButtonText()}
          onPress={onSubmit}
        />
      )}
    </View>
  );
};

export default FieldRenderer;

const selectorStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: responsive.width(2),
    marginVertical: responsive.height(1),
  },
  item: {
    backgroundColor: 'transparent',
    borderColor: colors.skyBlueOpacity5,
    borderWidth: responsive.width(0.3),
    paddingHorizontal: responsive.width(3),
  },
  selectedItem: {
    backgroundColor: colors.blue62,
    borderColor: colors.blue01,
    borderWidth: responsive.width(0.3),
    paddingHorizontal: responsive.width(3),
  },
  errorText: {
    color: colors.red,
    fontSize: responsive.height(1.5),
    marginTop: responsive.height(0.5),
  },
  searchInput: {
    color: colors.white,
    padding: 0,
  },
});
