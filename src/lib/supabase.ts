import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://tkwunoahmmxyujvwgsor.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRrd3Vub2FobW14eXVqdndnc29yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgxMjA2MDIsImV4cCI6MjA4MzY5NjYwMn0.EgZ0pVYuD-2nJCJKqgJ7Sd5tsX6SaRE8cSjU5uYTNxk';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
  db: {
    schema: 'public',
  },
  global: {
    headers: {
      'Prefer': 'count=exact',
    },
  },
});
