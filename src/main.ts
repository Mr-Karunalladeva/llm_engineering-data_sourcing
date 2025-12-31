import { PlaywrightCrawler, Dataset, log } from 'crawlee';
import { Readability } from '@mozilla/readability';
import { JSDOM } from 'jsdom';

// Optimized for your 24-core i9
const crawler = new PlaywrightCrawler({
    maxRequestsPerCrawl: 1000, // Increase this to scrape more pages
    maxConcurrency: 50,       // Adjust based on your internet speed
    
    async requestHandler({ page, request, enqueueLinks }) {
        log.info(`Scraping: ${request.url}`);

        // 1. Wait for the page to actually render (essential for NestJS)
        await page.waitForLoadState('networkidle');

        // 2. Get the full HTML from the browser
        const html = await page.content();

        // 3. Use JSDOM and Readability (No LLM needed)
        const dom = new JSDOM(html, { url: request.url });
        const reader = new Readability(dom.window.document);
        const article = reader.parse();

        if (article) {
            log.info(`✅ Cleaned: ${article.title}`);
            
            await Dataset.pushData({
                title: article.title,
                url: request.url,
                // textContent is the pure text without HTML tags
                content: article?.textContent?.trim(), 
                site: article.siteName,
                excerpt: article.excerpt,
                length: article.length,
                publishedTime: article.publishedTime
            });
        }

        // 4. Find more links to crawl
        await page.waitForSelector('a');
        const links = await page.$$eval('a[href^="/"]', (els) => 
            els.map(el => (el as HTMLAnchorElement).href)
        );

        // Enqueue all other documentation links
        await enqueueLinks({
            globs: [...links],
            exclude: ['https://docs.nestjs.com/support', 'https://docs.nestjs.com/enterprise'],
        });
    },
});

log.info('🚀 Starting NestJS Documentation Scrape...');
await crawler.run(['https://docs.nestjs.com']);
log.info('✅ Scraping complete. Data saved in ./storage/datasets/default');