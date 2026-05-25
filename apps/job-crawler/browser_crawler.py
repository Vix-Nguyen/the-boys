#!/usr/bin/env python3
"""
Job Crawler with Browser Automation
Uses Playwright to scrape JavaScript-heavy job sites like ITviec and TopCV
"""

import asyncio
import re
from dataclasses import dataclass, asdict
from typing import List, Optional
import json
from pathlib import Path

@dataclass
class Job:
    title: str
    company: str
    link: str
    location: str
    salary: Optional[str]
    work_mode: str
    match_score: int
    why_match: List[str]
    concern: str

class BrowserJobCrawler:
    def __init__(self):
        self.jobs = []
    
    async def crawl_itviec(self) -> List[Job]:
        """Crawl ITviec using Playwright"""
        from playwright.async_api import async_playwright
        
        jobs = []
        
        async with async_playwright() as p:
            browser = await p.chromium.launch(headless=True)
            page = await browser.new_page()
            
            # ITviec search URL
            urls = [
                "https://itviec.com/tim-kiem-tuyen-dung?keyword=Python+Django&location=Ho+Chi+Minh",
                "https://itviec.com/tim-kiem-tuyen-dung?keyword=Backend+Engineer&location=Vietnam",
                "https://itviec.com/tim-kiem-tuyen-dung?keyword=Full+Stack&location=Ho+Chi+Minh",
            ]
            
            for url in urls:
                try:
                    await page.goto(url, wait_until='networkidle')
                    
                    # Wait for job listings to load
                    await page.wait_for_selector('.job-item', timeout=10000)
                    
                    # Extract job elements
                    job_elements = await page.query_selector_all('.job-item')
                    
                    for el in job_elements[:10]:  # Limit per page
                        try:
                            title_el = await el.query_selector('h3 a')
                            title = await title_el.inner_text() if title_el else "Unknown"
                            link = await title_el.get_attribute('href') if title_el else ""
                            
                            company_el = await el.query_selector('.company-name')
                            company = await company_el.inner_text() if company_el else "Unknown"
                            
                            location_el = await el.query_selector('.location')
                            location = await location_el.inner_text() if location_el else "Vietnam"
                            
                            salary_el = await el.query_selector('.salary')
                            salary = await salary_el.inner_text() if salary_el else None
                            
                            # Skip internships
                            if any(skip in title.lower() for skip in ['intern', 'fresher', 'part time']):
                                continue
                            
                            job = Job(
                                title=title.strip(),
                                company=company.strip(),
                                link=link if link.startswith('http') else f"https://itviec.com{link}",
                                location=location.strip(),
                                salary=salary.strip() if salary else None,
                                work_mode="Onsite" if "hồ chí minh" in location.lower() else "Hybrid",
                                match_score=0,
                                why_match=[],
                                concern=""
                            )
                            jobs.append(job)
                        except Exception as e:
                            print(f"Error parsing job: {e}")
                            continue
                            
                except Exception as e:
                    print(f"Error crawling {url}: {e}")
                    continue
            
            await browser.close()
        
        return jobs
    
    async def crawl_topcv(self) -> List[Job]:
        """Crawl TopCV using Playwright"""
        from playwright.async_api import async_playwright
        
        jobs = []
        
        async with async_playwright() as p:
            browser = await p.chromium.launch(headless=True)
            page = await browser.new_page()
            
            urls = [
                "https://topcv.vn/tim-kiem-cong-viec?keywords=Python+Django&loc=ho-chi-minh",
                "https://topcv.vn/tim-kiem-cong-viec?keywords=Backend&loc=VN",
            ]
            
            for url in urls:
                try:
                    await page.goto(url, wait_until='networkidle')
                    await page.wait_for_selector('.job-item', timeout=10000)
                    
                    job_elements = await page.query_selector_all('.job-item')
                    
                    for el in job_elements[:10]:
                        try:
                            title_el = await el.query_selector('h3 a')
                            title = await title_el.inner_text() if title_el else "Unknown"
                            link = await title_el.get_attribute('href') if title_el else ""
                            
                            company_el = await el.query_selector('.company')
                            company = await company_el.inner_text() if company_el else "Unknown"
                            
                            location_el = await el.query_selector('.location')
                            location = await location_el.inner_text() if location_el else "Vietnam"
                            
                            job = Job(
                                title=title.strip(),
                                company=company.strip(),
                                link=link if link.startswith('http') else f"https://topcv.vn{link}",
                                location=location.strip(),
                                salary=None,
                                work_mode="Onsite",
                                match_score=0,
                                why_match=[],
                                concern=""
                            )
                            jobs.append(job)
                        except Exception as e:
                            print(f"Error parsing TopCV job: {e}")
                            continue
                            
                except Exception as e:
                    print(f"Error crawling TopCV {url}: {e}")
                    continue
            
            await browser.close()
        
        return jobs
    
    def score_job(self, job: Job) -> int:
        """Score job based on profile criteria"""
        score = 0
        title_lower = job.title.lower()
        
        # Skill match (35 points)
        if any(kw in title_lower for kw in ['python', 'django', 'fastapi']):
            score += 25
        if any(kw in title_lower for kw in ['react', 'typescript', 'full stack']):
            score += 10
            
        # Level fit (20 points)
        if 'senior' in title_lower or 'middle' in title_lower or 'engineer' in title_lower:
            score += 15
        if 'lead' in title_lower or 'principal' in title_lower:
            score -= 10
            
        # Location fit (20 points)
        if 'ho chi minh' in job.location.lower() or 'saigon' in job.location.lower():
            score += 15
        if 'remote' in job.work_mode.lower() or 'vietnam' in job.location.lower():
            score += 5
            
        return min(100, max(0, score))
    
    async def run(self) -> List[Job]:
        """Run all crawlers"""
        all_jobs = []
        
        print("Crawling ITviec...")
        all_jobs.extend(await self.crawl_itviec())
        
        print("Crawling TopCV...")
        all_jobs.extend(await self.crawl_topcv())
        
        # Deduplicate
        seen_links = set()
        unique_jobs = []
        for job in all_jobs:
            if job.link not in seen_links:
                seen_links.add(job.link)
                job.match_score = self.score_job(job)
                unique_jobs.append(job)
        
        return sorted(unique_jobs, key=lambda j: j.match_score, reverse=True)

async def main():
    crawler = BrowserJobCrawler()
    jobs = await crawler.run()
    
    print(f"\nFound {len(jobs)} jobs\n")
    for i, job in enumerate(jobs[:5], 1):
        print(f"{i}. {job.title} - {job.company}")
        print(f"   Score: {job.match_score}/100 | {job.location}")
        print(f"   Link: {job.link}\n")
    
    # Save to JSON
    output = [{"title": j.title, "company": j.company, "link": j.link, 
               "score": j.match_score, "location": j.location} for j in jobs]
    Path("results.json").write_text(json.dumps(output, indent=2))
    print("Results saved to results.json")

if __name__ == "__main__":
    asyncio.run(main())