# SEO Implementation Guide

## Overview

This guide explains the new backend-driven SEO architecture where:

- **Backend** provides SEO data via the `Seotag` interface
- **Individual pages** handle their own SEO rather than global management
- **SEO Helper Service** provides clean, type-safe methods for different page types

## Architecture

### 1. SEO Service (`seo.service.ts`)

The core service handles:

- ✅ Meta tags (title, description, keywords)
- ✅ Social media tags (Open Graph, Twitter)
- ✅ Canonical and alternate language links
- ✅ Backend `Seotag` data integration

### 2. SEO Helper Service (`seo-helper.service.ts`)

Provides convenient methods for different page types:

- `updatePageSEO()` - General pages
- `updateBlogSEO()` - Blog/article pages with custom images
- `updateProjectSEO()` - Project pages
- `updateSEOWithFallback()` - Fallback to defaults when no data

### 3. Backend Interface

```typescript
export interface Seotag {
  meta_title: string;
  meta_description: string;
  page_name: string;
}
```

## Implementation Patterns

### Pattern 1: General Pages (About, Services, etc.)

```typescript
export class GeneralPageComponent {
  private seoHelper = inject(SEOHelperService);

  seotag = signal<Seotag>({} as Seotag);

  private loadPageData(): void {
    this.service.getPageData(lang).subscribe((data) => {
      // Set other data...

      // Handle SEO
      if (data?.seotag) {
        this.seotag.set(data.seotag);
        this.seoHelper.updatePageSEO(data.seotag);
      } else {
        this.seoHelper.updateSEOWithFallback();
      }
    });
  }
}
```

### Pattern 2: Blog/Article Pages

```typescript
export class BlogComponent {
  private seoHelper = inject(SEOHelperService);

  private updateSEO(seoData: Seotag, blog: Blog): void {
    this.seoHelper.updateBlogSEO(seoData, {
      title: blog.blog_title,
      content: blog.blog_text,
      image: blog.main_image ? `${this.baseUrl}${blog.main_image}` : undefined,
      author: "دارنا",
    });
  }
}
```

### Pattern 3: Project Pages

```typescript
export class ProjectComponent {
  private seoHelper = inject(SEOHelperService);

  private updateSEO(seoData: Seotag, project: Project): void {
    this.seoHelper.updateProjectSEO(seoData, {
      title: project.project_title,
      description: project.project_description,
      image: project.main_image ? `${this.baseUrl}${project.main_image}` : undefined,
    });
  }
}
```

## Migration Steps

### Step 1: Remove Global SEO from AppComponent ✅

- Removed router subscriptions
- Removed language change SEO updates
- Each page now handles its own SEO

### Step 2: Update Individual Components

For each page component:

1. **Import SEO Helper**:

```typescript
import { SEOHelperService } from "@core/services/seo/seo-helper.service";
```

2. **Inject the service**:

```typescript
private seoHelper = inject(SEOHelperService);
```

3. **Add SEO signal**:

```typescript
seotag = signal<Seotag>({} as Seotag);
```

4. **Update data loading method**:

```typescript
private loadData(): void {
  this.service.getData(lang).subscribe((data) => {
    // Set component data...

    // Handle SEO
    if (data?.seotag) {
      this.seotag.set(data.seotag);
      this.seoHelper.updatePageSEO(data.seotag); // or updateBlogSEO, updateProjectSEO
    } else {
      this.seoHelper.updateSEOWithFallback();
    }
  });
}
```

## Benefits

1. **🎯 Page-specific SEO**: Each page manages its own SEO independently
2. **🔄 Backend-driven**: SEO content comes from backend, not hardcoded
3. **🛡️ Type-safe**: Strong TypeScript interfaces prevent errors
4. **🧹 Clean separation**: Helper service abstracts complexity
5. **📱 Responsive**: Works with language changes and route navigation
6. **⚡ Performance**: No global watchers, only update when needed

## Best Practices

### ✅ DO

- Use appropriate helper method for page type
- Always handle fallback case when no SEO data
- Use signals for reactive state management
- Keep SEO updates in data loading methods

### ❌ DON'T

- Don't handle SEO in AppComponent globally
- Don't mix SEO logic with UI logic
- Don't forget to handle missing SEO data
- Don't use legacy `updateSEOTags` for new implementations

## Troubleshooting

### No SEO data from backend

```typescript
// Always provide fallback
if (data.seotag && this.seoHelper.isSEODataValid(data.seotag)) {
  this.seoHelper.updatePageSEO(data.seotag);
} else {
  this.seoHelper.updateSEOWithFallback();
}
```

### Custom images for social sharing

```typescript
// For pages with dynamic images
this.seoHelper.updateSEOWithCustomData(seoData, {
  image: customImageUrl,
  type: "article", // or 'website'
  author: "Author Name",
});
```

### Multiple language support

The service automatically handles language-specific:

- Canonical URLs
- Alternate language links
- Default keywords for Arabic
- Fallback titles and descriptions
