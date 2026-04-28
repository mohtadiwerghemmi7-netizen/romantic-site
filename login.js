function checkPassword() {
  const pass = document.getElementById("password").value;
  if(pass === "ranouma") {
    window.location.href = "index.html";
  } else {
    alert("8alit 💔");
  }
}
