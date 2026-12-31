// Per-language content for the long-form blog articles. Each post owns one
// file exporting { en, 'zh-Hans', 'zh-Hant', ja }. They are merged here under
// a camelCase key derived from the post slug, e.g. 'm-mode' -> mMode.
import hermes from './hermes.js';
import hiro from './hiro.js';
import mMode from './mMode.js';
import grandHotelTaipei from './grandHotelTaipei.js';
import housedRedesign from './housedRedesign.js';
import policyTimeMachine from './policyTimeMachine.js';
import graveyardShift from './graveyardShift.js';
import parkHyattNingbo from './parkHyattNingbo.mjs';
import ritzCarltonNanjing from './ritzCarltonNanjing.mjs';

export const postTranslations = {
  parkHyattNingbo, ritzCarltonNanjing, hermes, hiro, mMode,
  grandHotelTaipei, housedRedesign, policyTimeMachine, graveyardShift,
};

const LANGS = ['en', 'zh-Hans', 'zh-Hant', 'ja'];

export const postsContent = LANGS.reduce((acc, lang) => {
  acc[lang] = {};
  for (const [key, src] of Object.entries(postTranslations)) {
    acc[lang][key] = src[lang] || src.en;
  }
  return acc;
}, {});
