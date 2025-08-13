function loadUsers() {
  var xhr = new XMLHttpRequest();
  xhr.open("GET", "https://api.github.com/users/MaHdixvi", true);
  xhr.onreadystatechange = function () {
    if (this.status == 200 && this.readyState == 4) {
      var user = JSON.parse(this.responseText);
    }
    var li = document.createElement("li");
    li.className = "list-group-item user-item text-left";
    var img = document.createElement("img");
    img.className = "img-circle img-user img-thumbnail";
    img.setAttribute("src", user.avatar_url);
    li.append(img);
    var h3 = document.createElement("h3");
    var a = document.createElement("a");
    a.innerHTML = user.login;
    h3.append(a);
    img.after(h3);
    document.querySelector(".list-group").append(li);
  };

  xhr.send();
}

loadUsers();
