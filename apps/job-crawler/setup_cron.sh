#!/bin/bash
# Setup daily job search cron job
# Runs at 8:00 AM every weekday (Mon-Fri)

SCRIPT_DIR="/Users/macos/Projects/agent-startup-lab/apps/job-crawler"
LOG_DIR="/Users/macos/Projects/agent-startup-lab/logs/job-search"
VENV_PYTHON="$SCRIPT_DIR/venv/bin/python3"

# Create log directory if needed
mkdir -p "$LOG_DIR"

# Cron job entry (runs Mon-Fri at 8:00 AM)
# Output goes to daily log with timestamp
CRON_JOB="0 8 * * 1-5 cd $SCRIPT_DIR && $VENV_PYTHON simple_crawler.py >> $LOG_DIR/daily.log 2>&1"

# Check if cron job already exists
(crontab -l 2>/dev/null | grep -q "simple_crawler.py") && echo "Cron job already exists" && exit 0

# Add cron job
(crontab -l 2>/dev/null; echo "$CRON_JOB") | crontab -

echo "Cron job installed!"
echo "Schedule: 8:00 AM Mon-Fri"
echo "Log: $LOG_DIR/daily.log"
echo ""
echo "To verify: crontab -l"
echo "To run manually: $VENV_PYTHON $SCRIPT_DIR/simple_crawler.py"