//Date

let myDate = new Date();
console.log(myDate.toString());
console.log(myDate.toLocaleString());
console.log(myDate.toLocaleDateString());
console.log(typeof myDate);
let myCreatedDate = new Date(2023,0,23);
console.log(myCreatedDate.toDateString());
let myCreatedDate2 = new Date(2023,0,23,10,30,0);
console.log(myCreatedDate2.toLocaleString());


let myTimestamp = Date.now();
console.log(myTimestamp);
console.log(myCreatedDate.getTime());
console.log(Math.floor(Date.now()/1000));


let newDate = new Date();
console.log(newDate.getFullYear());
console.log(newDate.getMonth());
console.log(newDate.getDate());


//`{new Date(year, month, day, hours, minutes, seconds, milliseconds)}`

newDate.toLocaleString("default",  {weekday: "long", year: "numeric", month: "long", day: "numeric"})
