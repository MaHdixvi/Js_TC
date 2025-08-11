function addPost(e){
    e.preventDefault();

    let Title=document.getElementById("Title").value;
    let Body=document.getElementById("body").value;
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        Accept: "application/json,text/plain, */*",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title: Title, body: Body }),
    })
      .then((res) => res.json().then((json) => console.log(json)))
      
}
document.getElementById("Addpost").addEventListener("submit",addPost);