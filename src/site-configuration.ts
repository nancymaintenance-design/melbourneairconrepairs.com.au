export const productionOrigin = 'https://www.melbourneairconrepairs.com.au';

export function siteConfiguration(env: NodeJS.ProcessEnv = process.env) {
  const production = env.VERCEL_ENV === 'production';
  const origin = production ? productionOrigin
    : new URL(env.SITE_URL || 'http://127.0.0.1:' + (env.PORT || '4179')).origin;
  const indexing = production || (!env.VERCEL_ENV && Boolean(env.SITE_URL) && origin === productionOrigin);
  return { origin, indexing };
}
