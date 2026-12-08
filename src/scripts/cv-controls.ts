import { portfolioPath } from "../lib/language";
import {cvPdfFilename} from "../lib/cv-pdf";
import { gsap } from 'gsap';
import { initOverlays, initMenuFit, initTypeCrossfades, initSectionFeedback, initBorderGlow, initMobileScrollGlow } from './motion';
import { initCardBorders } from "./borders";
import { initCvReveals } from "./cv-motion";
import { motionEase, motionSeconds } from './motion-tokens';
import pdfManifest from '../data/cv-pdf-manifest.json';

type Theme = 'dark' | 'light';
const colors = {dark:{'--color-bg':'#000000','--color-text':'#f6f4ff','--cv-accent':'#b995dc'},light:{'--color-bg':'#f6f4ff','--color-text':'#000000','--cv-accent':'#765592'}};

export async function initCvControls() {
  const root = document.documentElement;
  const lang = root.lang === 'ru' ? 'ru' : 'en';
  const preferenceURL = (theme: string) => {
    const search = new URLSearchParams(location.search);
    search.delete('lang');
    search.set('theme', theme);
    return `${portfolioPath(lang, true)}?${search}`;
  };
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let themeTimeline: gsap.core.Timeline | undefined;
  let disposeBorders: (() => void) | undefined;
  let disposeGlow: (() => void) | undefined;
  const initActionBorders = () => {
    disposeBorders?.();disposeGlow?.();
    if(root.dataset.cvView)return;
    disposeBorders=initCardBorders();
    if(!reduced())disposeGlow=innerWidth<=640?initMobileScrollGlow():initBorderGlow();
  };

  const syncPreferences = () => {
    const theme = root.dataset.cvTheme === 'light' ? 'light' : 'dark';
    const toggle = document.querySelector<HTMLAnchorElement>('.cv-control--theme');
    if (toggle) {
      toggle.href = preferenceURL(theme === 'dark' ? 'light' : 'dark');
      toggle.setAttribute('aria-label', lang === 'ru' ? (theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему') : (theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'));
    }

    document.querySelectorAll<HTMLElement>('[data-pdf-format]').forEach(choice => {
      const url = pdfManifest.approved ? (pdfManifest.variants as Record<string,{url:string}>)[`${lang}-${theme}-${choice.dataset.pdfFormat}`]?.url : undefined;
      if (choice instanceof HTMLAnchorElement) { choice.download=cvPdfFilename(lang,choice.dataset.pdfFormat || "desktop"); if (url) choice.href=url; else {choice.removeAttribute('href');choice.setAttribute('aria-disabled','true');} }
    });
    document.querySelectorAll<HTMLAnchorElement>(".cv-controls .floating-header__cv, [data-site-menu-cv]").forEach(link=>link.href=preferenceURL(theme));
    history.replaceState(history.state, '', preferenceURL(theme) + location.hash);
  };

  const setTheme = (next: Theme) => {
    const properties = Object.keys(colors.dark);
    const current = getComputedStyle(root);
    const start = Object.fromEntries(properties.map(key => [key,current.getPropertyValue(key).trim()]));
    themeTimeline?.kill();
    properties.forEach(key => root.style.setProperty(key,start[key]));
    root.dataset.cvTheme = next;
    const icon = document.querySelector<HTMLImageElement>('.cv-control--theme img');
    const swapIcon = () => {if (icon) icon.src=next === 'dark' ? '/assets/cv-theme-light.svg' : '/assets/cv-theme-dark.svg';};
    const finish = () => {properties.forEach(key => root.style.removeProperty(key));if(icon)gsap.set(icon,{clearProps:'opacity,transform'});};
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', colors[next]['--color-bg']);
    syncPreferences();
    if (reduced()) {swapIcon();finish();return;}
    themeTimeline=gsap.timeline({onComplete:finish});
    themeTimeline.to(root,{...colors[next],duration:motionSeconds('--cv-duration-theme'),ease:motionEase('change')},0);
    if(icon){
      themeTimeline.to(icon,{opacity:0,duration:motionSeconds('--cv-duration-theme-icon'),ease:motionEase('change')},0)
        .call(swapIcon,[],motionSeconds('--cv-duration-theme-icon'))
        .to(icon,{opacity:1,duration:motionSeconds('--cv-duration-theme-icon'),ease:motionEase('change')},motionSeconds('--cv-duration-theme-icon'));
    }
  };

  initOverlays();
  initSectionFeedback();
  initCvReveals();
  document.addEventListener('click',event => {
    const target=event.target instanceof Element ? event.target : null;
    const theme=target?.closest<HTMLAnchorElement>('.cv-control--theme');
    if(theme&&event instanceof MouseEvent&&event.button===0&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){event.preventDefault();setTheme(root.dataset.cvTheme === 'dark' ? 'light' : 'dark');return;}
  });
  window.addEventListener('pageshow',event=>{if(event.persisted)initActionBorders();});
  window.addEventListener('pagehide',()=>{themeTimeline?.kill();disposeBorders?.();disposeGlow?.();});
  await Promise.allSettled([document.fonts.load('16px "Joyride Outline"'),document.fonts.load('16px "Joyride Regular"'),document.fonts.load('16px "LINE Seed JP"')]);
  initMenuFit();initTypeCrossfades();initActionBorders();root.dataset.cvControlsReady='';
}
