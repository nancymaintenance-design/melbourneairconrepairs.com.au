import type { Text } from './content.ts';

export interface RegionScenario {
  title: Text;
  setting: Text;
  approach: Text;
  image: string;
  alt: Text;
  links: readonly { label: Text; path: string }[];
}

export interface RegionGuide {
  scenarioHeading: Text;
  scenarioIntro: Text;
  systemsHeading: Text;
  systemsIntro: Text;
  planHeading: Text;
  planIntro: Text;
  coverageIntro: Text;
  readingHeading: Text;
  readingIntro: Text;
  faqHeading: Text;
  faqIntro: Text;
  enquiryHeading: Text;
  enquiryIntro: Text;
  enquiryLabel: Text;
  scenarios: readonly RegionScenario[];
  systems: readonly { id: string; symptoms: Text; scope: Text }[];
  steps: readonly { title: Text; copy: Text }[];
  questions: readonly { question: Text; answer: Text }[];
  readingSlugs: readonly string[];
  keywordIds: readonly string[];
}
