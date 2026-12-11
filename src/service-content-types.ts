import type { Text } from './content.ts';

export type ServiceLink = { label: Text; path: string };
export type ServiceWork = { title: Text; text: Text };
export interface ServiceSection {
  id: string;
  title: Text;
  intro: Text;
  work: readonly ServiceWork[];
  benefit: Text;
  keywordIds: readonly string[];
  related?: readonly ServiceLink[];
}
export interface ServiceContent {
  slug: string;
  heading: Text;
  subtitle: Text;
  intro: Text;
  sections: readonly ServiceSection[];
  quote: { title: Text; text: Text; points: readonly Text[] };
  handover: { title: Text; text: Text; checks: readonly Text[] };
}
