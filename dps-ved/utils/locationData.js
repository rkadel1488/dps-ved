import { State, City } from 'country-state-city';
import { provinces as nepalProvinces, getDistrictsByProvince, getMunicipalitiesByDistrict } from 'nepali-location';

export const countries = [
  "Nepal", "India", "China", "Bangladesh", "Bhutan", 
  "Pakistan", "Sri Lanka", "Maldives", "Afghanistan",
  "USA", "UK", "Australia", "Canada", "Other"
];

export const nationalities = [
  "Afghan", "Albanian", "Algerian", "American", "Andorran", "Angolan", "Antiguans", "Argentinean", "Armenian", "Australian", 
  "Austrian", "Azerbaijani", "Bahamian", "Bahraini", "Bangladeshi", "Barbadian", "Barbudans", "Batswana", "Belarusian", "Belgian", 
  "Belizean", "Beninese", "Bhutanese", "Bolivian", "Bosnian", "Brazilian", "British", "Bruneian", "Bulgarian", "Burkinabe", 
  "Burmese", "Burundian", "Cambodian", "Cameroonian", "Canadian", "Cape Verdean", "Central African", "Chadian", "Chilean", "Chinese", 
  "Colombian", "Comoran", "Congolese", "Costa Rican", "Croatian", "Cuban", "Cypriot", "Czech", "Danish", "Djibouti", 
  "Dominican", "Dutch", "East Timorese", "Ecuadorean", "Egyptian", "Emirian", "Equatorial Guinean", "Eritrean", "Estonian", "Ethiopian", 
  "Fijian", "Filipino", "Finnish", "French", "Gabonese", "Gambian", "Georgian", "German", "Ghanaian", "Greek", 
  "Grenadian", "Guatemalan", "Guinea-Bissauan", "Guinean", "Guyanese", "Haitian", "Herzegovinian", "Honduran", "Hungarian", "I-Kiribati", 
  "Icelander", "Indian", "Indonesian", "Iranian", "Iraqi", "Irish", "Israeli", "Italian", "Ivorian", "Jamaican", 
  "Japanese", "Jordanian", "Kazakhstani", "Kenyan", "Kittian and Nevisian", "Kuwaiti", "Kyrgyz", "Laotian", "Latvian", "Lebanese", 
  "Liberian", "Libyan", "Liechtensteiner", "Lithuanian", "Luxembourger", "Macedonian", "Malagasy", "Malawian", "Malaysian", "Maldivan", 
  "Malian", "Maltese", "Marshallese", "Mauritanian", "Mauritian", "Mexican", "Micronesian", "Moldovan", "Monacan", "Mongolian", 
  "Moroccan", "Mosotho", "Motswana", "Mozambican", "Namibian", "Nauruan", "Nepalese", "New Zealander", "Ni-Vanuatu", "Nicaraguan", 
  "Nigerien", "North Korean", "Northern Irish", "Norwegian", "Omani", "Pakistani", "Palauan", "Panamanian", "Papua New Guinean", "Paraguayan", 
  "Peruvian", "Polish", "Portuguese", "Qatari", "Romanian", "Russian", "Rwandan", "Saint Lucian", "Salvadoran", "Samoan", 
  "San Marinese", "Sao Tomean", "Saudi", "Scottish", "Senegalese", "Serbian", "Seychellois", "Sierra Leonean", "Singaporean", "Slovakian", 
  "Slovenian", "Solomon Islander", "Somali", "South African", "South Korean", "Spanish", "Sri Lankan", "Sudanese", "Surinamer", "Swazi", 
  "Swedish", "Swiss", "Syrian", "Taiwanese", "Tajik", "Tanzanian", "Thai", "Togolese", "Tongan", "Trinidadian or Tobagonian", 
  "Tunisian", "Turkish", "Tuvaluan", "Ugandan", "Ukrainian", "Uruguayan", "Uzbekistani", "Venezuelan", "Vietnamese", "Welsh", 
  "Yemenite", "Zambian", "Zimbabwean"
];

const countryIsoMap = {
  "India": "IN",
  "China": "CN",
  "Bangladesh": "BD",
  "Bhutan": "BT",
  "Pakistan": "PK",
  "Sri Lanka": "LK",
  "Maldives": "MV",
  "Afghanistan": "AF",
  "USA": "US",
  "UK": "GB",
  "Australia": "AU",
  "Canada": "CA"
};

const capitalize = (str) => {
  if (!str) return "";
  return str.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
};

export const getProvinces = (country) => {
  if (!country) return [];
  if (country === "Nepal") {
    return nepalProvinces.map(p => ({ value: p, label: capitalize(p) }));
  }
  const isoCode = countryIsoMap[country];
  if (isoCode) {
    return State.getStatesOfCountry(isoCode).map(s => ({ value: s.name, label: s.name, iso: s.isoCode }));
  }
  return [];
};

export const getDistricts = (country, provinceValue) => {
  if (!country || !provinceValue) return [];
  if (country === "Nepal") {
    const districts = getDistrictsByProvince(provinceValue.toLowerCase());
    if (districts) {
      return districts.map(d => ({ value: d, label: capitalize(d) }));
    }
    return [];
  }
  const isoCode = countryIsoMap[country];
  if (isoCode) {
    const stateObj = State.getStatesOfCountry(isoCode).find(s => s.name === provinceValue);
    if (stateObj) {
      return City.getCitiesOfState(isoCode, stateObj.isoCode).map(c => ({ value: c.name, label: c.name }));
    }
  }
  return [];
};

export const getMunicipalities = (country, districtValue) => {
  if (!country || !districtValue) return [];
  if (country === "Nepal") {
    const municipalities = getMunicipalitiesByDistrict(districtValue.toLowerCase());
    if (municipalities) {
      return municipalities.map(m => ({ value: m, label: capitalize(m) }));
    }
    return [];
  }
  // For India and other countries, city/municipality is basically equivalent in the library, 
  // so we can either return empty or a generic 'Not Applicable' since district is the city level here.
  return [{ value: 'N/A', label: 'Not Applicable' }];
};
