/* Pages without a form: pass the campaign code and utm tags the visitor arrived with on to the links,
   so the form they open next saves where they came from (src/scripts/forms/attribution.ts). */
import { carryAttribution } from '../forms/attribution';

carryAttribution();
