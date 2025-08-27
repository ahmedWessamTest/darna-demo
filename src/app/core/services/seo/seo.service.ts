import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Seotag } from '@shared/interfaces/global-interface';

export interface SEOData {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  type?: string;
  author?: string;
}

export interface SEOConfig {
  updateLinks?: boolean;
  fallbackToDefault?: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class SEOService {
  private meta = inject(Meta);
  private titleService = inject(Title);
  private document = inject(DOCUMENT);
  private router = inject(Router);
  private translate = inject(TranslateService);
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  private readonly defaultImage =
    'https://alt-db-darna.netlify.app/favicon.ico';
  private readonly baseUrl = 'https://db-darna.netlify.app';

  /**
   * Update SEO meta tags with backend Seotag data
   * This is the primary method for backend-driven SEO
   */
  updateSEOFromBackend(
    seoData: Seotag,
    config: SEOConfig = { updateLinks: true, fallbackToDefault: false }
  ): void {
    this.clearExistingMetaTags();

    const title = seoData.meta_title;
    const description = seoData.meta_description;

    if (title || config.fallbackToDefault) {
      this.setTitle(title || this.getDefaultTitle());
    }

    if (description || config.fallbackToDefault) {
      this.setDescription(description || this.getDefaultDescription());
    }

    // Set additional meta tags with default image
    this.setAdditionalMetaTags({ image: this.defaultImage });

    // Update SEO links if requested
    if (config.updateLinks) {
      this.updateSEOLinks();
    }
  }

  /**
   * Update SEO meta tags with legacy SEOData (backward compatibility)
   */
  updateSEOTags(seoData: SEOData | Seotag): void {
    this.clearExistingMetaTags();

    // Handle both SEOData and Seotag interfaces
    const title = this.isSeotag(seoData) ? seoData.meta_title : seoData.title;
    const description = this.isSeotag(seoData)
      ? seoData.meta_description
      : seoData.description;

    if (title) {
      this.setTitle(title);
    }

    if (description) {
      this.setDescription(description);
    }

    // Set additional meta tags
    this.setAdditionalMetaTags(seoData);

    // Update SEO links (canonical, alternate, og:url)
    this.updateSEOLinks();
  }

  /**
   * Enhanced method for pages with custom image/metadata
   */
  updateSEOWithCustomData(
    seoData: Seotag,
    customData: {
      image?: string;
      type?: string;
      author?: string;
      keywords?: string;
    } = {}
  ): void {
    this.clearExistingMetaTags();

    if (seoData.meta_title) {
      this.setTitle(seoData.meta_title);
    }

    if (seoData.meta_description) {
      this.setDescription(seoData.meta_description);
    }

    // Set custom meta tags
    this.setCustomMetaTags(customData);

    // Update SEO links
    this.updateSEOLinks();
  }

  /**
   * Type guard to check if data is Seotag
   */
  private isSeotag(data: SEOData | Seotag): data is Seotag {
    return 'meta_title' in data || 'meta_description' in data;
  }

  /**
   * Set page title
   */
  private setTitle(title: string): void {
    this.titleService.setTitle(title);

    // Ensure title is set in browser
    if (this.isBrowser) {
      const titleElement = this.document.querySelector('title');
      if (titleElement) {
        titleElement.textContent = title;
      }
    }

    // Set social sharing titles
    this.meta.updateTag({ name: 'title', content: title });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'twitter:title', content: title });
  }

  /**
   * Set page description
   */
  private setDescription(description: string): void {
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({
      property: 'twitter:description',
      content: description,
    });
  }

  /**
   * Set custom meta tags for enhanced SEO
   */
  private setCustomMetaTags(customData: {
    image?: string;
    type?: string;
    author?: string;
    keywords?: string;
  }): void {
    const currentLang = this.translate.currentLang;

    // Set keywords
    if (customData.keywords) {
      this.meta.updateTag({ name: 'keywords', content: customData.keywords });
    } else if (currentLang === 'ar') {
      this.meta.updateTag({
        name: 'keywords',
        content: 'دارنا, لبناء العقارات, المشاريع العقارية',
      });
    }

    // Set image meta tags
    const imageUrl = customData.image || this.defaultImage;
    this.meta.updateTag({ property: 'og:image', content: imageUrl });
    this.meta.updateTag({ property: 'twitter:image', content: imageUrl });

    // Set type
    const type = customData.type || 'website';
    this.meta.updateTag({ property: 'og:type', content: type });

    // Set additional tags
    this.meta.updateTag({
      property: 'twitter:card',
      content: 'summary_large_image',
    });

    // Set author if provided
    if (customData.author) {
      this.meta.updateTag({ name: 'author', content: customData.author });
    }
  }

  /**
   * Set additional meta tags (legacy method)
   */
  private setAdditionalMetaTags(seoData: SEOData | Seotag): void {
    const currentLang = this.translate.currentLang;

    // Set keywords (Arabic only as per your current logic)
    if (currentLang === 'ar') {
      const keywords =
        !this.isSeotag(seoData) && seoData.keywords
          ? seoData.keywords
          : 'دارنا, لبناء العقارات, المشاريع العقارية';

      this.meta.updateTag({ name: 'keywords', content: keywords });
    }

    // Set image meta tags
    const imageUrl =
      !this.isSeotag(seoData) && seoData.image
        ? seoData.image
        : this.defaultImage;

    this.meta.updateTag({ property: 'og:image', content: imageUrl });
    this.meta.updateTag({ property: 'twitter:image', content: imageUrl });

    // Set additional Open Graph tags
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({
      property: 'twitter:card',
      content: 'summary_large_image',
    });

    // Set author if provided
    if (!this.isSeotag(seoData) && seoData.author) {
      this.meta.updateTag({ name: 'author', content: seoData.author });
    }
  }

  /**
   * Update SEO links (canonical, alternate, og:url)
   */
  private updateSEOLinks(): void {
    const currentLang = this.translate.currentLang;
    const currentPath = this.router.url;
    const withoutLangPrefix = currentPath.replace(/^\/(ar|en)/, '');
    const cleanSlug = withoutLangPrefix === '/' ? '' : withoutLangPrefix;

    const canonicalUrl = `${this.baseUrl}/${currentLang}${cleanSlug}`;

    this.updateCanonicalLink(canonicalUrl);
    this.updateAlternateLinks(canonicalUrl, cleanSlug);

    // Update og:url
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
  }

  /**
   * Update canonical link
   */
  private updateCanonicalLink(url: string): void {
    if (!this.isBrowser) return;

    const existingCanonical = this.document.querySelector(
      'link[rel="canonical"]'
    );
    if (existingCanonical) {
      existingCanonical.remove();
    }

    const canonical = this.document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    canonical.setAttribute('href', url);
    this.document.head.appendChild(canonical);
  }

  /**
   * Update alternate language links
   */
  private updateAlternateLinks(currentUrl: string, cleanSlug: string): void {
    if (!this.isBrowser) return;

    // Remove existing alternate links
    const existingAlternates = this.document.querySelectorAll(
      'link[rel="alternate"]'
    );
    existingAlternates.forEach((link) => link.remove());

    const currentLang = this.translate.currentLang;
    const alternateLang = currentLang === 'ar' ? 'en' : 'ar';
    const alternateUrl = `${this.baseUrl}/${alternateLang}${cleanSlug}`;

    // Add x-default (pointing to Arabic version)
    this.addAlternateLink('x-default', `${this.baseUrl}/ar${cleanSlug}`);

    // Add current language alternate
    this.addAlternateLink(currentLang, currentUrl);

    // Add alternate language link
    this.addAlternateLink(alternateLang, alternateUrl);
  }

  /**
   * Add an alternate link element
   */
  private addAlternateLink(hreflang: string, href: string): void {
    if (!this.isBrowser) return;

    const link = this.document.createElement('link');
    link.setAttribute('rel', 'alternate');
    link.setAttribute('hreflang', hreflang);
    link.setAttribute('href', href);
    this.document.head.appendChild(link);
  }

  /**
   * Clear existing meta tags to prevent duplicates
   */
  private clearExistingMetaTags(): void {
    const tagsToRemove = [
      "name='title'",
      "property='og:title'",
      "property='twitter:title'",
      "name='description'",
      "property='og:description'",
      "property='twitter:description'",
      "property='og:image'",
      "property='twitter:image'",
      "name='keywords'",
      "property='og:url'",
      "property='og:type'",
      "property='twitter:card'",
      "name='author'",
    ];

    tagsToRemove.forEach((tag) => this.meta.removeTag(tag));
  }

  /**
   * Get default title based on current language
   */
  private getDefaultTitle(): string {
    const currentLang = this.translate.currentLang;
    return currentLang === 'ar'
      ? 'دارنا - شركة رائدة في البناء والتطوير العقاري'
      : 'Darna - Leading Construction and Real Estate Development Company';
  }

  /**
   * Get default description based on current language
   */
  private getDefaultDescription(): string {
    const currentLang = this.translate.currentLang;
    return currentLang === 'ar'
      ? 'دارنا شركة رائدة في مجال البناء والتطوير العقاري، نقدم أفضل الحلول والمشاريع العقارية المتميزة'
      : 'Darna is a leading company in construction and real estate development, providing the best solutions and outstanding real estate projects';
  }

  /**
   * Set default SEO tags for pages without specific SEO data
   */
  setDefaultSEOTags(): void {
    const seoData: Seotag = {
      meta_title: this.getDefaultTitle(),
      meta_description: this.getDefaultDescription(),
      page_name: 'default',
    };

    this.updateSEOFromBackend(seoData);
  }
}
