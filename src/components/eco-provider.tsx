import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
type Activity = { id: string; mission_id: string; title: string; status: string; note: string; points: number; reason: string };
type EcoState = { user: User | null; ready: boolean; demoActivities: Activity[]; demoPoints: number; submitDemo: (id: string, title: string, note: string, points: number) => void; reviewDemo: (id: string, status: string) => void };
const Context = createContext<EcoState | null>(null);
export function EcoProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null); const [ready, setReady] = useState(false);
  const [demoActivities, setActivities] = useState<Activity[]>([]); const [demoPoints, setPoints] = useState(120);
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => { setUser(session?.user ?? null); setReady(true); });
    supabase.auth.getUser().then(({ data: current }) => { setUser(current.user); setReady(true); }).catch(() => setReady(true));
    return () => data.subscription.unsubscribe();
  }, []);
  function submitDemo(id: string, title: string, note: string, points: number) { setActivities(prev => [...prev, { id: crypto.randomUUID(), mission_id: id, title, status: 'pending', note, points, reason: '' }]); }
  function reviewDemo(id: string, status: string) {
    const activity = demoActivities.find(a => a.id === id);
    if (!activity || activity.status === 'approved') return;
    if (status === 'approved' && activity.mission_id !== 'recycle') setPoints(prev => prev + activity.points);
    setActivities(prev => prev.map(a => a.id === id ? { ...a, status, reason: status === 'clarification' ? 'Tell your grown-up a little more about what you did.' : status === 'rejected' ? 'Try again safely with your grown-up.' : '' } : a));
  }
  return <Context.Provider value={{ user, ready, demoActivities, demoPoints, submitDemo, reviewDemo }}>{children}</Context.Provider>;
}
export function useEco() { const value = useContext(Context); if (!value) throw new Error('EcoQuest context is missing'); return value; }
