const btn = document.getElementById("one");
const h1= document.querySelector("h1")
btn.addEventListener("click", () => {
  // const myObject = {
  //   firstname: "Mohammad",
  //   lastname: "Mohammadi",
  //   isMale: true,
  // };
  var myArray = [
    { firstname: "Mohammad", lastname: "Mohammadi", isMale: true },
    { firstname: "Homa", lastname: "Mohammadi", isMale: false },
    { firstname: "ali", lastname: "Mohammadi", isMale: true }
  ];
 localStorage.setItem("PersonInfo", JSON.stringify(myArray));
 var wow = JSON.parse(localStorage.getItem("PersonInfo"));
 wow
   ? (h1.innerHTML = `hello my name is ${
       wow[0].firstname + "\n" + wow[0].lastname
     } `)
   : (h1.innerHTML = "idk");

});
