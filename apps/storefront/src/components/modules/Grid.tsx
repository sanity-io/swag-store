import {PortableText} from '@portabletext/react';
import {portableRichText} from './portableText';
import ProductVariantForm from '@/components/cart/ProductVariantForm';

type ShopifyProduct = {
  id: string;
  title: string;
  handle: string;
  selectedOrFirstAvailableVariant?: any;
  options?: any[];
};

type GridItem = {
  _key: string;
  _type: string;
  productWithVariant?: {
    product?: {
      title?: string;
      handle?: string;
      store?: {
        gid?: string;
        title?: string;
        slug?: {current?: string};
        previewImageUrl?: string;
      };
      category?: {slug?: {current?: string}};
    };
    backgroundColor?: string;
  };
  backgroundColor?: string;
  cta?: {showCta?: boolean; text?: string; url?: string; color?: string};
  body?: any;
};

export function Grid({
  items,
  products = [],
}: {
  items: GridItem[];
  products?: ShopifyProduct[];
}) {
  if (!items?.length) return null;

  return (
    <div className="grid grid-cols-1 800:grid-cols-2 gap-0">
      {items.map((item) => {
        if (item?._type === 'productReference') {
          const product = item.productWithVariant?.product;
          const matched = products.find(
            (p) => p.id === product?.store?.gid,
          );
          return (
            <GridProductItem
              key={item._key}
              product={product}
              shopifyProduct={matched}
              backgroundColor={item.productWithVariant?.backgroundColor || ''}
            />
          );
        }

        if (item?._type === 'gridItem') {
          return (
            <div
              key={item._key}
              className="grid-item text-white p-2 py-0 px-4"
              style={{backgroundColor: 'black'}}
            >
              {item.body && (
                <PortableText value={item.body} components={portableRichText} />
              )}
              {item.cta?.showCta && item.cta?.text && item.cta?.url && (
                <div className="mt-4">
                  <a
                    href={item.cta.url}
                    className="inline-block px-8 py-2 uppercase rounded-[40px] bg-brand-orange text-black h-[56px] md:hover:bg-brand-orange/80"
                  >
                    {item.cta.text}
                  </a>
                </div>
              )}
            </div>
          );
        }

        if (item?._type === 'specialGridItem') {
          return (
            <div
              key={item._key}
              className="w-full h-full grid-item flex items-center justify-center p-2 py-0 px-4"
              style={{backgroundColor: item.backgroundColor || 'black'}}
            >
              {item.cta?.text && (
                <h4 className="uppercase text-white">{item.cta.text}</h4>
              )}
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}

function GridProductItem({
  product,
  backgroundColor,
  shopifyProduct,
}: {
  product?: GridItem['productWithVariant']['product'];
  backgroundColor: string;
  shopifyProduct?: ShopifyProduct;
}) {
  if (!product) return null;
  const slug = product.store?.slug?.current || product.handle;
  const href = slug ? `/products/${slug}` : '#';
  const previewImage = product.store?.previewImageUrl;

  return (
    <div
      className="relative group grid-item w-full"
      style={{backgroundColor}}
    >
      <a className="grid-item relative block" href={href}>
        {previewImage && (
          <img
            alt={product.store?.title || product.title || ''}
            src={previewImage}
            loading="eager"
            className="w-full aspect-square object-cover"
          />
        )}
      </a>
      <div className="absolute bottom-0 opacity-0 800:group-hover:opacity-100 transition-opacity duration-300 p-2 text-center w-full left-0 right-0 z-10">
        {shopifyProduct && (
          <ProductVariantForm
            productOptions={shopifyProduct.options}
            selectedVariant={shopifyProduct.selectedOrFirstAvailableVariant}
            category={product.category?.slug?.current}
          />
        )}
      </div>
    </div>
  );
}
