import { DEED_TEMPLATE } from "@/data/deedTemplate";
import { nairaToWords, formatNaira } from "@/lib/nairaToWords";
import type { DocumentFormData } from "@/types";

export function buildDocumentHtml(data: DocumentFormData): string {
  const landSize = `${data.landPlots} ${parseInt(data.landPlots) === 1 ? "plot" : "plots"} of ${data.landDimensions}`;
  const landLocation = `${data.landSpecificArea}, ${data.landLga}, ${data.landState} State`;
  const amountWords = nairaToWords(data.amountNaira);
  const amountNumbers = formatNaira(data.amountNaira);

  // Escape only the user-supplied values (not the template HTML itself)
  return DEED_TEMPLATE
    .replace(/\[ASSIGNOR_NAME\]/g, esc(data.assignorName))
    .replace(/\[ASSIGNEE_NAME\]/g, esc(data.assigneeName))
    .replace(/\[ASSIGNOR_ADDRESS\]/g, esc(data.assignorAddress))
    .replace(/\[ASSIGNEE_ADDRESS\]/g, esc(data.assigneeAddress))
    .replace(/\[LAND_SIZE\]/g, esc(landSize))
    .replace(/\[LAND_LOCATION\]/g, esc(landLocation))
    .replace(/\[AMOUNT_WORDS\]/g, esc(amountWords))
    .replace(/\[AMOUNT_NUMBERS\]/g, esc(amountNumbers))
    .replace(/\[DATE_DAY\]/g, esc(data.dateDay))
    .replace(/\[DATE_MONTH\]/g, esc(data.dateMonth))
    .replace(/\[DATE_YEAR\]/g, esc(data.dateYear));
}

/** Escape only text values that go into the document — prevents XSS from form input */
function esc(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
