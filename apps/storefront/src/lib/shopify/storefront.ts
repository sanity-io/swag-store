type StorefrontContext = {
  domain: string;
  token: string;
  country: string;
  language: string;
  apiVersion?: string;
};

type GraphQLResponse<T> = {
  data?: T;
  errors?: Array<{message: string}>;
};

export async function storefrontQuery<T>(
  query: string,
  variables: Record<string, unknown>,
  ctx: StorefrontContext,
): Promise<T> {
  if (!ctx.domain || !ctx.token) {
    throw new Error(
      'Missing Shopify Storefront config: set PUBLIC_STORE_DOMAIN and PUBLIC_STOREFRONT_API_TOKEN in apps/storefront/.env (dev) or as Cloudflare vars/secrets (prod).',
    );
  }
  const version = ctx.apiVersion?.trim() || '2025-07';
  const response = await fetch(
    `https://${ctx.domain}/api/${version}/graphql.json`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': ctx.token,
      },
      body: JSON.stringify({query, variables}),
    },
  );

  if (!response.ok) {
    const text = await response.text();
    throw new Error(
      `Storefront API ${response.status}: ${text.slice(0, 200)}`,
    );
  }

  const json = (await response.json()) as GraphQLResponse<T>;
  if (json.errors?.length) {
    throw new Error(json.errors.map((e) => e.message).join('; '));
  }
  if (!json.data) {
    throw new Error('Storefront API returned no data');
  }
  return json.data;
}

export function getStorefrontContext(
  locals: App.Locals,
  env: ImportMetaEnv,
): StorefrontContext {
  return {
    domain: env.PUBLIC_STORE_DOMAIN,
    token: env.PUBLIC_STOREFRONT_API_TOKEN,
    country: locals.locale.country,
    language: locals.locale.language,
    apiVersion: env.PUBLIC_STOREFRONT_API_VERSION,
  };
}

export const SHOP_NAME_QUERY = `#graphql
  query ShopName($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    shop {
      name
      primaryDomain {
        url
      }
    }
  }
`;

export const HEADER_QUERY = `#graphql
  query Header(
    $country: CountryCode
    $language: LanguageCode
    $headerMenuHandle: String!
  ) @inContext(country: $country, language: $language) {
    shop {
      name
    }
    menu(handle: $headerMenuHandle) {
      id
      items {
        id
        title
        url
      }
    }
  }
`;

export const FOOTER_QUERY = `#graphql
  query Footer(
    $country: CountryCode
    $language: LanguageCode
    $footerMenuHandle: String!
  ) @inContext(country: $country, language: $language) {
    menu(handle: $footerMenuHandle) {
      id
      items {
        id
        title
        url
      }
    }
  }
`;

export const POLICIES_QUERY = `#graphql
  query Policies($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    shop {
      privacyPolicy {
        handle
        title
      }
      shippingPolicy {
        handle
        title
      }
      termsOfService {
        handle
        title
      }
      refundPolicy {
        handle
        title
      }
    }
  }
`;

export const POLICY_QUERY = `#graphql
  fragment Policy on ShopPolicy {
    body
    handle
    id
    title
    url
  }
  query Policy(
    $country: CountryCode
    $language: LanguageCode
    $privacyPolicy: Boolean!
    $refundPolicy: Boolean!
    $shippingPolicy: Boolean!
    $termsOfService: Boolean!
  ) @inContext(language: $language, country: $country) {
    shop {
      privacyPolicy @include(if: $privacyPolicy) {
        ...Policy
      }
      shippingPolicy @include(if: $shippingPolicy) {
        ...Policy
      }
      termsOfService @include(if: $termsOfService) {
        ...Policy
      }
      refundPolicy @include(if: $refundPolicy) {
        ...Policy
      }
    }
  }
`;

export const COLLECTIONS_QUERY = `#graphql
  query Collections($country: CountryCode, $language: LanguageCode, $first: Int!)
    @inContext(country: $country, language: $language) {
    collections(first: $first) {
      nodes {
        id
        handle
        title
        image {
          url
          altText
        }
      }
    }
  }
`;

const PRODUCT_VARIANT_FIELDS = `#graphql
  fragment ProductVariantFields on ProductVariant {
    availableForSale
    id
    title
    image {
      url
      altText
      width
      height
    }
    price {
      amount
      currencyCode
    }
    selectedOptions {
      name
      value
    }
    sku
  }
`;

export const COLLECTION_QUERY = `#graphql
  ${PRODUCT_VARIANT_FIELDS}
  query Collection(
    $country: CountryCode
    $language: LanguageCode
    $handle: String!
    $first: Int!
  ) @inContext(country: $country, language: $language) {
    collection(handle: $handle) {
      id
      handle
      title
      description
      products(first: $first) {
        nodes {
          id
          handle
          title
          tags
          featuredImage {
            url
            altText
            width
            height
          }
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          selectedOrFirstAvailableVariant(ignoreUnknownOptions: true, caseInsensitiveMatch: true) {
            ...ProductVariantFields
          }
          options {
            name
            optionValues {
              name
              firstSelectableVariant {
                ...ProductVariantFields
              }
              swatch {
                color
                image {
                  previewImage {
                    url
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;

export const CATALOG_QUERY = `#graphql
  ${PRODUCT_VARIANT_FIELDS}
  query Catalog($country: CountryCode, $language: LanguageCode, $first: Int!)
    @inContext(country: $country, language: $language) {
    products(first: $first, query: "-tag:Hide") {
      nodes {
        id
        handle
        title
        tags
        featuredImage {
          url
          altText
          width
          height
        }
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
        selectedOrFirstAvailableVariant(ignoreUnknownOptions: true, caseInsensitiveMatch: true) {
          ...ProductVariantFields
        }
        options {
          name
          optionValues {
            name
            firstSelectableVariant {
              ...ProductVariantFields
            }
            swatch {
              color
              image {
                previewImage {
                  url
                }
              }
            }
          }
        }
      }
    }
  }
`;

export const PRODUCTS_BY_IDS_QUERY = `#graphql
  ${PRODUCT_VARIANT_FIELDS}
  query ProductsByIds($ids: [ID!]!, $country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    nodes(ids: $ids) {
      ... on Product {
        id
        title
        handle
        selectedOrFirstAvailableVariant(ignoreUnknownOptions: true, caseInsensitiveMatch: true) {
          ...ProductVariantFields
        }
        options {
          name
          optionValues {
            name
            firstSelectableVariant {
              ...ProductVariantFields
            }
            swatch {
              color
              image {
                previewImage {
                  url
                }
              }
            }
          }
        }
      }
    }
  }
`;

export const PRODUCT_QUERY = `#graphql
  ${PRODUCT_VARIANT_FIELDS}
  query Product(
    $country: CountryCode
    $language: LanguageCode
    $handle: String!
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      id
      handle
      title
      description
      descriptionHtml
      vendor
      tags
      featuredImage {
        url
        altText
        width
        height
      }
      images(first: 10) {
        nodes {
          url
          altText
          width
          height
        }
      }
      options {
        name
        optionValues {
          name
          firstSelectableVariant {
            ...ProductVariantFields
          }
          swatch {
            color
            image {
              previewImage {
                url
              }
            }
          }
        }
      }
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      selectedOrFirstAvailableVariant(ignoreUnknownOptions: true, caseInsensitiveMatch: true) {
        ...ProductVariantFields
        compareAtPrice {
          amount
          currencyCode
        }
      }
      variants(first: 250) {
        nodes {
          ...ProductVariantFields
          compareAtPrice {
            amount
            currencyCode
          }
        }
      }
    }
  }
`;
