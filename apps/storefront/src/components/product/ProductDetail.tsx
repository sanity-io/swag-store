import {useMemo, useState} from 'react';
import {PortableText} from '@portabletext/react';
import {portableRichText} from '@/components/modules/portableText';
import {addLines} from '@/lib/cart-store';

type Money = {amount: string; currencyCode: string};
type SelectedOption = {name: string; value: string};

type Variant = {
  id: string;
  title: string;
  availableForSale: boolean;
  price: Money;
  compareAtPrice?: Money | null;
  image?: {url: string; altText?: string | null} | null;
  selectedOptions: SelectedOption[];
};

type OptionValue = {
  name: string;
  swatch?: {color?: string; image?: {previewImage?: {url?: string}}} | null;
};

type ProductOption = {name: string; optionValues: OptionValue[]};

type Product = {
  title: string;
  vendor?: string;
  descriptionHtml?: string;
  featuredImage?: {url: string; altText?: string | null} | null;
  images?: {nodes: Array<{url: string; altText?: string | null}>};
  options: ProductOption[];
  variants: {nodes: Variant[]};
  selectedOrFirstAvailableVariant?: Variant | null;
};

const ArrowBack = () => (
  <svg className="w-full h-full duration-300 transition-colors" width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M42.1875 25H7.8125" stroke="currentColor" strokeWidth="3.125" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M21.875 10.9375L7.8125 25L21.875 39.0625" stroke="currentColor" strokeWidth="3.125" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function formatMoney(money?: Money | null) {
  if (!money?.amount) return '';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: money.currencyCode || 'USD',
  }).format(Number(money.amount));
}

function Swatch({value}: {value: OptionValue}) {
  const image = value.swatch?.image?.previewImage?.url;
  const color = value.swatch?.color;
  if (!image && !color) return <>{value.name}</>;
  return (
    <span
      aria-label={value.name}
      className="product-option-label-swatch"
      style={{backgroundColor: color || 'transparent'}}
    >
      {image && <img src={image} alt={value.name} />}
    </span>
  );
}

export default function ProductDetail({
  product,
  sanityBody,
  sanityImages = [],
  category,
}: {
  product: Product;
  sanityBody?: unknown;
  sanityImages?: Array<{_key?: string; alt?: string; asset?: {url?: string}}>;
  category?: string | null;
}) {
  const first = product.selectedOrFirstAvailableVariant ?? product.variants.nodes[0];
  const [selected, setSelected] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    (first?.selectedOptions ?? []).forEach((o) => {
      init[o.name] = o.value;
    });
    return init;
  });
  const [loading, setLoading] = useState(false);

  const currentVariant = useMemo(() => {
    return (
      product.variants.nodes.find((v) =>
        v.selectedOptions.every((o) => selected[o.name] === o.value),
      ) ?? first
    );
  }, [selected, product.variants.nodes, first]);

  const heroImage = currentVariant?.image?.url || product.featuredImage?.url;

  const handleAdd = async () => {
    if (!currentVariant) return;
    setLoading(true);
    try {
      await addLines([
        {
          merchandiseId: currentVariant.id,
          quantity: 1,
          attributes: category
            ? [{key: 'category', value: category.toLowerCase()}]
            : undefined,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const available = currentVariant?.availableForSale;

  return (
    <div className="bg-gray grid grid-cols-2 gap-0">
      <button
        type="button"
        onClick={() => window.history.back()}
        className="fixed cursor-pointer 800:hover:text-brand-yellow top-4 w-[60px] h-[60px] 800:w-[80px] 800:h-[80px] z-20 left-4"
        aria-label="Go back"
      >
        <ArrowBack />
      </button>

      <div className="col-span-2 800:col-span-1 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[125%] grid-bg" />
        <div className="relative z-10">
          {heroImage && (
            <img src={heroImage} alt={product.title} className="w-full aspect-square object-contain" />
          )}
          {sanityImages.map((image, index) => {
            const url = image?.asset?.url;
            if (!url) return null;
            return (
              <img
                key={image._key || index}
                src={url}
                alt={image.alt || `Product image ${index + 1}`}
                className="object-cover w-full"
              />
            );
          })}
        </div>
      </div>

      <div className="col-span-2 800:col-span-1">
        <div className="p-4 flex 800:h-[calc(100vh-30px)] 800:sticky top-0 flex-col justify-between">
          <div>
            <h1 className="text-24 800:text-56 font-sans mt-0 leading-none">
              {product.title}
              <br />
              <span className="product-price">
                {currentVariant?.compareAtPrice ? (
                  <span className="product-price-on-sale">
                    <span>{formatMoney(currentVariant.price)}</span>
                    <s>{formatMoney(currentVariant.compareAtPrice)}</s>
                  </span>
                ) : (
                  formatMoney(currentVariant?.price)
                )}
              </span>
            </h1>
          </div>
          <div className="pb-[60px]">
            {sanityBody ? (
              <PortableText value={sanityBody as never} components={portableRichText} />
            ) : product.descriptionHtml ? (
              <div className="shopify-text" dangerouslySetInnerHTML={{__html: product.descriptionHtml}} />
            ) : null}
            <p className="uppercase mt-4">Please allow up to 1-2 weeks for delivery.</p>

            <div className="product-form border-t border-black mt-8">
              {product.options.map((option) => {
                if (option.optionValues.length === 1) return null;
                return (
                  <div
                    className="product-options flex items-center py-2 border-b border-black"
                    key={option.name}
                  >
                    <h5 className="uppercase mr-8">{option.name}</h5>
                    <div className="product-options-grid">
                      {option.optionValues.map((value) => {
                        const isSelected = selected[option.name] === value.name;
                        return (
                          <button
                            type="button"
                            key={option.name + value.name}
                            className="product-options-item px-2"
                            style={{
                              backgroundColor: isSelected ? 'black' : 'transparent',
                              color: isSelected ? 'white' : 'black',
                            }}
                            onClick={() =>
                              setSelected((prev) => ({...prev, [option.name]: value.name}))
                            }
                          >
                            <Swatch value={value} />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="sticky w-full bottom-[40px] col-span-2 -mt-[40px] z-30">
        <button
          type="button"
          disabled={!available || loading}
          onClick={() => void handleAdd()}
          className="w-full bg-brand-green !text-black font-sans text-16 font-bold h-[40px] disabled:opacity-60 md:hover:bg-brand-green/80"
        >
          {loading ? 'Adding…' : available ? 'Add to cart' : 'Sold out'}
        </button>
      </div>
    </div>
  );
}
