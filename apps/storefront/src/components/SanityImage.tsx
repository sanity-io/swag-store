import {urlForImage} from '@/lib/sanity/image';

type Props = {
  image: unknown;
  alt?: string;
  width?: number;
  height?: number;
  className?: string;
  containerClasses?: string;
  loading?: 'eager' | 'lazy';
};

export default function SanityImage({
  image,
  alt = '',
  width = 800,
  height,
  className = 'w-full h-auto',
  containerClasses = '',
  loading = 'lazy',
}: Props) {
  if (!image) return null;

  let src: string | undefined;
  try {
    let b = urlForImage(image as never).width(width).auto('format');
    if (height) b = b.height(height);
    src = b.url();
  } catch {
    src = undefined;
  }

  if (!src) return null;

  return (
    <span className={containerClasses}>
      <img src={src} alt={alt} loading={loading} className={className} />
    </span>
  );
}
