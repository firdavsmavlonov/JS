let birthYear = prompt("Tug‘ilgan yilingizni kiriting:");
if (birthYear) {
  let currentYear = new Date().getFullYear();
  let age = currentYear - Number(birthYear);
  console.log("Siz " + age + " yoshdasiz");
} else {
  console.log("Siz yil kiritmadingiz");
}