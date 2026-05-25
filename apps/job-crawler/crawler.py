#!/usr/bin/env python3
"""
Job Crawler for LinkedIn, ITviec, TopCV
Lightweight script to find Python/Django/FastAPI/React jobs in Vietnam
"""

import requests
import feedparser
import re
from dataclasses import dataclass
from typing import List, Optional
from datetime import datetime
import json
import os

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

class JobCrawler:
    def __init__(self):
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        })
        
    def crawl_linkedin_rss(self) -> List[Job]:
        """Crawl LinkedIn Jobs via RSS (no login required)"""
        jobs = []
        queries = [
            "Python+Django+Ho+Chinh",
            "Backend+Engineer+Python+Vietnam",
            "Full+Stack+Python+React+Ho+Chi+Minh",
            "FastAPI+Developer+Vietnam",
        ]
        
        for query in queries:
            url = f"https://www.linkedin.com/jobs/rss/search/?keywords={query}&location=Vietnam"
            try:
                feed = feedparser.parse(url)
                for entry in feed.entries[:10]:
                    job = self._parse_linkedin_entry(entry)
                    if job:
                        jobs.append(job)
            except Exception as e:
                print(f"LinkedIn RSS error for {query}: {e}")
        
        return jobs
    
    def _parse_linkedin_entry(self, entry) -> Optional[Job]:
        """Parse LinkedIn RSS entry"""
        title = entry.get('title', '')
        
        # Skip non-job entries
        if any(skip in title.lower() for skip in ['internship', 'fresher', 'intern', 'part time']):
            return None
            
        # Extract company from title (format: "Job Title at Company")
        company_match = re.search(r'at\s+(.+)$', title)
        company = company_match.group(1) if company_match else "Unknown"
        
        # Extract location from summary
        summary = entry.get('summary', '') + entry.get('description', '')
        location_match = re.search(r'(Ho Chi Minh|Saigon|VN|Remote|Vietnam)', summary, re.IGNORECASE)
        location = location_match.group(1) if location_match else "Vietnam"
        
        work_mode = "Remote" if "remote" in summary.lower() else "Onsite"
        
        return Job(
            title=entry.get('title', '').replace(f' at {company}', ''),
            company=company,
            link=entry.get('link', ''),
            location=location,
            salary=None,
            work_mode=work_mode,
            match_score=0,
            why_match=[],
            concern=""
        )
    
    def crawl_itviec(self) -> List[Job]:
        """Crawl ITviec job listings"""
        jobs = []
        # ITviec uses query parameters for search
        base_url = "https://itviec.com/tim-kiem-tuyen-dung"
        params = {
            'q': 'Python Django',
            'l': 'Ho Chi Minh',
            'type': 'full_time'
        }
        
        # Note: ITviec requires JavaScript rendering
        # This is a simplified version - in production, use selenium or playwright
        return jobs
    
    def score_job(self, job: Job) -> int:
        """Score job based on profile criteria"""
        score = 0
        
        # Skill match (35 points)
        skill_keywords = ['python', 'django', 'fastapi', 'react', 'typescript', 'javascript']
        title_lower = job.title.lower()
        if any(kw in title_lower for kw in skill_keywords[:3]):  # Python stack
            score += 25
        if any(kw in title_lower for kw in ['react', 'typescript']):
            score += 10
            
        # Level fit (20 points)
        if 'senior' in title_lower or 'middle' in title_lower or 'engineer' in title_lower:
            score += 15
        if 'lead' in title_lower or 'principal' in title_lower:
            score -= 10  # Too senior
            
        # Location fit (20 points)
        if 'ho chi minh' in job.location.lower() or 'saigon' in job.location.lower():
            score += 15
        if 'remote' in job.work_mode.lower() or 'vietnam' in job.location.lower():
            score += 5
            
        return min(100, max(0, score))
    
    def run(self) -> List[Job]:
        """Run all crawlers"""
        all_jobs = []
        
        print("Crawling LinkedIn Jobs...")
        all_jobs.extend(self.crawl_linkedin_rss())
        
        # Deduplicate by link
        seen_links = set()
        unique_jobs = []
        for job in all_jobs:
            if job.link not in seen_links:
                seen_links.add(job.link)
                job.match_score = self.score_job(job)
                unique_jobs.append(job)
        
        return sorted(unique_jobs, key=lambda j: j.match_score, reverse=True)

def main():
    crawler = JobCrawler()
    jobs = crawler.run()
    
    print(f"\nFound {len(jobs)} jobs")
    for i, job in enumerate(jobs[:5], 1):
        print(f"\n{i}. {job.title} - {job.company}")
        print(f"   Score: {job.match_score}/100")
        print(f"   Location: {job.location}")
        print(f"   Link: {job.link}")

if __name__ == "__main__":
    main()