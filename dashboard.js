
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
function deletePost(){
  var card = event.target.parentNode.parentNode;
  card.remove();
}

function editPost(){
   var card = event.target.parentNode.parentNode.parentNode;
  var title = card.childNodes[1].childNodes[1].innerHTML; 
  var message = card.childNodes[1].childNodes[3].innerHTML;  
  document.getElementById("title").value = title;
  document.getElementById("message").value = message;
  card.remove()
}

function post() {
  var title = document.getElementById("title").value;
  var message = document.getElementById("message").value;
if (title.trim() && description.trim()) {
  document.getElementById("postCard").innerHTML += `
    <div class="card mt-3" style="width: 18rem;">
      <div class="card-body">
        <h5 class="card-title">${title}</h5>
        <p class="card-text">${message}</p>
        <div class="ms-auto m-2">
                  <button onclick="editPost()" class="btn btn-success">Edit</button>
                  <button onclick="deletePost()" class="btn btn-danger">Delete</button>
               </div>
      </div>
    </div>
  `;
} else {
    Swal.fire({
      icon: "error",
      title: "Empty Post...",
      text: "Enter title & description",
    });
  }
}
