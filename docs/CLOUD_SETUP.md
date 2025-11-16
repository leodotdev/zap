# Zap - Cloud Supabase Setup

## Project Details

**Project Name**: zap
**Project ID**: mlehpdofuvblcftkjmwm
**Region**: us-east-1
**Status**: Active
**Cost**: $10/month (Pro tier)

## Quick Links

- **Dashboard**: https://supabase.com/dashboard/project/mlehpdofuvblcftkjmwm
- **API URL**: https://mlehpdofuvblcftkjmwm.supabase.co
- **Database**: db.mlehpdofuvblcftkjmwm.supabase.co

## Environment Variables

Your `.env` file has been configured with:
```env
EXPO_PUBLIC_SUPABASE_URL=https://mlehpdofuvblcftkjmwm.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
```

## Database Status

 **Schema Applied**
- 8 tables created with indexes
- Row Level Security (RLS) enabled on all tables
- Triggers configured for updated_at fields

 **Seed Data Loaded**
- 1 venue: The Pool Hall at Red Rooster Overtown (Miami, FL)
- 3 menu categories
- 17 menu items
- 47 modifiers

## Authentication

**Email/Password**: Enabled by default 

To configure:
1. Go to: https://supabase.com/dashboard/project/mlehpdofuvblcftkjmwm/auth/providers
2. Email provider is already enabled
3. Optional: Configure email templates
4. Optional: Enable phone authentication with Twilio

### Customizing Auth Settings

**Email Templates**:
- Go to: Authentication ’ Email Templates
- Customize: Confirmation, Password Reset, Magic Link, etc.

**Phone Auth (Optional)**:
1. Sign up for Twilio: https://www.twilio.com/
2. Get credentials (Account SID, Auth Token, Phone Number)
3. Go to: Authentication ’ Providers ’ Phone
4. Enable and enter Twilio credentials

## Database Access

### Via Supabase Studio
https://supabase.com/dashboard/project/mlehpdofuvblcftkjmwm/editor

### Via SQL Editor
https://supabase.com/dashboard/project/mlehpdofuvblcftkjmwm/sql/new

### Via TypeScript Client
```typescript
import { supabase } from '@/lib/supabase';

// Fetch venues
const { data: venues } = await supabase
  .from('venues')
  .select('*')
  .eq('is_active', true);

// Fetch menu items with modifiers
const { data: items } = await supabase
  .from('menu_items')
  .select(`
    *,
    item_modifiers(*)
  `)
  .eq('category_id', categoryId);
```

## Migrations

All migrations have been applied. If you need to add new migrations:

```bash
# Create new migration file
supabase migration new <name>

# Apply to cloud (option 1: via MCP)
# Use the apply_migration tool

# Apply to cloud (option 2: via dashboard)
# Copy SQL to SQL Editor and run manually
```

## Backups

Pro tier includes:
- Daily automated backups
- Point-in-time recovery
- 7-day backup retention

Access backups: https://supabase.com/dashboard/project/mlehpdofuvblcftkjmwm/database/backups

## Monitoring

**Logs**: https://supabase.com/dashboard/project/mlehpdofuvblcftkjmwm/logs/explorer
**API Logs**: https://supabase.com/dashboard/project/mlehpdofuvblcftkjmwm/logs/postgrest-logs
**Database Performance**: https://supabase.com/dashboard/project/mlehpdofuvblcftkjmwm/database/reports

## Security Advisors

Run advisors to check for security issues:
```typescript
// Use the get_advisors MCP tool
mcp__supabase__get_advisors({
  project_id: 'mlehpdofuvblcftkjmwm',
  type: 'security'
})
```

Or check in dashboard: https://supabase.com/dashboard/project/mlehpdofuvblcftkjmwm/advisors

## Next Steps

1. **Test the connection**:
   ```bash
   npm start
   # App should connect to Supabase cloud
   ```

2. **Create test user**:
   - Open app and sign up with test email
   - Or create via dashboard: Authentication ’ Users ’ Add User

3. **Test data queries**:
   - Browse to venues screen
   - Should see The Pool Hall venue
   - Tap venue to view menu items

4. **Build UI**:
   - Start with venue list screen
   - Build menu grid with categories
   - Create item customization modal
   - Implement cart functionality

## Troubleshooting

**Can't connect?**
- Verify `.env` variables are correct
- Restart Expo dev server: `npm start --clear`
- Check network connection

**RLS policy errors?**
- Check you're authenticated (for orders)
- Verify policy SQL in dashboard
- Test queries in SQL Editor

**Migration issues?**
- View migration history in dashboard
- Check database logs for errors
- Revert via dashboard if needed

## Reference Docs

- [CONTEXT.md](./CONTEXT.md) - Project overview
- [DATABASE.md](./DATABASE.md) - Schema documentation
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Technical architecture
- [FEATURES.md](./FEATURES.md) - Feature specifications
- [SETUP.md](./SETUP.md) - Setup guide (skip local Supabase section)
