var toastDiv = document.getElementById("toastDiv");

var successMsg =
  '<i class="fa-solid fa-circle-check"></i>Successfully submitted';
var errorMsg = '<i class="fa-solid fa-circle-xmark"></i>Please fix the error!';
var invalidMsg =
  '<i class="fa-solid fa-circle-exclamation"></i>Invalid input, check again';

function displayToast(msg) {
  var toast = document.createElement("div");
  toast.classList.add("toast");
  toast.innerHTML = msg;
  toastDiv.appendChild(toast);

  if (msg.includes("error")) {
    toast.classList.add("error");
  }
  if (msg.includes("invalid")) {
    toast.classList.add("invalid");
  }
  setTimeout(() => {
    toast.remove();
  }, 6100);
}
