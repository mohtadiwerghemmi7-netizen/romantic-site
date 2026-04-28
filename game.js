const questions = [
  { q: "akthir serie n7ibha w el esm kemil", a: "game of thrones" },
  { q: "chnia akthir equipe n7ibha", a: "real madrid" }
];
let current = 0;
document.getElementById("question").innerHTML = questions[current].q;

function checkAnswer() {
  const val = document.getElementById("answer").value.toLowerCase();

  if (val === questions[current].a) {
    current++;
    if (current < questions.length) {
      document.getElementById("question").innerHTML = questions[current].q;
      document.getElementById("answer").value = "";
    } else {
        document.getElementById("game").innerHTML = `
        <h2>hek rb7it </h2>
      <p>Mot de passe: <b>ranouma</b></p>
      <button onclick="goLogin()">KAMIL</button>
    `;
    }
  }
}
function goLogin() {
  window.location.href = "login.html";
}