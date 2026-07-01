import React, {useState} from 'react';
import {addLines} from '@/lib/cart-store';

type Variant = {
  id: string;
  title: string;
  availableForSale: boolean;
};

type OptionValue = {
  name: string;
  firstSelectableVariant?: Variant & {
    swatch?: {color?: string; image?: {previewImage?: {url?: string}}};
  };
};

type ProductOption = {
  name: string;
  optionValues: OptionValue[];
};

type Props = {
  productOptions?: ProductOption[];
  selectedVariant?: Variant | null;
  category?: string | null;
};

function Swatch({
  swatch,
  name,
}: {
  swatch?: {color?: string; image?: {previewImage?: {url?: string}}};
  name: string;
}) {
  const image = swatch?.image?.previewImage?.url;
  const color = swatch?.color;
  if (!image && !color) return <>{name}</>;
  return (
    <div
      aria-label={name}
      className="product-option-label-swatch"
      style={{backgroundColor: color || 'transparent'}}
    >
      {image && <img src={image} alt={name} />}
    </div>
  );
}

export default function ProductVariantForm({
  productOptions = [],
  selectedVariant,
  category,
}: Props) {
  const [currentVariant, setCurrentVariant] = useState<Variant | null | undefined>(
    selectedVariant,
  );
  const [variantSelected, setVariantSelected] = useState(
    productOptions.every((option) => option.optionValues.length === 1),
  );
  const [loading, setLoading] = useState(false);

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

  return (
    <div className="product-form">
      {productOptions.map((option) => {
        if (option.optionValues.length === 1) return null;
        return (
          <div className="product-options font-sans font-bold" key={option.name}>
            <h5 className="uppercase sr-only">{option.name}</h5>
            <div className="flex gap-x-1 w-full justify-between mb-0">
              {option.optionValues.map((value) => {
                const v = value.firstSelectableVariant;
                const available = v?.availableForSale;
                return (
                  <button
                    type="button"
                    key={option.name + value.name}
                    className={`product-options-item cursor-pointer w-full h-[34px] bg-black text-white md:hover:!bg-brand-yellow md:hover:text-black px-2 py-1 ${
                      !available ? 'opacity-30 cursor-not-allowed' : ''
                    } ${variantSelected ? 'hidden' : ''}`}
                    onClick={() => {
                      if (available && v) {
                        setVariantSelected(true);
                        setCurrentVariant(v);
                      }
                    }}
                  >
                    <Swatch swatch={v?.swatch} name={value.name} />
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {variantSelected && (
        <div className="flex items-center justify-between gap-2">
          {productOptions[0]?.optionValues.length > 1 && (
            <button
              type="button"
              onClick={() => setVariantSelected(false)}
              className="text-white bg-brand-orange px-4 py-2"
            >
              {currentVariant?.title}
            </button>
          )}
          <div className="w-full">
            <button
              type="button"
              disabled={!currentVariant?.availableForSale || loading}
              onClick={() => void handleAdd()}
              className="w-full h-[34px] bg-black text-white uppercase md:hover:bg-brand-yellow md:hover:text-black disabled:opacity-30"
            >
              {currentVariant?.availableForSale ? 'Add to cart' : 'Sold out'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
