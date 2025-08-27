import { Banner, Seotag } from '@shared/interfaces/global-interface';

export interface IContactUsData {
  contact: Contact;
  seotag: Seotag;
  banner: Banner;
}

export interface Contact {
  address: string;
  working_hours: string;
  google_map_link: string;
  main_phone: string;
  whatsapp_phone: string;
  main_email: string;
  facebook_link: string;
  instagram_link: string;
  twitter_link: string;
  linkedin_link: string;
  youtube_link: string;
  snapchat_link: string;
  telegram_link: string;
  tiktok_link: string;
  footer_text: string;
}
