import type { Blog } from '@/features/blogs/types';
export const blogs: Blog[] = [
  { slug: 'a-weekend-in-the-mountains', title: 'A weekend in the mountains, at your own pace', category: 'Mountain notes', image: '/images/destinations/himachal.jpg', excerpt: 'Choose a quieter base, keep the plan light and make time for the view.', readTime: '4 min read', paragraphs: [
    { title: 'Choose less, enjoy more', text: 'A short mountain break feels better when you spend less time changing stays. Pick one base with a few walks, local places to eat and a view you will enjoy waking up to.' },
    { title: 'Leave room in the day', text: 'A village walk, a warm breakfast and a long afternoon can be enough. Keep the route flexible and ask locally about weather, trail access and travel times.' },
    { title: 'Travel thoughtfully', text: 'Carry your litter back, respect quiet places and support small local businesses. Pack suitable layers and confirm your onward journey before you leave.' },
  ] },
  { slug: 'a-slower-side-of-kashmir', title: 'The Kashmir you discover when you slow down', category: 'Destination stories', image: '/images/destinations/kashmir.jpg', excerpt: 'Beyond the postcard views: lake mornings, little cafés and the joy of taking your time.', readTime: '5 min read', paragraphs: [
    { title: 'Leave a little room in the itinerary', text: 'Some of the best travel moments do not fit neatly into a schedule. A quiet morning beside the lake or an extra cup of tea can be as memorable as a full day of sightseeing. Plan a few anchors and leave space between them.' },
    { title: 'Explore with local context', text: 'Ask a local guide about neighbourhood walks and seasonal experiences. Be thoughtful when photographing people, dress for local customs and let the pace of the place guide your day.' },
    { title: 'Pack for changing conditions', text: 'Mountain weather can change quickly. Carry comfortable layers, a rain shell and walking shoes. Confirm current conditions and access with your travel coordinator before setting out.' },
  ] },
  { slug: 'your-first-group-trip', title: 'Your first group trip? Here’s your starting point', category: 'Travel together', image: '/images/destinations/adventure.jpg', excerpt: 'A small guide to packing light, meeting new people and saying yes to a new adventure.', readTime: '4 min read', paragraphs: [
    { title: 'Find a trip that feels like you', text: 'Start with the pace you enjoy. A trekking trip and a beach escape are very different experiences. Read the itinerary, check the daily travel time and ask about the group size before you commit.' },
    { title: 'Bring curiosity, and a little flexibility', text: 'You do not need to know everyone before you leave. Shared breakfasts, roadside stops and evening conversations make introductions easy. Give yourself time to settle in, and respect everyone’s need for personal space.' },
    { title: 'Check the practical details', text: 'Understand room sharing, arrival arrangements and what is included. Keep essential documents, medication and a small day bag with you. Share any accessibility or dietary needs with your coordinator in advance.' },
  ] },
  { slug: 'bali-beyond-the-beaches', title: 'Bali beyond the beaches: a curious traveller’s guide', category: 'Travel inspiration', image: '/images/destinations/bali.jpg', excerpt: 'Rice terraces, creative corners and a slower island rhythm. There’s more to discover.', readTime: '6 min read', paragraphs: [
    { title: 'Make time for the interior', text: 'The coastline is only part of the island’s story. Build in time for Ubud’s surrounding landscapes and creative neighbourhoods. A short walk can reveal more than a packed day of transfers.' },
    { title: 'Be a thoughtful guest', text: 'Follow local guidance at temples and sacred sites, ask before taking portraits and support small businesses when you can. Leave natural places as you found them.' },
    { title: 'Balance exploration with rest', text: 'Island traffic can make distances feel longer than they look. Stay in fewer places, choose a handful of experiences that matter to you and keep a free afternoon for wherever the day takes you.' },
  ] },
];
