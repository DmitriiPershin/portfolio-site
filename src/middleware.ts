import {defineMiddleware} from 'astro:middleware';
import {isLanguage} from './lib/language';
export const onRequest=defineMiddleware((context,next)=>{
  const locale = context.params.locale;
  if (locale !== undefined && !isLanguage(locale)) return new Response('Not found', {status: 404});
  context.locals.language = locale ?? 'en';
  return next();
});
