# Cron Job Setup for Daily Job Search

## Schedule
- **Time:** 8:00 AM every weekday (Mon-Fri)
- **Timezone:** Asia/Saigon (Ho Chi Minh City)

## Cron Entry
```cron
0 8 * * 1-5 cd /Users/macos/Projects/agent-startup-lab/apps/job-crawler && ./venv/bin/python3 simple_crawler.py >> /Users/macos/Projects/agent-startup-lab/logs/job-search/daily.log 2>&1
```

## Manual Installation

```bash
# Create cron entry
(crontab -l 2>/dev/null; echo "0 8 * * 1-5 cd /Users/macos/Projects/agent-startup-lab/apps/job-crawler && ./venv/bin/python3 simple_crawler.py >> /Users/macos/Projects/agent-startup-lab/logs/job-search/daily.log 2>&1") | crontab -

# Verify
crontab -l
```

## Log Location
- **Daily logs:** `/Users/macos/Projects/agent-startup-lab/logs/job-search/daily.log`
- **Results:** Saved to `logs/job-search/YYYY-MM-DD-report.md`

## Alternative: OpenClaw Agent
The job search can also be triggered via OpenClaw agent:

```bash
openclaw run --prompt prompts/job-search-report.md
```

## Manual Run
```bash
cd /Users/macos/Projects/agent-startup-lab/apps/job-crawler
./venv/bin/python3 simple_crawler.py
```