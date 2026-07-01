import imageUrlBuilder from '@sanity/image-url';
import type {SanityImageSource} from '@sanity/image-url/lib/types/types';

const PROJECT_ID = import.meta.env.SANITY_PROJECT_ID;
const DATASET = import.meta.env.SANITY_DATASET;

const builder = imageUrlBuilder({projectId: PROJECT_ID, dataset: DATASET});

export function urlForImage(source: SanityImageSource) {
  return builder.image(source);
}
