-- Add campaign tracking to guide_leads
-- Existing rows (all from /top-10-mistakes) will be NULL → drip-cron defaults to nssa-retention
ALTER TABLE guide_leads ADD COLUMN IF NOT EXISTS campaign text;
CREATE INDEX IF NOT EXISTS guide_leads_campaign_idx ON guide_leads (campaign);
