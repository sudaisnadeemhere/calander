 const now = new Date();

const day = now.getDate();
const month = now.toLocaleString('default', { month: 'long' });
const year = now.getFullYear();
const time = now.toLocaleTimeString();

alert(`Today is ${day} ${month}, ${year}.\nCurrent time: ${time}`);
const age = prompt("How old are you?");
if (age && !isNaN(age)) {
  const birthYear = year - parseInt(age);
  alert(`You were probably born in ${birthYear}`);
} else {
  alert("Invalid age entered.");
}
