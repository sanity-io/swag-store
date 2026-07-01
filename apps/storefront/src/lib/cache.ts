export async function withCache<T>(
  caches: Cache | undefined,
  key: string,
  ttlSeconds: number,
  loader: () => Promise<T>,
): Promise<T> {
  if (!caches) return loader();

  const request = new Request(`https://cache.local/${key}`);
  const cached = await caches.default.match(request);
  if (cached) return cached.json() as Promise<T>;

  const value = await loader();
  const response = new Response(JSON.stringify(value), {
    headers: {
      'Cache-Control': `max-age=${ttlSeconds}`,
      'Content-Type': 'application/json',
    },
  });
  await caches.default.put(request, response);
  return value;
}
