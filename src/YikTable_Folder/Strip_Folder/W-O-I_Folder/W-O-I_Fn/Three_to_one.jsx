export default function Three_to_one(strip3) {
let s = '';
  switch (strip3) {
  case '111':
    s = '1';
    break;
  case '011':
    s = '2';
    break;
  case '101':
    s = '3';
    break;
  case '001':
    s = '4';
    break;
  case '110':
    s = '5';
    break;
  case '010':
    s = '6';
    break;
  case '100':
    s = '7';
    break;
  case '000':
    s = '8';
    break;
  default:
    s='';
}
return s;
}