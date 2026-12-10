/** Single source of truth for navigation: bottom tabs, drawer and desktop sidebar. */
export const TABS = [
  { to: '/', label: 'Home', icon: 'House' },
  { to: '/explore', label: 'Explore', icon: 'Compass' },
  { to: '/pathways', label: 'Pathways', icon: 'Route' },
  { to: '/saved', label: 'Saved', icon: 'Bookmark' },
  { to: '/profile', label: 'Profile', icon: 'User' }
];

export type NavItem = { to: string; label: string; sub?: string; icon: string };
export const DRAWER: { title: string; items: NavItem[] }[] = [
  { title: 'Clinical navigation', items: [
    { to: '/workspace', label: 'My Clinical Workspace', sub: 'Personalised learning and saved content', icon: 'Layers' }
  ] },
  { title: 'Main library', items: [
    { to: '/trauma', label: 'Trauma Orthopaedics', sub: 'Fractures and trauma', icon: 'Bone' },
    { to: '/cold', label: 'Cold Orthopaedics', sub: 'Elective and subspecialty', icon: 'Activity' },
    { to: '/pathways', label: 'Clinical Pathways', sub: 'Decision-making algorithms', icon: 'Route' },
    { to: '/guidelines', label: 'Guidelines Library', sub: 'International and Indian', icon: 'Library' },
    { to: '/evidence', label: 'Evidence & Research', sub: 'Trials and consensus', icon: 'FlaskConical' }
  ] },
  { title: 'Clinical tools', items: [
    { to: '/tools?s=calculators', label: 'Orthopaedic Calculators', icon: 'Calculator' },
    { to: '/tools?s=classifications', label: 'Classifications & Scores', icon: 'ListTree' },
    { to: '/tools?s=rehab', label: 'Rehabilitation Protocols', icon: 'Dumbbell' },
    { to: '/tools?s=imaging', label: 'Imaging & Investigation Guide', icon: 'ScanLine' }
  ] },
  { title: 'Personal', items: [
    { to: '/saved', label: 'Bookmarks', icon: 'Bookmark' },
    { to: '/workspace', label: 'Recently Viewed', icon: 'History' },
    { to: '/saved?s=offline', label: 'Offline Library', icon: 'Download' },
    { to: '/profile', label: 'Settings', icon: 'Settings' }
  ] }
];
