export interface PrivacyPolicy {
  privacy: Privacy;
  seotag: Seotag;
  banner: Banner;
}

export interface Privacy {
  title: string;
  description: string;
}

export interface Seotag {
  meta_title: string;
  meta_description: string;
  page_name: string;
}

export interface Banner {
  main_image: string;
  alt_image: string;
  page_name: string;
}
