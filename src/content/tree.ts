/**
 * How the reader gets to a topic: Joints & Joint Diseases, then the joint, then the topic, then its sub-topics.
 * The menu, Home, the joint pages and Next / Previous all read this list, so a new topic is placed here once.
 * A topic with one page opens directly; a topic with several pages opens to its sub-topics.
 */
export const JOINTS_TITLE = 'Joints & Joint Diseases';

export interface TopicGroup { title: string; ids: string[] }
export interface Joint { category: string; name: string; groups: TopicGroup[] }

export const JOINTS: Joint[] = [
  { category: 'hip-arthroplasty', name: 'Hip', groups: [
    { title: 'Hip osteoarthritis and replacement', ids: ['hip-osteoarthritis-tha'] },
    { title: 'Avascular necrosis of the hip', ids: ['hip-avn'] }
  ] },
  { category: 'knee-arthroplasty', name: 'Knee', groups: [
    { title: 'Knee osteoarthritis', ids: ['knee-osteoarthritis'] },
    { title: 'Total knee replacement', ids: ['tka-approaches', 'tka-bone-cuts-alignment', 'tka-component-rotation', 'tka-gap-balancing', 'tka-patella-final-checks'] }
  ] }
];

/** Every page of a joint, in reading order. */
export const joinedIds = (j: Joint) => j.groups.flatMap((g) => g.ids);
export const jointOf = (topicId: string) => JOINTS.find((j) => joinedIds(j).includes(topicId));
/** "Total knee replacement · 5 parts" style line under a joint. */
export const jointLine = (j: Joint) => j.groups.map((g) => g.title).join(' · ');
