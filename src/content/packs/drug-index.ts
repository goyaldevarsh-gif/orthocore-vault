import type { Pack } from './kit';
import { drugNsaid } from './drug-nsaid';
import { drugOpioid, drugNeuro } from './drug-pain-b';
import { drugTopical, drugInject } from './drug-local';
import { drugOsteoporosis, drugRheum, drugSupp } from './drug-bone';
import { drugWhich } from './drug-which';

export const DRUG_PACKS: Pack[] = [drugNsaid, drugOpioid, drugNeuro, drugTopical, drugInject, drugOsteoporosis, drugRheum, drugSupp, drugWhich];
