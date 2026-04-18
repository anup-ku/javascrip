const name = "anup"
const repoCount = 50

console.log(name + repoCount +"value");

console.log(`My name is ${name} and my repo count is ${repoCount}`);

const gameName = new String("Cricket -bat - ball - game");

console.log(gameName[0]);

console.log(gameName.__proto__);

console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt('5'));
console.log(gameName.indexOf('e'));

const newString = gameName.substring(0, 5)
console.log(newString);

const anotherString = gameName.slice(-3, 4)
console.log(anotherString);


const newString2 = "   anup      "
console.log(newString2);
console.log(newString2.trim());


const url="https://www.youtube.com/channel/UCW5YeuERMml%20nqo4oq8vwUpg"
console.log(url.replace("%20", "_"));


console.log(url.includes("youtube"));

console.log(gameName.split("-"));
