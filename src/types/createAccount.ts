export type SelectedInterest = {
  id: number;
  name: string;
  type: 'parent' | 'subcategory';
  parentId?: number;
  parentName?: string;
};

export type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  pronouns: string;
  maritalStatus: string;
  profileImage: any;
  dateOfBirth: Date | null;
  zodiacSign: string;
  bio: string;
  interests: SelectedInterest[];
};
