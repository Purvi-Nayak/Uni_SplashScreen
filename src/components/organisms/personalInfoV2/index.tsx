import { Image, TouchableOpacity, View } from 'react-native';
import React, { memo } from 'react';
import { Controller, Control, FieldErrors } from 'react-hook-form';
import ImagePicker from 'react-native-image-crop-picker';

import { DOBPicker, Dropdown, Text, TextInput, TitleDesc } from '@components';
import { Icon, IMAGES } from '@assets';
import { validationShema } from '@utils';
import { FormValues } from '../../../types/createAccount';
import { useStyles } from './styles';

interface PersonalInfoV2Props {
  control: Control<FormValues>;
  errors: FieldErrors<FormValues>;
}

const PersonalInfoV2 = ({ control, errors }: PersonalInfoV2Props) => {
  const styles = useStyles();

  console.log('errors=>', errors);

  const handleImagePicker = (onChange: (value: any) => void) => {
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
        console.log('📸 Image captured:', image);
        const imageData = {
          uri: image.path,
          type: image.mime,
          name: image.filename || `photo_${Date.now()}.jpg`,
          size: image.size,
          width: image.width,
          height: image.height,
        };
        onChange(imageData);
      })
      .catch(error => {
        console.log('❌ Image picker error:', error);
        if (error.code !== 'E_PICKER_CANCELLED') {
          console.error('Failed to open camera:', error);
        }
      });
  };

  const zodiacSigns = [
    { label: 'Aries', value: 'aries' },
    { label: 'Taurus', value: 'taurus' },
    { label: 'Gemini', value: 'gemini' },
    { label: 'Cancer', value: 'cancer' },
    { label: 'Leo', value: 'leo' },
    { label: 'Virgo', value: 'virgo' },
    { label: 'Libra', value: 'libra' },
    { label: 'Scorpio', value: 'scorpio' },
    { label: 'Sagittarius', value: 'sagittarius' },
    { label: 'Capricorn', value: 'capricorn' },
    { label: 'Aquarius', value: 'aquarius' },
    { label: 'Pisces', value: 'pisces' },
  ];

  return (
    <View>
      <TitleDesc
        title="Personal Info"
        desc="Lorem Ipsum is simply dummy text of the printing and typesetting industry."
      />

      <Controller
        control={control}
        name="profileImage"
        rules={validationShema.personalInfoV2ValidationRules.profileImage}
        render={({ field: { onChange, value, onBlur } }) => (
          <>
            <View style={styles.imageWrapper}>
              <Image
                source={value?.uri ? { uri: value.uri } : IMAGES.Png_Image}
                style={styles.image}
              />
              <TouchableOpacity
                onPress={() =>
                  handleImagePicker(imageData => {
                    onChange(imageData);
                    onBlur(); // Trigger validation
                  })
                }
                style={styles.edit}
              >
                <Icon.GalleryExportIcon width={18} height={18} />
              </TouchableOpacity>
            </View>
            {errors.profileImage && (
              <View style={styles.errorContainer}>
                <Text
                  label={errors.profileImage?.message}
                  style={styles.error}
                />
              </View>
            )}
          </>
        )}
      />

      <Controller
        control={control}
        name="dateOfBirth"
        rules={validationShema.personalInfoV2ValidationRules.dateOfBirth}
        render={({ field: { onChange, value, onBlur } }) => (
          <DOBPicker
            date={value || undefined}
            setDate={date => {
              onChange(date);
              onBlur(); // Trigger validation
            }}
            setError={() => {}}
            error={errors.dateOfBirth?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="zodiacSign"
        rules={validationShema.personalInfoV2ValidationRules.zodiacSign}
        render={({ field: { onChange, value, onBlur } }) => (
          <Dropdown
            placeholder="Zodiac Sign"
            data={zodiacSigns}
            value={value}
            onChange={(item: any) => {
              onChange(item.value);
              onBlur();
            }}
            error={errors.zodiacSign?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="bio"
        rules={validationShema.personalInfoV2ValidationRules.bio}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder="Bio"
            multiline
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.bio?.message}
          />
        )}
      />
    </View>
  );
};

export default PersonalInfoV2;
