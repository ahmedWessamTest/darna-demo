import { Banner, Seotag } from '@shared/interfaces/global-interface';

export interface IProjects {
  projects: Projects;
  seotag: Seotag;
  banner: Banner;
}

export interface Projects {
  current_page: number;
  data: Daum[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: Link[];
  next_page_url: any;
  path: string;
  per_page: number;
  prev_page_url: any;
  to: number;
  total: number;
}

export interface Daum {
  project_name: string;
  project_title: string;
  small_text: string;
  main_image: string;
  alt_main_image: string;
  id: number;
}

export interface Link {
  url?: string;
  label: string;
  active: boolean;
}
