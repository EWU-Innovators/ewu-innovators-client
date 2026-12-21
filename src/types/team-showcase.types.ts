export interface TeamShowcaseItem {
  id: string;
  image: string;
  displayOrder: number;
  profileId: string;
  profile: {
    fullName: string;
    username: string;
    designation: string | null;
    socialLinks?: Record<string, string | null> | null;
  };
}

export interface ProfileSelectOption {
  id: string;
  fullName: string;
  username: string;
  designation: string | null;
}
