import { createFileRoute } from '@tanstack/react-router';
import { ProgressPage } from '@/components/quest-pages';
import { pageHead } from '@/lib/ecoquest';
export const Route = createFileRoute('/progress')({ head: () => pageHead('My progress', 'Follow your safe missions, adult review outcomes, and eco learning progress.'), component: ProgressPage });
