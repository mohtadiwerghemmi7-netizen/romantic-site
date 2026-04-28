const text = "3aslma ranouma na3rif eli mkontich behy barcha m3ak  3malit barcha a8lat mta3 bhema lyoum jit na7ki m3ak moch bech n9olik lo8et sm7ni w bech netbadil w hedhy e5er mara  w chy heka lkol awel 7aja site hedha 3malitou mn3tbrouch cadeau 5ater 9imtik 3andi mhich fi site enty test7a9 5ir min heka barcha  ranim mle5r eni 8alit fi kol chy w 8alit kifh 93dit youmin mb3thtich msg w faza mt3 9ilit rojla normalment fi nhark nradhik 3andik l7a9  t3dit m3ak b barcha 7ajet as3ib min heka b barcha donc lyoum mnich bech n5alik w moch bech nsalim fik 7ata ken enty t7ib t9osha eni chn7awil 3la 5atrik  enty 5alitni nosil lel peak mta3 far7ti fra7tni barcha w eni lezim nraj3lik l behy lkol moch klem khaw  tsrofret w klmik s7i7 dima na7ki w mnf3lich donc wa9it bech nfi9 l rou7i w lina zouz notlib mink sme7 3ali sar lkol w nchalh jey ken 5ir b9odret rabi n7nik barcha " ;
let i = 0;

function type() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text[i];
    i++;
    setTimeout(type, 50);
  }
}
type();

function counter() {
  const start = new Date("2024-07-18");
  const now = new Date();
  const days = Math.floor((now-start)/(1000*60*60*24));
  document.getElementById("counter").innerHTML = days + " jours ❤️";
}
setInterval(counter,1000);
