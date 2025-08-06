const baseUrl="https://v6.exchangerate-api.com/v6/80fb9d5433e81b2d6e16ddc4/latest/USD";
const dropdowns=document.querySelectorAll("dropdown select")
// import { countryList} from './codes.js';
// for(code in countryList){
//     console.log(code,countryList[code]);
// }

import { countryList } from './codes.js';

for (let code in countryList) {
  console.log(code, countryList[code]);
}
