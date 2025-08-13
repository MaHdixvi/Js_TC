var form = document.querySelector("form");
var name2 = document.getElementById("name");
var submit = document.getElementById("submit");
var reset = document.getElementById("reset");
var h1=document.getElementById("1");
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const fname = sessionStorage.getItem("name");
  fname ? (h1.innerHTML = `your name is ${fname}`) : (h1.innerHTML = `idk`);
});
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fname = sessionStorage.getItem("name");
  fname ? (h1.innerHTML = `your name is ${fname}`) : (h1.innerHTML = `idk`);
});
submit.addEventListener('click', () => {
  sessionStorage.setItem("name",name2.value);
});
reset.addEventListener('click',()=>{
sessionStorage.removeItem("name");
});
