import { inject, Injectable } from '@angular/core';
import { Seotag } from '@shared/interfaces/global-interface';
import { SEOService } from './seo.service';

@Injectable({
  providedIn: 'root',
})
export class SEOHelperService {
  private seoService = inject(SEOService);

  /**
   * Handle SEO for blog/article pages with custom image and author
   */
  updateBlogSEO(
    seoData: Seotag,
    blogData: {
      title?: string;
      content?: string;
      image?: string;
      author?: string;
    }
  ): void {
    // Use backend SEO data if available, otherwise fallback to blog data
    const finalSeoData: Seotag = {
      meta_title: seoData.meta_title || blogData.title || '',
      meta_description:
        seoData.meta_description ||
        this.extractDescription(blogData.content || ''),
      page_name: seoData.page_name || 'blog',
    };

    this.seoService.updateSEOWithCustomData(finalSeoData, {
      image: blogData.image,
      type: 'article',
      author: blogData.author || 'دارنا',
    });
  }

  /**
   * Handle SEO for project pages
   */
  updateProjectSEO(
    seoData: Seotag,
    projectData: {
      title?: string;
      description?: string;
      image?: string;
    }
  ): void {
    const finalSeoData: Seotag = {
      meta_title: seoData.meta_title || projectData.title || '',
      meta_description:
        seoData.meta_description || projectData.description || '',
      page_name: seoData.page_name || 'project',
    };

    this.seoService.updateSEOWithCustomData(finalSeoData, {
      image: projectData.image,
      type: 'website',
    });
  }

  /**
   * Handle SEO for general pages (about, services, etc.)
   */
  updatePageSEO(seoData: Seotag): void {
    this.seoService.updateSEOFromBackend(seoData);
  }

  /**
   * Handle SEO with fallback to default when no backend data
   */
  updateSEOWithFallback(seoData?: Seotag): void {
    if (seoData && (seoData.meta_title || seoData.meta_description)) {
      this.seoService.updateSEOFromBackend(seoData);
    } else {
      this.seoService.setDefaultSEOTags();
    }
  }

  /**
   * Universal SEO method that can handle all page types
   * Use this if you want one method for all pages
   */
  updateUniversalSEO(
    seoData: Seotag,
    customData: {
      title?: string;
      content?: string;
      description?: string;
      image?: string;
      author?: string;
      type?: 'website' | 'article';
    } = {}
  ): void {
    // Use backend SEO data if available, otherwise fallback to custom data
    const finalSeoData: Seotag = {
      meta_title: seoData.meta_title || customData.title || '',
      meta_description:
        seoData.meta_description ||
        customData.description ||
        this.extractDescription(customData.content || ''),
      page_name: seoData.page_name || 'page',
    };

    this.seoService.updateSEOWithCustomData(finalSeoData, {
      image: customData.image,
      type: customData.type || 'website',
      author: customData.author,
    });
  }

  /**
   * Extract description from HTML content for SEO purposes
   */
  private extractDescription(content: string): string {
    if (!content) return '';

    // Remove HTML tags and get first 160 characters
    const textContent = content.replace(/<[^>]*>/g, '').trim();
    return textContent.length > 160
      ? textContent.substring(0, 157) + '...'
      : textContent;
  }

  /**
   * Validate if SEO data has minimum required fields
   */
  isSEODataValid(seoData: Seotag): boolean {
    return !!(seoData.meta_title && seoData.meta_description);
  }
}
