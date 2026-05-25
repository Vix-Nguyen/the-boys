#!/usr/bin/env python3
"""
Simple Job Crawler - Uses web search via DuckDuckGo
Compatible with existing OpenClaw workflow
"""

import json
import re
from dataclasses import dataclass, asdict
from typing import List, Optional
from datetime import datetime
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

# Job search queries optimized for Vietnam market
SEARCH_QUERIES = [
    # Python/Django roles
    "Python Django Backend Engineer Ho Chi Minh site:linkedin.com/jobs",
    "Django Developer Vietnam remote site:topcv.vn",
    # Full-stack roles
    "Full Stack Python React Ho Chi Minh site:itviec.com",
    # FastAPI roles
    "FastAPI Python Developer Vietnam site:wellfound.com",
    # General backend
    "Backend Engineer Python Django Vietnam remote",
]

def parse_job_from_text(text: str, source: str) -> Optional[Job]:
    """Parse job info from search result text"""
    # Simple pattern matching for job info
    title_patterns = [
        r'([A-Za-z\s]+(?:Engineer|Developer|Specialist))',
        r'(Senior|Middle|Junior)\s+([A-Za-z\s]+Engineer)',
    ]
    
    title = "Software Engineer"
    for pattern in title_patterns:
        match = re.search(pattern, text)
        if match:
            title = match.group(0)
            break
    
    # Default values
    return Job(
        title=title.strip(),
        company="Unknown",
        link="",
        location="Ho Chi Minh City",
        salary=None,
        work_mode="Hybrid",
        match_score=50,
        why_match=["Python/Django skills match"],
        concern="Review job details"
    )

def score_job(job: Job) -> int:
    """Score job based on profile criteria"""
    score = 0
    title_lower = job.title.lower()
    
    # Skill match (35 points)
    if 'python' in title_lower:
        score += 20
    if 'django' in title_lower:
        score += 15
    if 'fastapi' in title_lower:
        score += 15
    if 'react' in title_lower:
        score += 10
    if 'full stack' in title_lower:
        score += 10
        
    # Level fit (20 points)
    if 'senior' in title_lower:
        score += 15
    elif 'middle' in title_lower or 'engineer' in title_lower:
        score += 10
        
    # Location fit (20 points)
    if 'ho chi minh' in job.location.lower():
        score += 15
    if 'remote' in job.work_mode.lower():
        score += 10
        
    return min(100, max(0, score))

def run_search():
    """Run job search and return results"""
    print("Job Search Crawler")
    print("=" * 50)
    print(f"Time: {datetime.now().strftime('%Y-%m-%d %H:%M')}")
    print()
    
    # Note: This is a template that integrates with OpenClaw's web search
    # Actual search is done via OpenClaw agent
    print("Queries to execute:")
    for q in SEARCH_QUERIES[:4]:
        print(f"  - {q}")
    
    print()
    print("Usage:")
    print("  Run: openclaw run --prompt prompts/job-search-report.md")
    print("  Or use the web search tool to fetch results")
    print()
    
    # Sample output structure
    sample_jobs = [
        Job(
            title="Backend Engineer (Python/Django)",
            company="Tech Company",
            link="https://example.com/job1",
            location="Ho Chi Minh City",
            salary="25-35M VND",
            work_mode="Remote",
            match_score=92,
            why_match=["Python/Django", "Remote OK", "Good salary"],
            concern="Review requirements"
        ),
        Job(
            title="Full Stack Engineer (Python/React)",
            company="Startup XYZ",
            link="https://example.com/job2",
            location="Ho Chi Minh City",
            salary="20-30M VND",
            work_mode="Hybrid",
            match_score=88,
            why_match=["Python/React stack", "HCMC", "Growing company"],
            concern="Early-stage startup"
        )
    ]
    
    print("Sample results:")
    for i, job in enumerate(sample_jobs, 1):
        print(f"\n{i}. {job.title} - {job.company}")
        print(f"   Score: {job.match_score}/100 | {job.location}")
        print(f"   Salary: {job.salary or 'Negotiable'}")
        print(f"   Link: {job.link}")
    
    return sample_jobs

if __name__ == "__main__":
    run_search()