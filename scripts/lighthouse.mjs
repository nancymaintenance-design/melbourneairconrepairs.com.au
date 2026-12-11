import { writeFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import lighthouse from 'lighthouse';

const origin = process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:4179';
const port = Number(process.env.LIGHTHOUSE_PORT || '9239');
const browser = await chromium.launch({
  channel:process.env.BROWSER_CHANNEL || 'msedge',
  headless:true,
  args:['--remote-debugging-port=' + port]
});

try {
  const result = await lighthouse(origin, {
    port,
    logLevel:'error',
    output:'json',
    maxWaitForLoad:18000,
    maxWaitForFcp:10000,
    onlyCategories:['performance','accessibility','best-practices','seo']
  });
  if (!result) throw new Error('Lighthouse produced no report.');
  await writeFile('../reports/lighthouse-mobile.json',result.report,'utf-8');
  const scores = Object.fromEntries(Object.entries(result.lhr.categories).map(([key,category])=>[key,Math.round(category.score * 100)]));
  process.stdout.write(JSON.stringify(scores) + '\n');
} finally {
  await browser.close();
}

