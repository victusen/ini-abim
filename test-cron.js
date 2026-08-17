


import { parseDate } from 'get-cron';

const { minutes, hour, date, month } = parseDate('2026-07-15T23:00:00');

console.log(minutes); // 0 
console.log(hour);  // 23 
console.log(date); // 15 
console.log(month); // 7 

