# Job Crawler

Lightweight job search crawler for Vietnam software engineering positions.

## Setup

```bash
# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

## Usage

### Option 1: Use OpenClaw Agent (Recommended)
```bash
openclaw run --prompt prompts/job-search-report.md
```

### Option 2: Run Simple Crawler
```bash
./venv/bin/python3 simple_crawler.py
```

### Option 3: Run Browser Crawler (requires Playwright browsers)
```bash
./venv/bin/python3 -m playwright install chromium
./venv/bin/python3 browser_crawler.py
```

## Sources

- **LinkedIn Jobs** - Global platform, good for remote roles
- **ITviec** - Vietnam's premier tech job board
- **TopCV** - Large Vietnam job platform
- **Wellfound** - Startup-focused roles

## Output

Results are saved to `results.json` with the following structure:

```json
{
  "title": "Backend Engineer",
  "company": "Company Name",
  "link": "https://...",
  "location": "Ho Chi Minh City",
  "salary": "25-35M VND",
  "score": 92
}
```

## Integration with OpenClaw

The crawler integrates with OpenClaw's existing workflow:

1. `prompts/job-search-report.md` - AI instructions
2. `docs/job-search-profile.md` - Candidate profile
3. `docs/job-hunting-workflow.md` - Search strategy
4. `docs/job-tracker.md` - Job tracking

## Automation

Set up daily cron job:

```bash
# Add to crontab
0 8 * * * cd /Users/macos/Projects/agent-startup-lab/apps/job-crawler && ./venv/bin/python3 simple_crawler.py >> /Users/macos/Projects/agent-startup-lab/logs/job-search/daily.log 2>&1
```