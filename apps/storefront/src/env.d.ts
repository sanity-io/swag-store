/// <reference types="@astrojs/cloudflare/client" />

import type {I18nLocale} from '@/lib/i18n';

declare namespace App {
  interface Locals {
    locale: I18nLocale;
    // Present on Cloudflare at runtime. Undefined in `astro dev` (plain Vite).
    runtime?: import('@astrojs/cloudflare').Runtime;
  }
}

interface ImportMetaEnv {
  readonly PUBLIC_STORE_DOMAIN: string;
  readonly PUBLIC_STOREFRONT_API_TOKEN: string;
  readonly PUBLIC_STOREFRONT_ID?: string;
  readonly PUBLIC_CHECKOUT_DOMAIN?: string;
  readonly PUBLIC_GTM_ID?: string;
  readonly SESSION_SECRET: string;
  readonly SANITY_PROJECT_ID: string;
  readonly SANITY_DATASET: string;
  readonly SANITY_API_VERSION?: string;
  readonly SANITY_API_TOKEN?: string;
  readonly SANITY_STUDIO_HOST?: string;
  readonly SANITY_PREVIEW_SECRET?: string;
  readonly PUBLIC_STOREFRONT_API_VERSION?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
