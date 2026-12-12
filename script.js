// ===== CONFIG =====
var delay = 3000;                  // jeda sebelum mengetik (ms)
var speed = 45;                    // kecepatan ketik (ms per huruf)
var txt = "Kayaknya omongan kemarin yang katanya udah gak ada perasaan di-return deh.";
var txt2 = "Makanya jangan cantik cantik, jangan lucu lucu, jadi gini deh.";
var gap = 2000;                    // jeda antara teks 1 dan teks 2 (ms)
var btnText = "iyaaa";            // tulisan tombol
var btnLink = "/bearuang/index.html"; // tujuan tombol
// ==================

var el = document.getElementById("repeat");

function type(text, done) {
  var i = 0;
  function tick() {
    if (i < text.length) {
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(tick, speed);
    } else if (done) {
      done();
    }
  }
  tick();
}

function showButton() {
  var btn = document.getElementById("next-btn");
  btn.textContent = btnText;
  btn.href = btnLink;
  document.getElementById("btn-wrap").classList.add("show");
}

setTimeout(function () {
  type(txt, function () {
    // setInterval jalan satu kali saja lalu dihentikan
    var timer = setInterval(function () {
      clearInterval(timer);
      el.innerHTML += " ";
      type(txt2, showButton);
    }, gap);
  });
}, delay);
