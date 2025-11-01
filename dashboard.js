
var userName = localStorage.getItem("name");

document.getElementById("userDisplay").innerText = userName ? userName : "Guest";

function changePhoto(event) {
  let file = event.target.files[0];
  let reader = new FileReader();

  reader.onload = function () {
    localStorage.setItem("userImage", reader.result);
    document.getElementById("profilePic").src = reader.result;
  };

  if (file) {
    reader.readAsDataURL(file);
  }
}


function post() {
  var title = document.getElementById("title").value;
  var message = document.getElementById("message").value;

  document.getElementById("postCard").innerHTML = `
    <div class="card mt-3" style="width: 18rem;">
      <div class="card-body">
        <h5 class="card-title">${title}</h5>
        <p class="card-text">${message}</p>
        <a href="#" class="card-link">Edit</a>
        <a href="#" class="card-link">Delete</a>
      </div>
    </div>
  `;
}
