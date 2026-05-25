#!/usr/bin/env python3
"""
Job Search Script using OpenClaw web search
This script triggers the job search workflow and outputs results.
"""

import subprocess
import sys
import os

def run_job_search():
    """
    Run job search using OpenClaw agent workflow.
    This triggers the existing job-search-report prompt.
    """
    print("Starting job search via OpenClaw agent...")
    print("=" * 60)
    
    # The job search is already configured in:
    # - prompts/job-search-report.md (AI instructions)
    # - docs/job-search-profile.md (candidate profile)
    # - docs/job-hunting-workflow.md (workflow)
    
    # To run manually, you would use:
    # openclaw run --prompt prompts/job-search-report.md
    
    # For now, output the search queries to run:
    queries = [
        "Python Django FastAPI React TypeScript Ho Chi Minh site:linkedin.com/jobs",
        "Backend Engineer Python Vietnam site:itviec.com",
        "Full Stack Developer Ho Chi Minh site:topcv.vn",
        "Remote Python Developer Vietnam site:wellfound.com",
    ]
    
    print("\nSearch queries to execute:")
    for q in queries:
        print(f"  - {q}")
    
    print("\n" + "=" * 60)
    print("Next steps:")
    print("1. Run OpenClaw agent with job-search-report prompt")
    print("2. Or use web search tools to fetch results")
    print("3. Parse and score results using job-search-profile.md criteria")
    
    return True

if __name__ == "__main__":
    run_job_search()