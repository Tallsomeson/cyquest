import { queryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
export function workspaceOptions(userId: string) { return queryOptions({ queryKey: ['workspace', userId], queryFn: async () => {
  const results = await Promise.all([supabase.from('children').select('*'), supabase.from('groups').select('*'), supabase.from('submissions').select('*').order('created_at', { ascending: false }).limit(100), supabase.from('points_transactions').select('*').order('created_at', { ascending: false }).limit(500), supabase.from('redemption_requests').select('*').order('created_at', { ascending: false }).limit(100), supabase.from('user_roles').select('*'), supabase.from('partners').select('*'), supabase.from('collections').select('*'), supabase.from('reward_offers').select('*')]);
  for (const result of results) if (result.error) throw new Error(result.error.message);
  return { children: results[0].data ?? [], groups: results[1].data ?? [], submissions: results[2].data ?? [], transactions: results[3].data ?? [], requests: results[4].data ?? [], roles: results[5].data ?? [], partners: results[6].data ?? [], collections: results[7].data ?? [], offers: results[8].data ?? [] };
} }); }
