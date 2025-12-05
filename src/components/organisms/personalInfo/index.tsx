// import { View } from 'react-native';
// import React, { memo, useState } from 'react';
// import { Controller, Control, FieldErrors } from 'react-hook-form';

// import { Dropdown, TextInput, TitleDesc } from '@components';
// import { validationShema } from '@utils';
// import { FormValues } from '../../../types/createAccount';
// import { useStyles } from './styles';

// type FormValues = {
//   firstName: string;
//   lastName: string;
//   email: string;
//   gender: string;
//   pronouns: string;
//   maritalStatus: string;
//   profileImage: any;
//   dateOfBirth: Date | null;
//   zodiacSign: string;
//   bio: string;
// };

// interface PersonalInfoProps {
//   control: Control<FormValues>;
//   errors: FieldErrors<FormValues>;
// }

// const PersonalInfo = ({ control, errors, trigger }: PersonalInfoProps) => {
//   const styles = useStyles();

//   return (
//     <View>
//       <TitleDesc
//         title="Personal Info"
//         desc="Lorem Ipsum is simply dummy text of the printing and typesetting industry."
//       />

//       <View style={styles.textWrapper}>
//         <View style={{ flex: 1 }}>
//           <Controller
//             control={control}
//             name="firstName"
//             rules={validationShema.createAccountValidationRules.firstName}
//             render={({ field: { onChange, onBlur, value } }) => (
//               <TextInput
//                 placeholder="First Name"
//                 keyboardType="default"
//                 value={value}
//                 onChangeText={onChange}
//                 onBlur={onBlur}
//                 error={errors.firstName?.message}
//               />
//             )}
//           />
//         </View>
//         <View style={{ flex: 1 }}>
//           <Controller
//             control={control}
//             name="lastName"
//             rules={validationShema.createAccountValidationRules.lastName}
//             render={({ field: { onChange, onBlur, value } }) => (
//               <TextInput
//                 placeholder="Last Name"
//                 keyboardType="default"
//                 value={value}
//                 onChangeText={onChange}
//                 onBlur={onBlur}
//                 error={errors.lastName?.message}
//               />
//             )}
//           />
//         </View>
//       </View>

//       <Controller
//         control={control}
//         name="email"
//         rules={validationShema.createAccountValidationRules.email}
//         render={({ field: { onChange, onBlur, value } }) => (
//           <TextInput
//             placeholder="Email Address"
//             keyboardType="email-address"
//             value={value}
//             onChangeText={onChange}
//             onBlur={onBlur}
//             error={errors.email?.message}
//             autoCapitalize="none"
//           />
//         )}
//       />

//       <View style={styles.textWrapper}>
//         <Controller
//           control={control}
//           name="gender"
//           rules={validationShema.createAccountValidationRules.gender}
//           render={({ field: { onChange, value, onBlur } }) => (
//             <Dropdown
//               data={[
//                 { label: 'Male', value: 'male' },
//                 { label: 'Female', value: 'female' },
//                 { label: 'Non-binary', value: 'non-binary' },
//                 { label: 'Prefer not to say', value: 'prefer-not-to-say' },
//               ]}
//               placeholder="Gender"
//               value={value}
//               onChange={(item: any) => {
//                 onChange(item.value);
//                 onBlur();
//               }}
//               viewStyle={{ flex: 1 }}
//               error={errors.gender?.message}
//             />
//           )}
//         />
//         <Controller
//           control={control}
//           name="pronouns"
//           rules={validationShema.createAccountValidationRules.pronouns}
//           render={({ field: { onChange, value, onBlur } }) => (
//             <Dropdown
//               data={[
//                 { label: 'He/Him', value: 'he-him' },
//                 { label: 'She/Her', value: 'she-her' },
//                 { label: 'They/Them', value: 'they-them' },
//                 { label: 'Other', value: 'other' },
//               ]}
//               placeholder="Pronouns"
//               value={value}
//               onChange={(item: any) => {
//                 onChange(item.value);
//                 onBlur();
//               }}
//               viewStyle={{ flex: 1 }}
//               error={errors.pronouns?.message}
//             />
//           )}
//         />
//       </View>

//       <Controller
//         control={control}
//         name="maritalStatus"
//         rules={validationShema.createAccountValidationRules.maritalStatus}
//         render={({ field: { onChange, value, onBlur } }) => (
//           <Dropdown
//             data={[
//               { label: 'Single', value: 'single' },
//               { label: 'Married', value: 'married' },
//               { label: 'Divorced', value: 'divorced' },
//               { label: 'Widowed', value: 'widowed' },
//               { label: 'Prefer not to say', value: 'prefer-not-to-say' },
//             ]}
//             placeholder="Marital Status"
//             value={value}
//             onChange={(item: any) => {
//               onChange(item.value);
//               onBlur();
//             }}
//             error={errors.maritalStatus?.message}
//           />
//         )}
//       />
//     </View>
//   );
// };

// export default memo(PersonalInfo);

import { View } from 'react-native';
import React, { useState } from 'react';
import { Controller, Control, FieldErrors } from 'react-hook-form';

import { Dropdown, TextInput, TitleDesc } from '@components';
import { validationShema } from '@utils';
import { FormValues } from '../../../types/createAccount';
import { useStyles } from './styles';

interface PersonalInfoProps {
  control: Control<FormValues>;
  errors: FieldErrors<FormValues>;
}

const PersonalInfo = ({ control, errors }: PersonalInfoProps) => {
  const styles = useStyles();

  const [focusGender, setFocusGender] = useState(false);
  const [focusPronouns, setFocusPronouns] = useState(false);
  const [focusMarital, setFocusMarital] = useState(false);

  return (
    <View>
      <TitleDesc
        title="Personal Info"
        desc="Lorem Ipsum is simply dummy text of the printing and typesetting industry."
      />

      {/* First + Last name */}
      <View style={styles.textWrapper}>
        <View style={{ flex: 1 }}>
          <Controller
            control={control}
            name="firstName"
            rules={validationShema.createAccountValidationRules.firstName}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                placeholder="First Name"
                keyboardType="default"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.firstName?.message}
              />
            )}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Controller
            control={control}
            name="lastName"
            rules={validationShema.createAccountValidationRules.lastName}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                placeholder="Last Name"
                keyboardType="default"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.lastName?.message}
              />
            )}
          />
        </View>
      </View>

      {/* Email */}
      <Controller
        control={control}
        name="email"
        rules={validationShema.createAccountValidationRules.email}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder="Email Address"
            keyboardType="email-address"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.email?.message}
            autoCapitalize="none"
          />
        )}
      />

      {/* Gender + Pronouns */}
      <View style={styles.textWrapper}>
        <Controller
          control={control}
          name="gender"
          rules={validationShema.createAccountValidationRules.gender}
          render={({ field: { onChange, value, onBlur } }) => (
            <Dropdown
              data={[
                { label: 'Male', value: 'male' },
                { label: 'Female', value: 'female' },
                { label: 'Non-binary', value: 'non-binary' },
                { label: 'Prefer not to say', value: 'prefer-not-to-say' },
              ]}
              placeholder="Gender"
              value={value}
              onChange={(item: any) => onChange(item.value)}
              onFocus={() => setFocusGender(true)}
              onBlur={() => {
                setFocusGender(false);
                onBlur();
              }}
              viewStyle={{ flex: 1 }}
              error={!focusGender ? errors.gender?.message : ''}
            />
          )}
        />
        <Controller
          control={control}
          name="pronouns"
          rules={validationShema.createAccountValidationRules.pronouns}
          render={({ field: { onChange, value, onBlur } }) => (
            <Dropdown
              data={[
                { label: 'He/Him', value: 'he-him' },
                { label: 'She/Her', value: 'she-her' },
                { label: 'They/Them', value: 'they-them' },
                { label: 'Other', value: 'other' },
              ]}
              placeholder="Pronouns"
              value={value}
              onChange={(item: any) => onChange(item.value)}
              onFocus={() => setFocusPronouns(true)}
              onBlur={() => {
                setFocusPronouns(false);
                onBlur();
              }}
              viewStyle={{ flex: 1 }}
              error={!focusPronouns ? errors.pronouns?.message : ''}
            />
          )}
        />
      </View>

      {/* Marital Status */}
      <Controller
        control={control}
        name="maritalStatus"
        rules={validationShema.createAccountValidationRules.maritalStatus}
        render={({ field: { onChange, value, onBlur } }) => (
          <Dropdown
            data={[
              { label: 'Single', value: 'single' },
              { label: 'Married', value: 'married' },
              { label: 'Divorced', value: 'divorced' },
              { label: 'Widowed', value: 'widowed' },
              { label: 'Prefer not to say', value: 'prefer-not-to-say' },
            ]}
            placeholder="Marital Status"
            value={value}
            onChange={(item: any) => onChange(item.value)}
            onFocus={() => setFocusMarital(true)}
            onBlur={() => {
              setFocusMarital(false);
              onBlur();
            }}
            error={!focusMarital ? errors.maritalStatus?.message : ''}
          />
        )}
      />
    </View>
  );
};

export default PersonalInfo;
