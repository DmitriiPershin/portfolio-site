import type {APIRoute} from 'astro';
import {LANGUAGE_KEY, legacyLocaleRedirect} from '../lib/language';

export const GET: APIRoute = ({request, cookies}) =>
  legacyLocaleRedirect(request, cookies.get(LANGUAGE_KEY)?.value, true);
