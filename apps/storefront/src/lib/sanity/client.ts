import {createClient} from '@sanity/client';

const DEFAULT_API_VERSION = '2025-08-27';

export function createSanityClient(env: ImportMetaEnv, preview = false) {
  const apiVersion = env.SANITY_API_VERSION?.trim() || DEFAULT_API_VERSION;

  return createClient({
    projectId: env.SANITY_PROJECT_ID,
    dataset: env.SANITY_DATASET,
    apiVersion,
    token: env.SANITY_API_TOKEN,
    useCdn: !preview,
    perspective: preview ? 'previewDrafts' : 'published',
  });
}
