import { Banner, Seotag } from '@shared/interfaces/global-interface';
import { Client } from '../../home/res/interfaces/home';

export interface IAboutUsData {
  about: About;
  clients: Client[];
  seotag: Seotag;
  banner: Banner;
}

export interface About {
  main_title: string;
  main_text: string;
  main_image: string;
  alt_image: string;
  mission_text: string;
  vision_text: string;
}
