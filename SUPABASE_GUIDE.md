# Supabase Production Setup Guide

Follow these steps to ensure your database is ready for the "Cineflex" launch.

## 1. Create the Watchlist Table
Run the following SQL in your Supabase SQL Editor:

```sql
-- Create watchlist table
CREATE TABLE IF NOT EXISTS watchlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  content_id UUID REFERENCES movies(id) ON DELETE CASCADE,
  UNIQUE(user_id, content_id)
);

-- Create watch_history table
CREATE TABLE IF NOT EXISTS watch_history (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  updated_at TIMESTAMPTZ DEFAULT now(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  content_id UUID REFERENCES movies(id) ON DELETE CASCADE,
  last_position INTEGER DEFAULT 0,
  UNIQUE(user_id, content_id)
);

-- Enable RLS
ALTER TABLE watchlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE watch_history ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only see their own history
CREATE POLICY "Users can view their own history" 
ON watch_history FOR SELECT 
USING (auth.uid() = user_id);

-- Policy: Users can update their own history
CREATE POLICY "Users can update their own history" 
ON watch_history FOR ALL
USING (auth.uid() = user_id);
```

## 2. Update Movies Table
Ensure your `movies` table has the `storage_path` column to enable deletions:

```sql
ALTER TABLE movies ADD COLUMN IF NOT EXISTS storage_path TEXT;
```

## 3. Storage Permissions
Go to **Storage > Buckets > movies** and ensure you have these policies:
1.  **Select**: Public (everyone can read).
2.  **Insert/Delete**: Authenticated users where `(auth.jwt() ->> 'user_metadata')::jsonb ->> 'role' = 'admin'`.

---

## 4. Environment Variables
Make sure your `.env` file in the `frontend` folder has the correct production values before deploying.
