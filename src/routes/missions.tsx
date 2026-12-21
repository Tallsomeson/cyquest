import { createFileRoute } from '@tanstack/react-router';
import { MissionsPage } from '@/components/quest-pages';
import { pageHead } from '@/lib/ecoquest';
export const Route = createFileRoute('/missions')({ head: () => pageHead('Explore missions', 'Play a sorting game, try safe reuse activities, and prepare recycling with a grown-up.'), component: MissionsPage });
