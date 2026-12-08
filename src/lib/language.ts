export type Language = 'en' | 'ru';
export const LANGUAGE_KEY = 'portfolio-language';
export const isLanguage = (value: string | undefined): value is Language => value === 'en' || value === 'ru';
export const portfolioPath = (language: Language, cv = false) => `/${language}${cv ? '/cv' : ''}`;
const supported = (value: string | null | undefined): Language | undefined => {
  const code=value?.trim().toLowerCase().split('-')[0];return code==='en'||code==='ru'?code:undefined;
};
export function resolveLanguage(explicit?:string|null,saved?:string|null,languages:readonly string[]=[]):Language {
  return supported(explicit)||supported(saved)||languages.map(supported).find(Boolean)||'en';
}
export function requestLanguage(request:Request,cookie?:string):Language {
  const languages=(request.headers.get('accept-language')||'').split(',').map((entry,index)=>{
    const [code,...parameters]=entry.trim().split(';');const quality=parameters.find(value=>value.trim().startsWith('q='));
    return {code,q:quality?Number(quality.trim().slice(2)):1,index};
  }).filter(entry=>Number.isFinite(entry.q)&&entry.q>0).sort((a,b)=>b.q-a.q||a.index-b.index).map(entry=>entry.code);
  return resolveLanguage(new URL(request.url).searchParams.get('lang'),cookie,languages);
}
export function legacyLocaleRedirect(request: Request, cookie?: string, cv = false) {
  const search = new URL(request.url).searchParams;
  search.delete('lang');
  const query = search.toString();
  return new Response(null, {
    status: 302,
    headers: {
      Location: portfolioPath(requestLanguage(request, cookie), cv) + (query ? `?${query}` : ''),
      Vary: 'Accept-Language, Cookie',
      'Cache-Control': 'private, no-store',
    },
  });
}
