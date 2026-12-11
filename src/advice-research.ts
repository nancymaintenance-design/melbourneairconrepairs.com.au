import { residentialArticleRevisions,residentialSeriesRevisions } from './advice-research-residential.ts';
import { airsideArticleRevisions,airsideSeriesRevisions } from './advice-research-airside.ts';
import { plantArticleRevisions,plantSeriesRevisions } from './advice-research-plant.ts';
import type { AdviceEditorialRevision } from './advice-research-types.ts';

export const adviceArticleRevisions:readonly AdviceEditorialRevision[]=[...residentialArticleRevisions,...airsideArticleRevisions,...plantArticleRevisions];
export const adviceSeriesRevisions:readonly AdviceEditorialRevision[]=[...residentialSeriesRevisions,...airsideSeriesRevisions,...plantSeriesRevisions];

function revisionMap(items:readonly AdviceEditorialRevision[],expected:number) {
  const index=new Map(items.map(item=>[item.slug,item]));
  if(index.size!==expected || items.length!==expected) throw new Error('Advice revisions must cover each existing page exactly once');
  return index;
}
const articles=revisionMap(adviceArticleRevisions,23);
const series=revisionMap(adviceSeriesRevisions,3);

function required(index:Map<string,AdviceEditorialRevision>,slug:string) {
  const revision=index.get(slug);
  if(!revision) throw new Error('Missing researched advice content: '+slug);
  if(revision.sections.length<5 || revision.sources.length<2) throw new Error('Incomplete researched advice content: '+slug);
  return revision;
}
export const articleRevisionFor=(slug:string)=>required(articles,slug);
export const seriesRevisionFor=(slug:string)=>required(series,slug);
