export const missions = [
  { id: 'sort', title: 'Meet your recycling bins', category: 'Learn', description: 'A little sorting practice. A big difference for our planet.', points: 30, minutes: 5, emoji: '♻️', tone: 'mint', action: 'Let’s sort!' },
  { id: 'reuse', title: 'Give a jar a new job', category: 'Reuse', description: 'Turn an empty, safe container into something wonderful.', points: 40, minutes: 10, emoji: '🪴', tone: 'peach', action: 'Let’s create!' },
  { id: 'recycle', title: 'Ready, set, recycle!', category: 'Recycle', description: 'Prepare clean recyclables with a grown-up’s helping hand.', points: 50, minutes: 15, emoji: '🌍', tone: 'sky', action: 'Let’s recycle!' },
];
export const rewards = [
  { id: 'stickers', title: 'Eco hero sticker pack', points: 150, emoji: '🌈', tone: 'peach' },
  { id: 'plant', title: 'Grow your own sunflower', points: 300, emoji: '🌻', tone: 'sun' },
  { id: 'money', title: 'Partner recycling reward', points: 0, emoji: '🤝', tone: 'mint' },
];
export const sortingItems = [
  { name: 'A clean cardboard box', emoji: '📦', bin: 'Paper', explanation: 'Clean, dry cardboard is often collected with paper. Flatten it to save space!' },
  { name: 'An empty plastic bottle', emoji: '🧴', bin: 'Containers', explanation: 'Empty bottles may belong with containers. Ask your grown-up which plastics are accepted locally.' },
  { name: 'A banana peel', emoji: '🍌', bin: 'Food scraps', explanation: 'Food scraps can be composted where a collection or home compost system accepts them.' },
];
export function canAward(kind: string, adult: string, partner: string, alreadyAwarded: boolean) {
  return !alreadyAwarded && adult === 'approved' && (kind !== 'recycle' || partner === 'confirmed');
}
export function canReserve(points: number, cost: number, funded: boolean, stock: number, approved: boolean) {
  return approved && funded && stock > 0 && points >= cost;
}
export function belongsToGroup(assigned: string[], group: string) { return assigned.includes(group); }
export function partnerCanConfirm(assigned: string, requested: string, approved: boolean) { return approved && assigned === requested; }
export function pageHead(title: string, description: string) { return { meta: [{ title: `${title} · EcoQuest` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} · EcoQuest` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }; }
