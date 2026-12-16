import NepaliDateModule from "nepali-date-converter";
const NepaliDate = NepaliDateModule.default || NepaliDateModule;
/**
 * Converts a Gregorian (AD) date to Nepali (BS) date.
 * @param {string|Date} adDate - Date in YYYY-MM-DD or standard Date object.
 * @returns {string} - BS date in YYYY-MM-DD format.
 */
export function adToBs(adDate) {
  if (!adDate) return "";
  try {
    const dateObj = new Date(adDate);
    if (isNaN(dateObj.getTime())) return "";
    const nepaliDate = new NepaliDate(dateObj);
    return nepaliDate.format("YYYY-MM-DD");
  } catch (error) {
    return "";
  }
}

/**
 * Converts a Nepali (BS) date to Gregorian (AD) date.
 * @param {string} bsDateStr - BS date string in YYYY-MM-DD format.
 * @returns {string} - AD date in YYYY-MM-DD format.
 */
export function bsToAd(bsDateStr) {
  if (!bsDateStr) return "";
  try {
    const [year, month, day] = bsDateStr.split("-").map(Number);
    if (!year || !month || !day) return "";
    const nepaliDate = new NepaliDate(year, month - 1, day);
    const englishDate = nepaliDate.toJsDate();
    
    // Format to YYYY-MM-DD
    const adYear = englishDate.getFullYear();
    const adMonth = String(englishDate.getMonth() + 1).padStart(2, "0");
    const adDay = String(englishDate.getDate()).padStart(2, "0");
    
    return `${adYear}-${adMonth}-${adDay}`;
  } catch (error) {
    return "";
  }
}
