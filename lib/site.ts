// Site-wide constants. This file must stay a plain (non-client) module:
// anything imported from a 'use client' file becomes a client reference
// object in server code, which broke sitemap/robots/canonical URLs.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://airfryersbuy.com';
export const SITE_NAME = 'AirFryersBuy.com';
export const AUTHOR_NAME = 'AirFryersBuy Editorial Team';