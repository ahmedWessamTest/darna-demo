import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';
import { blogResolver } from './pages/blogs/res/blog.resolver';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  { path: '', redirectTo: '/ar', pathMatch: 'full' },

  /* Main layout */
  {
    path: ':lang',
    component: MainLayout,
    children: [
      /* Home */
      {
        path: '',
        component: HomeComponent,
        data: {
          title: 'pages.home.title',
          description: 'pages.home.description',
        },
      },

      /* About Us  */
      {
        path: 'about-us',
        loadComponent: () =>
          import('./pages/about-us/about-us.component').then(
            (c) => c.AboutUsComponent
          ),
        data: {
          title: 'pages.about.title',
          description: 'pages.about.description',
        },
      },

      /* Careers  */
      {
        path: 'careers',
        loadComponent: () =>
          import('./pages/careers/careers.component').then(
            (c) => c.CareersComponent
          ),
        children: [
          {
            path: '',
            loadComponent: () =>
              import(
                './pages/careers/careers-list/careers-list.component'
              ).then((c) => c.CareersListComponent),
            data: {
              title: 'pages.careers.title',
              description: 'pages.careers.description',
            },
          },
          {
            path: ':id',
            loadComponent: () =>
              import('./pages/careers/career/career.component').then(
                (c) => c.CareerComponent
              ),
            data: {
              title: 'pages.career.title',
              description: 'pages.career.description',
            },
          },
        ],
      },

      /* Projects */
      {
        path: 'projects',
        loadComponent: () =>
          import('./pages/projects/projects.component').then(
            (c) => c.ProjectsComponent
          ),
        children: [
          {
            path: '',
            loadComponent: () =>
              import(
                './pages/projects/project-list/project-list.component'
              ).then((c) => c.ProjectListComponent),
          },
          {
            path: ':slug',
            loadComponent: () =>
              import('./pages/projects/project/project.component').then(
                (c) => c.ProjectComponent
              ),
          },
        ],
      },

      /* Blogs | Media Center */
      {
        path: 'media-center',
        loadComponent: () =>
          import('./pages/blogs/blogs.component').then((c) => c.BlogsComponent),
        children: [
          {
            path: '',
            loadComponent: () =>
              import('./pages/blogs/blog-list/blog-list.component').then(
                (c) => c.BlogListComponent
              ),
          },
          {
            path: ':slug',
            loadComponent: () =>
              import('./pages/blogs/blog/blog.component').then(
                (c) => c.BlogComponent
              ),

            resolve: {
              blog: blogResolver,
            },
          },
        ],
      },

      /* Privacy */
      {
        path: 'privacy-policy',
        loadComponent: () =>
          import('./pages/privacy/privacy.component').then(
            (c) => c.PrivacyComponent
          ),
        data: {
          title: 'pages.privacy.title',
          description: 'pages.privacy.description',
        },
      },

      /* Contact Us */
      {
        path: 'contact-us',
        loadComponent: () =>
          import('./pages/contact-us/contact-us.component').then(
            (c) => c.ContactUsComponent
          ),
        data: {
          title: 'pages.contact.title',
          description: 'pages.contact.description',
        },
      },
    ],
  },

  /* Catch all unknown child routes under :lang */
  { path: '**', redirectTo: '/ar' },
];
