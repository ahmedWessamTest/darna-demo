export interface RelatedBlog {
  blog_title: string;
  blog_text: string;
  main_image: string;
  alt_image?: string;
  slug: string;
  id: number;
}

export interface Blog {
  blog_title: string;
  main_image: string;
  alt_image: any;
  blog_date: string;
  slug: string;
  id: number;
  blog_text: string;
}
