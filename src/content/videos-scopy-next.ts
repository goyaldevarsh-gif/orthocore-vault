/**
 * Arthroscopy videos found and checked BEFORE their pages exist.
 * Every one is the article's own video on PubMed Central (links only, nothing copied). Each was checked: the video file is attached to the article and its caption names the procedure.
 * When a page goes live, MOVE its entries into VIDEOS (videos.ts), set `topics` to the real page id, and add the ids to VIDEO_GROUPS. `topics` here holds the planned slot, not a page id.
 */
import type { Video } from './videos';

const ARTH = 'Arthroscopy Techniques, on PubMed Central';
const JBJS = 'JBJS Essential Surgical Techniques, on PubMed Central';
const pmc = (id: string) => `https://pmc.ncbi.nlm.nih.gov/articles/PMC${id}/`;
const v = (id: string, title: string, by: string, pmcId: string, note: string, slot: string, source = ARTH): Video => ({ id, title, by, source, url: pmc(pmcId), access: 'free', note, topics: [slot] });

const w = (id: string, title: string, by: string, source: string, url: string, access: 'free' | 'login', note: string, slot: string): Video => ({ id, title, by, source, url, access, note, topics: [slot] });

export const SCOPY_VIDEOS_NEXT: Video[] = [
  /* Knee */
  /* Shoulder */
  v('eats-rc-doublerow', 'Double-row repair of a partial rotator cuff tear', 'Salem H et al., 2018', '5989650', 'Beach chair, microfracture of the tuberosity, left shoulder', 'shoulder-rotator-cuff'),
  v('eats-rc-pasta', 'Repair of a partial articular tear (PASTA) through a bursal split', 'Manoharan A et al., 2021', '8185807', 'Lateral position with traction', 'shoulder-rotator-cuff'),
  v('eats-bankart', 'Knotless Bankart repair with all-suture anchors', 'Lacheta L et al., 2019', '6624186', 'Left shoulder, beach chair, three anchors, step by step', 'shoulder-instability'),
  v('eats-slap2', 'Repair of a type II SLAP lesion in an overhead athlete', 'Stetson WB et al., 2019', '6714522', 'Right shoulder viewed from behind', 'shoulder-slap'),
  v('eats-slap-anchor', 'Type II SLAP repair with suture anchors', 'Hamula M et al., 2017', '5766350', 'Lateral position; landmarks drawn first', 'shoulder-slap'),
  v('eats-biceps-supra', 'Suprapectoral biceps tenodesis, arthroscopic', 'Pratte T et al., 2022', '9520008', 'Narrated, four portals, right shoulder', 'shoulder-biceps'),
  v('eats-biceps-length', 'Biceps tenodesis at the right length and tension', 'Rao AJ et al., 2017', '5709792', 'Left shoulder, lateral position', 'shoulder-biceps'),
  v('est-sad', 'Subacromial decompression and acromioplasty', 'Chalmers PN, Romeo AA (Rush University), 2016', '6145625', 'One video with the article. Checked by the article title and the attached file name only', 'shoulder-subacromial', JBJS),
  v('eats-capsule-360', 'Frozen shoulder: 360° capsular release', 'Cutbush K et al., 2021', '8084753', 'Right shoulder, lateral position; posterior then anterior view', 'shoulder-capsular-release'),
  v('est-capsule-kim', 'Capsular release for a stiff shoulder, in three parts', 'Kim YS et al., 2015', '6221416', 'Rotator interval, anterior capsule, inferior capsule', 'shoulder-capsular-release', JBJS),
  v('eats-chl', 'Coracohumeral ligament release for frozen shoulder', 'Hagiwara Y et al., 2018', '5785948', 'Beach chair, viewed only from behind', 'shoulder-capsular-release'),
  /* Operative technique: JOMI, AAOS, Vumedi */
  w('jomi-acl-btb', 'ACL reconstruction with patellar tendon, anteromedial technique', 'Li X, Orvets ND (Boston University), 2016', 'Journal of Medical Insight', 'https://jomi.com/article/45/arthroscopic-acl-reconstruction-btb-autograft-using-anteromedial-technique', 'login', 'Seven chapters: exam, harvest, tunnels, passage, fixation. The page may ask for an account', 'knee-acl'),
  w('aaos-acl-remnant', 'ACL reconstruction that keeps the remnant, outside-in through the transseptal portal', 'AAOS, 2024 (authors not named on the open page)', 'AAOS Orthopaedic Video Theater', 'https://www.aaos.org/videos/video-detail-page/?id=26937__Videos', 'login', '12 min', 'knee-acl'),
  w('jomi-bankart', 'Arthroscopic Bankart repair through a posterolateral portal', 'Provencher MT (Massachusetts General Hospital), 2014', 'Journal of Medical Insight', 'https://jomi.com/article/5/arthroscopic-bankart-repair-for-anterior-shoulder-instability-using-a-posterolateral-portal', 'login', 'Six chapters. The page may ask for an account', 'shoulder-instability'),
  w('jomi-posterior-labrum', 'Posterior labral tear repair with paralabral cyst decompression', 'Tjoumakaris F (Shore Medical Center), 2014', 'Journal of Medical Insight', 'https://jomi.com/article/3/arthroscopic-repair-of-posterior-labral-tear-with-paralabral-cyst-decompression', 'login', 'The page may ask for an account', 'shoulder-instability'),
  w('aaos-bony-bankart', 'Arthroscopic bony Bankart repair', 'AAOS, 2018 (authors not named on the open page)', 'AAOS Orthopaedic Video Theater', 'https://aaos.org/videos/video-detail-page/20017__Videos', 'login', '17 min, three cases', 'shoulder-instability'),
  w('jomi-cuff-cadaver', 'Rotator cuff repair on a cadaver shoulder, beach chair', 'Vavken P (Smith and Nephew Endoscopy Laboratory), Ali S, 2024', 'Journal of Medical Insight', 'https://jomi.com/article/27/rotator-cuff-repair-cadaver-shoulder', 'login', 'Full-thickness tear, one anchor, three suture arms. The page may ask for an account', 'shoulder-rotator-cuff'),
  w('vumedi-cuff-tips', 'Rotator cuff repair: tips and tricks', 'Kelly JD, Freehill MT, Hoenecke H, for the California Orthopaedic Association, 2021', 'Vumedi', 'https://vumedi.com/video/rotator-cuff-repair-tips-and-tricks/', 'login', 'Needs a free Vumedi account. Only the title and keywords were read', 'shoulder-rotator-cuff'),
];
