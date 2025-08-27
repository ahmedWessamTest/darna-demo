import { Seotag } from '@shared/interfaces/global-interface';

export interface IHomeData {
  aboutHome: AboutHome;
  sliders: Slider[];
  features: Feature[];
  clients: Client[];
  projects: Project[];
  testimonials: Testimonial[];
  blogs: Blog[];
  counters: Counter[];
  seotag: Seotag;
}

export interface AboutHome {
  main_title: string;
  main_text: string;
  main_image: string;
  alt_image: string;
}

export interface Slider {
  title: string;
  description: string;
  main_image: string;
  alt_image: string;
  id: number;
  project_id: number;
}

export interface Feature {
  feature_title: string;
  feature_text: string;
  main_image: any;
  alt_image: any;
  id: number;
}

export interface Client {
  client_name: string;
  main_image: string;
  alt_image: string;
  id: number;
}

export interface Project {
  project_name: string;
  project_title: string;
  small_text: string;
  main_image: string;
  alt_main_image?: string;
  main_file_link?: string;
  google_map_link: string;
  id: number;
}

export interface Testimonial {
  name: string;
  job: string;
  text: string;
  id: number;
}

export interface Blog {
  blog_title: string;
  main_image: string;
  alt_image: string;
  blog_date?: string;
  slug: string;
  id: number;
}

export interface Counter {
  counter_title: string;
  main_image: string;
  alt_image?: string;
  counter_number: string;
  active_status: number;
  id: number;
}
