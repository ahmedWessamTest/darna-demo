import { Banner, Seotag } from '@shared/interfaces/global-interface';

export interface CareerRes {
  careers: Career[];
  banner: Banner;
  seotag: Seotag;
}

export interface Career {
  name: string;
  type: string;
  location: string;
  category_name: string;
  slug: string;
  title: string;
  career_date: string;
  id: number;
}
export interface CareerDetailsResponse {
  career: CareerDetails;
  banner: Banner;
  seotag: Seotag;
}

export interface CareerDetails {
  name: string;
  type: string;
  location: string;
  category_name: string;
  title: string;
  description: string;
  title_requirements: string;
  description_requirements: string;
  title_responsibilities: string;
  description_responsibilities: string;
  title_skills: string;
  description_skills: string;
  meta_title: string;
  meta_text: string;
  other_slug: string;
}
