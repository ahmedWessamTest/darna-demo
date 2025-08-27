import { Banner, Seotag } from '@shared/interfaces/global-interface';
import { Blog } from '.';

export interface IBlogList {
  blogs: Blogs;
  banner: Banner;
  seotag: Seotag;
}

export interface Blogs {
  current_page: number;
  data: Blog[];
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

export interface Link {
  url?: string;
  label: string;
  active: boolean;
}
