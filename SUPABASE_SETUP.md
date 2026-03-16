# Supabase Integration

Your Forward Global Markets project is now linked to Supabase!

## Setup Completed

✅ **Environment Variables** (.env)
- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Public anonymous key for client-side operations
- `SUPABASE_PROJECT_ID` - Project ID (dkviyhcirwiylatalvzo)

✅ **Supabase Client** (src/lib/supabase.ts)
- Pre-configured client ready to use
- Import with: `import { supabase } from '@/lib/supabase'`

✅ **Database Migrations** (supabase/migrations/)
- Initial migration created: `20260316000000_init_waitlist.sql`
- Creates `users_waitlist` table with RLS policies

## Usage Examples

### Add/Read from Waitlist

```typescript
import { supabase } from '@/lib/supabase'

// Add email to waitlist
const { data, error } = await supabase
  .from('users_waitlist')
  .insert([{ email: 'user@example.com' }])

// Get all waitlist members
const { data: members, error } = await supabase
  .from('users_waitlist')
  .select('*')
```

## Deployment

When you're ready to push migrations to production:

1. Update supabase/migrations/ with new SQL files
2. Push to your Supabase project:
   ```bash
   npm install -g supabase
   supabase link --project-ref dkviyhcirwiylatalvzo
   supabase migrations push
   ```

## Docs

- [Supabase JS Client](https://supabase.com/docs/reference/javascript/introduction)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [RLS (Row Level Security)](https://supabase.com/docs/guides/auth/row-level-security)
