//first session of js : printing and declaring varriables
//way of printing:
// console.log("Hello World");
// document.write("Hello world");
// window.alert("Hello world");
//*
//declaring and printing:
// var name1;
// name1 = 1;
// console.log(name1);
// var name2 = 2;
// console.log(name2);
// var name3, name4;
// //*
// //having space between means nothing in declaring varriables **but it means in ("")such as
// var name="mahdi";
//but:
// console.log("salaaaaaaaaaaaaaam            khobiiiiiiii");
//operators
// var a, b, c, d;
// a = 2;
// b = 3;
// c = a + b;
// d = a - b;
// console.log(c, d);
// d = a / b;
// c = a % b;
// console.log(c, d);
// a += b;a=a+b;
// b -= a;
// c %= d;
// d /= c;
// console.log(a, b, c, d);
// //done

// //second session : Data Types
// //nuberic:
// var number = 15;
// //string:
// var name = "mahdi";
// //combined(Multiple varriables):
// var var1 = 1 - 1 + "mahdi";
// var var2 = "mahdi" + 1 - 1;
// //var1 != var2 برابر نیستند زیرا عملیات ما از چپ به راست شناسایی میشود
// //objects:
// var Person = { FirstName: "mahdi", LastName: "shahmoradi" };
// console.log(Person.FirstName + " " + Person.LastName);
// //booleans:
// var isFalse = true;
// var isDead = false;
// //conditions:
// var isEqual = isFalse == isDead;
// var isBigger = 10 >= 13;
// var isSmaller = 13 <= 13;
// var isnotEqual = isFalse != isDead;

// //session 3 :

// //Arrays:
// var var4 = [1, 2, 3, 4, 5];
// console.log(var4[0]);
// //شمارش جایگاه آن ها از 0 شروع می شود و یا همان اعداد حسابی است
// //Declaring Array:
// var var5 = [0, 1, 2, 3, 4, 5];
// var var6 = new Array("mahdi", "ali", "mohammad");
// //Array in js can include any type of varriables:
// var var7 = [0, "mahdi", false, Person.FirstName];
// //Array Functions:
// //reverse function:
// var7.reverse(); //وارون کردن جایگاه عضو ها از اول به آخر به آخر به اول
// //add and delete for first index:
// var7.shift(); //اولین عضو را از ارایه را حذف میکند
// var7.unshift(Person.LastName); //  مقدار را  به آرایه اضافه میکند. و از جایگاه اول اضافه میکند
// //add and delte for last index:
// var7.pop(); //از آخر عضو را حذف میکند
// var7.push(19); //از آخر اضافه میکند
// //copy array:
// var8 = var7.slice();
// //search:
// var result = var8.indexOf(false, 0);
// //indexof(مقدار ,start index)
// //Join(فاصله بین آرایه ها چه مقداری بگذارد(جدا کننده))
// var7.join("|");
// var8.join("-");
// //end of sessions 4
// //Condtions in js:
// /*

// if(condition)
// {


// };
// else
// {


// }
// */
// var num1 = 1;
// var num2 = 2;

// if (num1 == num2) {
//   console.log("Equal");
// } else {
//   console.log("not Equal");
// }

// var num1 = "1";
// var num2 = 2;

// if (num1 == num2) {
//   console.log("Equal");
// } else {
//   console.log("not Equal");
// }

// var num1 = "1";
// var num2 = 2;
// // ===  استفاده میکنیم از  Data type  برای دقت بیشتر در
// if (num1 == +num2) {
//   console.log("Equal");
// } else {
//   console.log("not Equal");
// }

// var num1 = 1;
// var num2 = 2;

// if (num1 > num2) {
//   console.log("num1 is bigger than num2");
// } else {
//   console.log("num2 is bigger than num1");
// }

// var num1 = 1;
// var num2 = 2;

// if (num1 < num2) {
//   console.log("num2 is bigger than num1");
// } else {
//   console.log("num1 is bigger than num2");
// }
// //  >  <  <=  >= != == ===
// //ternary:  (condition)? ..... : .... ;
// var ternary =
//   num1 < num2 ? "num2 is bigger than num1" : "num1 is bigger than num2";

// //switch case
// /*
// var ....= ...;
// switch(....){
// case ... :

// do something

// break;/default;


// case ... :
// do something

// break;/default;


// .
// .
// .


// };
// */
// var day = new Date().getDay();
// switch (day) {
//   case 0:
//     console.log("today is Saturday");
//     break;
//   case 1:
//     console.log("today is Sunday");
//     break;
//   case 2:
//     console.log("today is Monday");
//     break;
//   case 3:
//     console.log("today is tuesday");
//     break;
//   case 4:
//     console.log("today is Wendsday");
//     break;
//   case 5:
//     console.log("today is thursday");
//     break;
//   case 6:
//     console.log("today is Friday");
//     break;

//   default:
//     console.log("I Have NO Information");
// }
// //Functions:
// //declaring function:
// function sayhello() {
//   console.log("hello world");
// }
// //using function
// sayhello;
// //constructors
// function fullName(a, b) {
//   var sum = a + " " + b;
//   console.log(sum);
// }
// function Minus(a, b) {
//   var minus;
//   a >= b ? (minus = a - b) : (minus = b - a);
//   console.log(minus);
// }
// fullName(Person.FirstName, Person.LastName);
// Person.FirstName = "mohammad mahdi"; //تغییری در تابع ایجاد نمی گردد
// Minus(15, 19);
// //tip اولویت بندی اجرای دستور خط به خط است حواستان باشد بعد فراخوانی تابع مقدار ورودی های آن را عوض نکنید زیرا نتیجه آن گاه با مقدار قبلی صورت میگیرد
// //return in functions:
// function Minus(a, b) {
//   var minus;
//   a >= b ? (minus = a - b) : (minus = b - a);
//   return minus;
// }
// var result = Minus(10, 2);
// //Annonymos Functions:
// var Biggernumber = function (a, b) {
//   var num;
//   a >= b ? (num = a) : (num = b);
//   return num;
// };
// console.log(Biggernumber(32, 40));
// //immediately Functions:
// var Biggernumber = (function (a, b) {
//   var num;
//   a >= b ? (num = a) : (num = b);
//   return num;
// })(32, 40);
// console.log(Biggernumber);
// //done*
// //const and let and type of var:
// var var8 = "I'm global varriable"; //global var
// function print() {
//   var var9 = "I'm local varriable"; //local var
// }
// //if you have nested and reapeted name var you should use :let
// function printName() {
//   let name = "beni";
//   console.log(name);
//   if (name == "beni") {
//     let name = "mahdi";
//     console.log(name);
//   }
// }
// printName();
// //if you need a varriable that doesn't change in results use const:
// const p = 3.14;
// console.log(p);
// //done
// //Objects:
//first way:
// var Personss = {
//   FirstName: "mahdi",
//   LastName: "shahmoradi",
//   Age: 19,
//   Views: 0,
//   UpdateViews: function () {
//     return ++Personss.Views;
//   },
// };
// console.log(Personss);
// Personss.EyeColor="brown"
// Personss.UpdateViews();
// console.log(Personss);
// Personss.UpdateViews();
// //second way:
// var Persons2 = new Object();
// Persons2.FirstName = "Mohammad mahdi";
// Persons2.LastName = "Shahmoradi";
// console.log(Persons2)
//object constructors:
// function Persons(FirstName, LastName, Age, views) {
//   (this.FirstName = FirstName),
//     (this.LastName = LastName),
//     (this.Age = Age),
//     (this.View = views),
//     (this.UpdateViews = function () {
//       return ++this.View
//     });
// }
// var person1 = new Persons("Mohammad mahdi", "Shahmoradi", 19, 1);
// person1.UpdateViews()
// console.log(person1.View);
//done
//loops:
// /*for(definition;condition;experition;)
// {
// do something
// };
// */
//  var array = ["mahdi", "shahmoradi", 19, "backend"];
// for (var i = 0; i < 3; i++) {
//   console.log(array[i]);
// }
// // for(expertion in definedvar ){
// //   console.log(definedvar [expertion]);
// // };
// //first form
// for (var key in array) {
//   console.log(array[key]);
// }
// //second form
// for (const key in array) {
//   console.log(key);
// }

// // for(expertion of definedvar){
// //   console.log(expertion);
// // };

// for (const key of array) {
//   console.log(key);
// }
// //while:
// //first form:
// var i = 0;
// while (i < 4) {
//   console.log(array[i]);
//   i++;
// }
// i = 0;
// while (array[i]) {
//   console.log(array[i]);
//   i++;
// }
// var i = 0;
// do {
//   console.log(array[i]);
//   i++;
// } while (i < 3);
// for (var i = 0; i < 10; i++) {
//   if (i == 5) {
//     console.log(i);
    // break;
//     //  continue;
//   }
//     console.log(i);
// }
// //DOM:
// //document.getElementById("/?ID Value in html?/")
// document.getElementById("paragraph1").innerHTML =
//   "my name is mohammad mahdi shahmoradi";
// document.getElementById("paragraph1").style.cssText =
//   "color:rgba(255, 0, 157, 1);background-color:rgba(181, 255, 22, 1)"; //or "blue" or "red"
// //document.getElementByClassName("/?class name?/")
// console.log(document.getElementsByClassName("paragraph"))
// //document.querrySelector("/?selectors in css?/")
// var par = document.querySelector(".paragraph");
// par.innerHTML = "hello again";
// //example:
// var date = "Date: " + new Date();
// document.getElementById("date").innerHTML = date;
// //Or
// var tag=document.getElementById("date");
// tag.innerHTML="Date: "+ new Date();
// //.OuterHtml =>  .به همراه داخل همچ به خارج تگ یعد خود <..>....<..> هم اشاره می کند
// const ohtml = document.querySelector(".paragraph").outerHTML;
// console.log(ohtml);
// //document.querySelector("._____").Id  =>.مقدار آی دی آن را فراخوانی میکند
// const ID = document.querySelector(".paragraph");
// console.log(ID);
// //document.querySelector("#_____").classList => .کلاس هایی که از این آی دی می آید را فراخوانی میکند
// const myclass = document.querySelector("#paragraph1").classList;
// console.log(myclass); //output is array
// //document.querySelector("#_____").classList[_] => .میتوان نشان داد را مشخص میکند id این چندمین کلاسی که با آن
// var myclass1 = document.querySelector("#paragraph1").classList[1];
// console.log(myclass1); //output is string
// //changing class by using Id(.غیر ممکن است)
// document.querySelector("#paragraph1").classList[0] = "paragraph1"; //Readonly
// var myclass1 = document.querySelector("#paragraph1").classList[0];
// console.log(myclass1); //output is string
// //در حالی ممکن است که ما محتوایی اضافه و حذف کنیم یا بر عکس
// document.querySelector("#paragraph1").classList.add("mahdi");
// var p2 = document.querySelector("#paragraph1").classList[1];
// console.log(p2);
// document.querySelector("#paragraph1").classList.remove("paragraph");
// var p3 = document.querySelector("#paragraph1").classList[0];
// console.log(p3);
// //easy way:
// document.querySelector("#paragraph1").classList.toggle("mahdi"); //because it exist it gonna delete it
// document.querySelector("#paragraph1").classList.toggle("paragraph"); //because it exist it gonna add it
// var p4 = document.querySelector("#paragraph1").classList[0];
// console.log(p4);
// //dom attribute:
// //check attribute:
// var hasparagraph = document.querySelector("#paragraph1").hasAttribute("id");
// console.log(hasparagraph);
// //set attribute:
// document.querySelector("#paragraph1").setAttribute("style", "_blank");
// document.querySelector("#paragraph1").setAttribue("entryAttribute","placementAttribute");
// var set = document.querySelector("#paragraph1").hasAttribute("style");
// console.log(set);
// //remove attribute:
// document.querySelector("#paragraph1").removeAttribute("style");
// var set1 = document.querySelector("#paragraph1").hasAttribute("style");
// console.log(set1);
// //console attributes:
// var doc = document.querySelector("#paragraph1");
// console.log(doc.attributes);
// //adding attribute if it exist
// if (document.querySelector("#paragraph1").hasAttribute("style")) {
//   let doc1 = document.querySelector("#paragraph1");
//   console.log(doc1.attributes);
// } else {
//   document.querySelector("#paragraph1").setAttribute("style", "_blank");
//   let doc1 = document.querySelector("#paragraph1");
//   console.log(doc1.attributes);
// }
// //adding element:
// const array1 = ["mahdi", "shahmoradi", "20"];
// function CreateLiList() {
//   for (var info of array1) {
//     var li = document.createElement("li");
//     var textnode = document.createTextNode(info);
//     li.appendChild(textnode);
//     document.getElementById("list").appendChild(li);
//   }

//   var lists = document.getElementById("list").children;
//   console.log(lists);
// }
// CreateLiList();
// //do css in js:
// document.querySelector("#list").style.color("red");
// document.querySelector("#list").style.backgroundColor("");
// document.querySelector("#paragraph1").style.cssText="";
// document.querySelector("#paragraph1").setAttribute("style","padding:13px;");
// // //done
// //events in Js:
// //onclick(about show something suck as paragraph)
// var heeee = document.querySelector(".introH");
// var pp = document.querySelectorAll(".paragraphofintro");
// heeee.classList.remove("hidden");
// pp.classList.add("hidden");
// function reveal() {
//   heeee.classList.toggle("hidden");
//   pp.classList.toggle("hidden");
// }
// //done
// //onfocus and onblur
// function highLightInput1(element) {
//   element.style.backgroundColor = "red";
// }
// function highLightInput2(element) {
//   element.style.backgroundColor = "yellow";
// }
// //done
// //EventListener:
// //addeventlistener
// let Element1 = document.getElementById("btn1");
// Element1.addEventListener("click", Alert);
// function Alert() {
//   alert("hello");
// }
// var Element2 = document.getElementById("txtinpt");
// Element2.addEventListener("click", Alert);
// function Alert(e) {
//   e.currentTarget.style.color = "red";
// }

// var Element3= document.getElementById("c1");
// function Alert1(){
// alert("hello1");
//   }
// Element3.addEventListener('click',Alert1);
// function Alert2(){
//   alert("hello2");
//   }
// var Element4= document.getElementsByClassName("color-2")[0];
// Element4.addEventListener('click',Alert2);

//removeEventListener
// var Element5 = document.getElementById("body");
// Element5.addEventListener("mousemove", randint);
// function randint() {
//   document.getElementById("randint").innerHTML = Math.floor( Math.random() * 10 + 1 );
// }
// document.getElementById("btn2").addEventListener("click",Stop);
// function Stop(){
// Element5.removeEventListener("mousemove", randint);
// }
// //FirstProject:(Timer)
// function leadingzero(time) {
//   if (time <= 9) {
//     time = "0" + time;
//   }
//   return time;
// }
// const Timer = document.querySelector(".Timer");
// var timer = [0, 0, 0, 0];

// function runtimer() {
//   let currenttime =
//     leadingzero(timer[0]) +
//     ":" +
//     leadingzero(timer[1]) +
//     ":" +
//     leadingzero(timer[2]);
//   Timer.innerHTML = currenttime;
//   timer[3]++;
//   timer[0] = Math.floor(timer[3] / 100 / 60);
//   timer[1] = Math.floor(timer[3] / 100 - timer[0] * 60);
//   timer[2] = Math.floor(timer[3] - timer[1] * 100 - timer[0] * 6000);
// }
// const testArea = document.querySelector("#textarea");
// const originText = document.getElementById("textarea1").innerHTML;
// const testWrapper = document.querySelector(".border");
// var timerrunning=false;
// var interval;
// function Start() {
//   let textEntered = testArea.value.length;
//   if (textEntered==0 && !timerrunning)
//   {
//     timerrunning=true;
//     interval= setInterval(runtimer, 10);
//   }
// }

// function spellCheck(){
//   let textEntered=testArea.value;
//   console.log(textEntered);
//   console.log(originText);
//   let originTextMatch=originText.substring(0,textEntered.length);
//   console.log(originTextMatch);
  
  
//   if(textEntered==originText)
//   {
  
//   testWrapper.style.borderColor="green";
//   clearInterval(interval);
  
//   }else{
//       if(textEntered==originTextMatch){
  
//       testWrapper.style.borderColor="yellow";
    
//       }
//       else
//       {
          
//           testWrapper.style.borderColor="red";
//       }
//   }
//   }
 
// testArea.addEventListener("keypress", Start);
// testArea.addEventListener("keyup", spellCheck);
//eslint:
//npm install eslint
//errors:
//syntax error:
// var nam  e
//refrence error:
// var age;
// age;
// height;
//Type Error:
// const number = 32;
// var num=number.toUpperCase();
// console.log(num);
// //internal Error:
// function log(){
// log();
// }
// log();
//Arrow function:
//Simple function:
//function(a){
//return a+100;
//}
//(a)=>{
//return a+100;
//}
//(a)=> a+100;
//Name function:

//function Print(a){
//return a+100;
//}

//Print(a)=>{ 
// return a+100;   
//}

//Print(a)=>  a+100;

// const myBtn = document.getElementById("myBtn");
// function getText(){
//     fetch("./sample.txt").then((res) => res.text().then((data)=>console.log(data)));
// }
// // function getText(){
// //     fetch("sample.txt").then((res)=> console.log(res)
// //     ).then((data)=>console.log(data))
// // }
// myBtn.addEventListener('click',getText);

// const numbers = [19,39,70];
// numbers.forEach(function(value,index,array){
//     console.log(`item:${value} index:${index} Array:${array}`);
// });

// function getUsers(){
// fetch("user.json").then((res)=>res.json().then((json)=> {
// let output="";
// json.forEach((user)=>{
//     output+=
//     `
//     <ul>
//         <li>
//         ${user.id}
//         </li>
//         <li>
//         ${user.name}
//         </li>
//         <li>
//         ${user.role}
//         </li>
//     </ul>
//     `
//     ;
// });
// document.getElementById("output").innerHTML=output;

// }).catch((err)=>console.log(err));)
// }

// getUsers();