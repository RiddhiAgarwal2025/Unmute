export interface Profile {
  id: string;
  name: string;
  callingName: string;
  age: number;
  gender: string;
  affiliation: string;
  rating: number;
  description: string;
  qualifications?: string;
  price?: string;
  type: 'mentor' | 'counsellor';
  profilePicture: string;
  phone?: string;
  email?: string;
}

export interface Meeting {
  id: string;
  profileId: string;
  profileName: string;
  time: Date;
  mode: 'Video' | 'Audio' | 'Chat';
  attended: boolean;
  upcoming: boolean;
}

export type Page = 'home' | 'search' | 'history' | 'chat';
