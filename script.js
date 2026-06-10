const kataKata = [
  "Kamu adalah alasan aku tersenyum setiap hari 😊",
  "Aku bersyukur banget bisa kenal kamu 💕",
  "Kalau cinta itu perjalanan, aku mau terus sama kamu 🚶‍♂️❤️",
  "Kamu bikin hidup aku jadi lebih berwarna 🌈",
  "Aku nggak butuh apa-apa, cukup kamu aja 💖",
  "Setiap hari aku makin sayang kamu 😘",
  "Kamu itu rumah paling nyaman buat hati aku 🏡",
  "Kalau jauh dari kamu, aku nggak tenang 😢",
  "Kamu itu versi terbaik dari doa yang pernah aku minta 🤲",
  "Aku selalu mikirin kamu tanpa alasan 💭",
  "Senyum kamu itu favorit aku 😊",
  "Aku mau jadi orang yang selalu ada buat kamu 🤍",
  "Kamu itu bukan sekadar cinta, tapi kebiasaan yang aku suka 💞",
  "Kalau aku punya 1 harapan, aku mau kamu terus di samping aku ✨",
  "Aku sayang kamu, bukan cuma hari ini, tapi setiap hari 💘",
  "Kamu bikin aku belajar arti sabar dan sayang yang sebenarnya 🌸",
  "Aku nggak butuh dunia kalau aku punya kamu 🌍❤️",
  "Setiap detik sama kamu itu berharga banget ⏳",
  "Kamu itu alasan aku tetap semangat 💪💖",
  "Aku ingin semua cerita aku selalu ada kamu di dalamnya 📖❤️",
  "Kalau kamu bahagia, aku juga ikut bahagia 😊",
  "Aku nyaman banget kalau lagi sama kamu 🫶",
  "Kamu itu tempat aku pulang secara perasaan 🏠",
  "Aku nggak janji jadi sempurna, tapi aku janji setia 💍",
  "Kamu itu favorit aku di semua dunia ini 🌎💕"
];

let musik = document.getElementById("musik");
let musikSudahMulai = false;

function tampilKata() {
  const random = Math.floor(Math.random() * kataKata.length);
  document.getElementById("kata").innerText = kataKata[random];

  mulaiMusik();
}

function mulaiMusik() {
  if (!musikSudahMulai) {
    musik.src = "count-on-me.mp3"; // hanya sekali set
    musik.loop = true;
    musik.volume = 0.7;

    musik.play().catch(() => {
      alert("Klik tombol lagi untuk mengizinkan musik 🎵");
    });

    musikSudahMulai = true;
  }
}