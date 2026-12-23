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

export const SCOPY_VIDEOS_NEXT: Video[] = [
  /* Knee */
  v('eats-pme-needle', 'Partial medial meniscectomy through two stab incisions', 'Lavender C et al., 2020', '7093705', 'Needle scope, leg holder, tourniquet; the cut itself is the same', 'knee-meniscus-partial'),
  v('eats-meniscus-allinside', 'All-inside repair of a horizontal medial meniscus tear', 'Thaunat M et al., 2018', '6153368', 'Extra posteromedial portal, probing first, then repair', 'knee-meniscus-repair'),
  v('eats-meniscus-outsidein', 'Outside-in meniscus repair, knot on the meniscus side', 'Abdelkafy AM, 2024', '10907913', 'Two needles, mattress stitch, sliding knot', 'knee-meniscus-repair'),
  v('eats-root-medial', 'Medial meniscus root repair: ten pearls', 'Mameri ES et al., 2023', '10390883', 'Transtibial pull-out, from recognition to rehab', 'knee-meniscus-root'),
  v('eats-root-lateral', 'Lateral meniscus root repair with an all-suture anchor', 'Familiari F et al., 2022', '9134100', 'Open-access licence CC BY', 'knee-meniscus-root'),
  v('eats-ramp-2portal', 'Ramp lesion repair through two posteromedial portals', 'Siboni R et al., 2022', '9353068', 'Transnotch view, needle palpation, repair', 'knee-meniscus-ramp'),
  v('eats-ramp-insideout', 'Inside-out repair of ramp lesions', 'DePhillipo NN et al., 2017', '5622282', 'From the ACL reconstruction set-up', 'knee-meniscus-ramp'),
  v('eats-acl-btb', 'ACL reconstruction with patellar tendon, anatomic single bundle', 'Chahla J et al., 2017', '5621867', 'Graft harvest, tunnels, fixation', 'knee-acl'),
  v('eats-acl-transtibial', 'Transtibial ACL reconstruction: tips for an anatomic result', 'Manderle BJ et al., 2021', '8719302', 'Where the tunnels go and how to get them there', 'knee-acl'),
  v('eats-acl-braid', 'Hamstring braid graft for ACL reconstruction', 'Samitier G et al., 2019', '6823734', 'Preparing semitendinosus and gracilis step by step', 'knee-acl'),
  v('eats-pcl-double', 'Double-bundle PCL reconstruction with autograft', 'Ponzo N et al., 2018', '6153390', 'Femoral tunnels first, left knee', 'knee-pcl'),
  v('eats-pcl-quad', 'Quadriceps tendon autograft for PCL reconstruction', 'Germon V et al., 2023', '10265690', 'Transseptal and posteromedial portals, right knee. Open-access licence CC BY', 'knee-pcl'),
  v('eats-oats', 'Osteochondral autograft transfer (OATS), arthroscopic', 'Rowland R et al., 2019', '6713909', 'Defect on the medial femoral condyle, harvest from the sulcus terminalis', 'knee-cartilage'),
  v('eats-microfracture', 'Microfracture of a tibial plateau defect', 'Wang KC et al., 2017', '5793087', 'With a lateral meniscal tear and a cartilage adjunct', 'knee-cartilage'),
  v('eats-mpfl-allograft', 'MPFL reconstruction with allograft, double bundle', 'Rosinski A et al., 2019', '6552203', 'Scans, then the operation, right knee', 'knee-patella'),
  v('eats-mpfl-anchors', 'MPFL reconstruction with all-suture anchors', 'Su F et al., 2024', '10995641', 'Time-stamped captions; starts with the diagnostic scope', 'knee-patella'),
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
];
