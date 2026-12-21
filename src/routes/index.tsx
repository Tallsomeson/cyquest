import { createFileRoute } from '@tanstack/react-router';
import { DashboardPage } from '@/components/quest-pages';
import { pageHead } from '@/lib/ecoquest';
export const Route = createFileRoute('/')({ head: () => pageHead('My little green adventure', 'Learn, reuse, and recycle with safe, supervised missions. Explore EcoQuest’s sample rewards and grow your eco skills.'), component: DashboardPage });
