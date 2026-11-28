import { WEDDING } from "@/lib/config";
import { pageHTML } from "@/lib/markup";

/* Static markup (server component). Poora page server pe ek HTML string ban kar aata hai:
   - load pe layout nahi hilta (sab content pehle se maujood)
   - React ko sirf ek element hydrate karna padta hai (mobile pe fast)
   Content badalna ho to lib/config.js (text) ya lib/markup.js (structure) dekhein.
   initWedding() sirf interactive cheezein chalata hai (countdown, music, intro, animations). */
export default function WeddingMarkup() {
  return <div className="page" dangerouslySetInnerHTML={{ __html: pageHTML(WEDDING) }} />;
}
