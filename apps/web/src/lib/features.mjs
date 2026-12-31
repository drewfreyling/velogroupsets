// Production must opt in explicitly at build time.
export const communityEnabled =
  new URL(import.meta.env.SITE).hostname === 'velogroupsets.com'
    ? import.meta.env.PUBLIC_COMMUNITY_ENABLED === 'true'
    : import.meta.env.PUBLIC_COMMUNITY_ENABLED !== 'false';
