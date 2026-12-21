import { createFileRoute } from '@tanstack/react-router';
import { RewardsPage } from '@/components/quest-pages';
import { pageHead } from '@/lib/ecoquest';
export const Route = createFileRoute('/rewards')({ head: () => pageHead('My rewards', 'Explore clearly labeled sample gifts and partner offers. All rewards require supervision and eligibility checks.'), component: RewardsPage });
