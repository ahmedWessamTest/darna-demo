import { Seotag } from '@shared/interfaces/global-interface';

export interface IProject {
  project: Project;
  otherProjects: OtherProject[];
  seotag: Seotag;
}

export interface Project {
  project_name: string;
  project_title: string;
  small_text: string;
  project_description: string;
  main_image: any;
  alt_main_image: any;
  banner_image: any;
  alt_banner_image: any;
  main_file_link: any;
  google_map_link: any;
  title_form: any;
  description_form: any;
  form_first_input_info: string;
  form_second_input_info: string;
  meta_title: any;
  meta_text: any;
  script_text: any;
  site_project_images: SiteProjectImages[];
  project_form_first_site: ProjectFormFirstSite[];
  project_form_second_site: ProjectFormSecondSite[];
}

export interface SiteProjectImages {
  id: number;
  project_id: number;
  en_alt_name: string;
  ar_alt_name: string;
  main_image: string;
}

export interface OtherProject {
  project_name: string;
  project_title: string;
  small_text: string;
  main_image?: string;
  slug?: string;
  alt_main_image?: string;
  id: number;
}

export interface ProjectFormFirstSite {
  id: number;
  project_id: string;
  input_info: string;
  active_status: string;
}

export interface ProjectFormSecondSite {
  id: number;
  project_id: string;
  input_info: string;
  active_status: string;
}
