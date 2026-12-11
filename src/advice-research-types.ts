import type { Text } from './content.ts';

export interface AdviceTechnicalSource {
  label:Text;
  url:string;
  kind:'manufacturer'|'paper'|'forum'|'public';
  supports:Text;
}

export type AdviceSource=Pick<AdviceTechnicalSource,'label'|'url'> & Partial<Pick<AdviceTechnicalSource,'kind'|'supports'>>;

export interface AdviceEditorialRevision {
  slug:string;
  excerpt:Text;
  sections:readonly {heading:Text;copy:Text}[];
  sources:readonly AdviceTechnicalSource[];
}
