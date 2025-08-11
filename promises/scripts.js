//#region set timeout
// setTimeout(() => {
//   console.log("Hello");
// }, 4000);
// console.log("Hmmm");
// console.log(":>");
//#endregion
//#region callback function:
// let greeting = (name) => {
//   console.log(`my name is ${name}`);
// };
// const userinfo = (firstName, lastName, callback) => {
//   const fullName = firstName + lastName;
//   callback(fullName);
// };
// userinfo("mahdi", "shahmoradi", greeting);
// userinfo("2","0",(age)=>console.log(age))
// //#endregion
// //#region promise
// const hasmeeting = false;
// const meeting = new Promise((resolve, reject) => {
//   if (hasmeeting) {
//     const meetingDetail = {
//       Name: "var",
//       location: "zanjan",
//       time: "20:00pm",
//     };
//     resolve(meetingDetail);
//   } else {
//     reject();
//   }
// });
// const addToCalender = (meetingDetail) => {
//   const calender = `the ${meetingDetail.Name} meeting happend at ${meetingDetail.location} in ${meetingDetail.time} `;
//   return Promise.resolve(calender);
// };
// meeting
//   .then(addToCalender, ()=>Promise.reject("meeting canceled... "))
//   .then((res) => console.log(res))
//   .catch((rej) => console.log(rej));
// //#endregion
// //#region arrayPromises
// const promise1 = Promise.resolve("promise1 happened");
// const promise2 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("promise2 happened");
//   }, 3000);
// });
// Promise.all([promise1, promise2]).then((res) => console.log(res)).catch((rej)=>console.log(rej));
//#endregion
// //#region nested callback function:
// function getMessage(callback) {
//   setTimeout(() => {
//     callback("Hello");
//   }, 3000);
// }
// function myFunction(message) {
//   console.log(message);
// }
// getMessage(myFunction);
// //#endregion
// // //#region callback with functions part two:
// function getMessage(callback) {
//   setTimeout(() => {
//     callback("Hello");
//   }, 3000);
// }
// function myFunction(message) {
//   console.log(message);
// }
// getMessage(myFunction);
// //#endregion
// //#region callback with promises 
// function GetMessage() {
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             resolve("Hello");
//           }, 3000);
//     })
//   }
//   function myFunction(message) {
//     console.log(message);
//   }
//   GetMessage().then(myFunction)
// //#endregion
// // #region asyncronous and syncronous:
// //asyncronous:
function FirstFunction(){
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      console.log("FirstFunction excuted");
      resolve("accomplished");
    },1000);
  });
}
async function SecondFunction(){
  console.log("secondFunction accomplished");
  let firstFunctionResult= await FirstFunction();

  console.log(firstFunctionResult);
}
SecondFunction();
setTimeout(()=>{console.log("End")},4000)
// //#endregion