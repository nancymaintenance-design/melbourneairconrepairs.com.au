import { route, t } from './content.ts';
import type { Locale, Text } from './content.ts';

export const escape = (value: string) => value.replace(/[&<>"']/g, char =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char] ?? char
);
export const value = (text: Text, locale: Locale) => escape(t(text, locale));
export const link = (label: Text, path: string, locale: Locale, css = '') =>
  '<a class="' + css + '" href="' + route(path, locale) + '">' + value(label, locale) + '</a>';
