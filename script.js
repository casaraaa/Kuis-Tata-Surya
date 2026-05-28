const soalSemua = [
  {
    teks: "Planet apakah yang paling dekat dengan Matahari?",
    pilihan: ["Venus", "Bumi", "Merkurius", "Mars"],
    jawaban: 2,
    alasan: "Merkurius adalah planet pertama dalam tata surya, berjarak sekitar 57,9 juta km dari Matahari. Suhu permukaannya bisa melonjak hingga 430°C di siang hari."
  },
  {
    teks: "Planet manakah yang memiliki sistem cincin paling terkenal?",
    pilihan: ["Jupiter", "Uranus", "Saturnus", "Neptunus"],
    jawaban: 2,
    alasan: "Saturnus punya cincin paling spektakuler — terdiri dari es dan batuan dengan rentang hingga 282.000 km. Planet raksasa lain juga punya cincin, tapi milik Saturnus jauh paling mencolok."
  },
  {
    teks: "Planet manakah yang dijuluki 'Planet Merah'?",
    pilihan: ["Jupiter", "Mars", "Merkurius", "Venus"],
    jawaban: 1,
    alasan: "Mars berwarna kemerahan karena permukaannya kaya besi oksida (karat). Di sana juga terdapat Olympus Mons, gunung berapi terbesar di seluruh tata surya."
  },
  {
    teks: "Planet terbesar dalam tata surya adalah?",
    pilihan: ["Saturnus", "Uranus", "Neptunus", "Jupiter"],
    jawaban: 3,
    alasan: "Jupiter berdiameter sekitar 143.000 km, lebih dari 11 kali diameter Bumi. Ia juga punya lebih dari 90 bulan yang diketahui, termasuk Ganymede yang lebih besar dari Merkurius."
  },
  {
    teks: "Berapa lama Bumi mengelilingi Matahari?",
    pilihan: ["365,25 hari", "24 jam", "30 hari", "400 hari"],
    jawaban: 0,
    alasan: "Satu revolusi Bumi mengelilingi Matahari memakan waktu 365,25 hari. Sisa 0,25 hari dikumpulkan selama 4 tahun menjadi 1 hari ekstra — itulah asal mula tahun kabisat."
  },
  {
    teks: "Planet mana yang sumbu rotasinya miring hampir 98° sehingga kutubnya nyaris menghadap Matahari?",
    pilihan: ["Neptunus", "Saturnus", "Uranus", "Venus"],
    jawaban: 2,
    alasan: "Uranus 'rebah' akibat kemiringan sumbu 98°. Efeknya, satu musim di Uranus bisa berlangsung selama 21 tahun Bumi karena kutubnya bergantian menghadap Matahari secara ekstrem."
  },
  {
    teks: "Planet manakah yang memiliki gravitasi terkuat di tata surya?",
    pilihan: ["Saturnus", "Jupiter", "Neptunus", "Uranus"],
    jawaban: 1,
    alasan: "Gravitasi Jupiter sekitar 2,4 kali gravitasi Bumi. Massa raksasanya juga berfungsi sebagai perisai — menarik komet dan asteroid yang berpotensi menghantam Bumi."
  },
  {
    teks: "Berapa jumlah planet resmi menurut IAU sejak tahun 2006?",
    pilihan: ["9", "10", "8", "7"],
    jawaban: 2,
    alasan: "IAU menetapkan 8 planet resmi setelah Pluto diturunkan menjadi planet kerdil. Kedelapannya: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, dan Neptunus."
  },
  {
    teks: "Planet manakah yang paling jauh dari Matahari?",
    pilihan: ["Uranus", "Saturnus", "Pluto", "Neptunus"],
    jawaban: 3,
    alasan: "Neptunus berjarak sekitar 4,5 miliar km dari Matahari. Satu tahun di sana setara 165 tahun Bumi. Pluto tidak dihitung planet sejak 2006, jadi Neptunus adalah yang terjauh."
  },
  {
    teks: "Planet manakah yang disebut 'Bintang Fajar' atau 'Bintang Senja'?",
    pilihan: ["Mars", "Merkurius", "Jupiter", "Venus"],
    jawaban: 3,
    alasan: "Venus tampak sangat terang karena awan asam sulfatnya memantulkan cahaya Matahari dengan luar biasa. Ia terlihat jelas di langit saat menjelang fajar atau sesaat setelah matahari terbenam."
  }
];

const huruf = ['A','B','C','D'];
let indeks = 0;
let skor = 0;
let sudahJawab = false;
let AudioKonteks;

function pastikanAudio() {
  if (!AudioKonteks) AudioKonteks = new (window.AudioContext || window.webkitAudioContext)();
}

function bunyiBenar() {
  pastikanAudio();
  const t = AudioKonteks.currentTime;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
    const osc = AudioKonteks.createOscillator();
    const gain = AudioKonteks.createGain();
    osc.connect(gain); gain.connect(AudioKonteks.destination);
    osc.type = 'sine';
    osc.frequency.value = f;
    const s = t + i * 0.1;
    gain.gain.setValueAtTime(0, s);
    gain.gain.linearRampToValueAtTime(0.16, s + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, s + 0.3);
    osc.start(s); osc.stop(s + 0.35);
  });
}

function bunyiSalah() {
  pastikanAudio();
  const t = AudioKonteks.currentTime;
  [[220, 196], [196, 174.6]].forEach(([f1, f2], i) => {
    const osc = AudioKonteks.createOscillator();
    const gain = AudioKonteks.createGain();
    osc.connect(gain); gain.connect(AudioKonteks.destination);
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(f1, t + i * 0.18);
    osc.frequency.linearRampToValueAtTime(f2, t + i * 0.18 + 0.15);
    gain.gain.setValueAtTime(0.13, t + i * 0.18);
    gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.18 + 0.25);
    osc.start(t + i * 0.18); osc.stop(t + i * 0.18 + 0.28);
  });
}

function bunyiSelesai() {
  pastikanAudio();
  const melodi = [523, 659, 784, 880, 1046, 880, 1046, 1318];
  const t = AudioKonteks.currentTime;
  melodi.forEach((f, i) => {
    const osc = AudioKonteks.createOscillator();
    const gain = AudioKonteks.createGain();
    osc.connect(gain); gain.connect(AudioKonteks.destination);
    osc.type = 'triangle';
    osc.frequency.value = f;
    const s = t + i * 0.13;
    gain.gain.setValueAtTime(0, s);
    gain.gain.linearRampToValueAtTime(0.14, s + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, s + 0.35);
    osc.start(s); osc.stop(s + 0.4);
  });
}

function bunyiKlik() {
  pastikanAudio();
  const osc = AudioKonteks.createOscillator();
  const gain = AudioKonteks.createGain();
  osc.connect(gain); gain.connect(AudioKonteks.destination);
  osc.frequency.value = 440;
  gain.gain.setValueAtTime(0.07, AudioKonteks.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, AudioKonteks.currentTime + 0.08);
  osc.start(); osc.stop(AudioKonteks.currentTime + 0.1);
}

function tampilSoal() {
  const soal = soalSemua[indeks];
  sudahJawab = false;

  document.getElementById('no-soal').textContent = `Pertanyaan ${indeks + 1}`;
  document.getElementById('teks-soal').textContent = soal.teks;
  document.getElementById('langkah').textContent = `${indeks + 1} / ${soalSemua.length}`;
  document.getElementById('bar').style.width = `${(indeks / soalSemua.length) * 100}%`;

  const grid = document.getElementById('grid-pilihan');
  grid.innerHTML = '';
  soal.pilihan.forEach((teks, i) => {
    const btn = document.createElement('button');
    btn.className = 'pilihan';
    btn.innerHTML = `<span class="huruf">${huruf[i]}</span>${teks}`;
    btn.onclick = () => pilih(i);
    grid.appendChild(btn);
  });

  document.getElementById('feedback').className = 'feedback';
  document.getElementById('tombol-lanjut').className = 'tombol-lanjut';

  const area = document.getElementById('area-soal');
  area.classList.remove('soal-masuk');
  void area.offsetWidth;
  area.classList.add('soal-masuk');
}

function pilih(i) {
  if (sudahJawab) return;
  sudahJawab = true;
  bunyiKlik();

  const soal = soalSemua[indeks];
  const btns = document.querySelectorAll('.pilihan');
  const benar = i === soal.jawaban;

  btns.forEach((b, j) => {
    b.disabled = true;
    if (j === soal.jawaban) b.classList.add('benar');
    else if (j === i) b.classList.add('salah');
    else b.classList.add('redup');
  });

  if (benar) {
    skor++;
    updateSkor();
    bunyiBenar();
    document.getElementById('feedback').className = 'feedback fb-benar tampil';
    document.getElementById('fb-ikon').textContent = '✅';
    document.getElementById('fb-judul').textContent = 'JAWABAN BENAR!';
  } else {
    bunyiSalah();
    document.getElementById('feedback').className = 'feedback fb-salah tampil';
    document.getElementById('fb-ikon').textContent = '❌';
    document.getElementById('fb-judul').textContent = 'JAWABAN SALAH!';
  }

  document.getElementById('fb-alasan').textContent = soal.alasan;

  const tl = document.getElementById('tombol-lanjut');
  tl.textContent = indeks === soalSemua.length - 1 ? 'LIHAT HASIL 🚀' : 'LANJUT →';
  tl.className = 'tombol-lanjut tampil';
}

function updateSkor() {
  const el = document.getElementById('skor');
  el.textContent = `SKOR: ${skor}`;
  el.classList.add('ting');
  setTimeout(() => el.classList.remove('ting'), 400);
}

function lanjut() {
  bunyiKlik();
  indeks++;
  if (indeks >= soalSemua.length) {
    tampilHasil();
  } else {
    tampilSoal();
  }
}

function tampilHasil() {
  document.getElementById('area-soal').style.display = 'none';
  document.getElementById('layar-hasil').className = 'layar-hasil tampil';
  document.getElementById('bar').style.width = '100%';
  document.getElementById('langkah').textContent = `${soalSemua.length} / ${soalSemua.length}`;

  const persen = (skor / soalSemua.length) * 100;
  document.getElementById('lingkaran-skor').style.setProperty('--derajat', `${persen * 3.6}deg`);
  document.getElementById('angka-skor').textContent = skor;
  document.getElementById('dari-total').textContent = `dari ${soalSemua.length}`;

  let planet, rank, sub;
  if (persen === 100) { planet = '🌟'; rank = 'MASTER ASTRONOMER'; sub = 'Sempurna! Kamu kuasai semua pengetahuan tata surya.'; }
  else if (persen >= 80) { planet = '🚀'; rank = 'ASTRO EXPLORER'; sub = 'Hebat! Pengetahuan tata suryamu sangat kuat.'; }
  else if (persen >= 60) { planet = '🪐'; rank = 'SPACE CADET'; sub = 'Lumayan! Masih ada ruang untuk terus belajar.'; }
  else if (persen >= 40) { planet = '🌍'; rank = 'EARTH DWELLER'; sub = 'Coba lagi dan pelajari lebih dalam!'; }
  else { planet = '🌑'; rank = 'DARK SIDE'; sub = 'Jangan menyerah — tata surya menunggumu!'; }

  document.getElementById('hasil-planet').textContent = planet;
  document.getElementById('peringkat').textContent = rank;
  document.getElementById('hasil-sub').textContent = sub;

  setTimeout(bunyiSelesai, 350);
}

function ulang() {
  bunyiKlik();
  indeks = 0; skor = 0;
  document.getElementById('skor').textContent = 'SKOR: 0';
  document.getElementById('layar-hasil').className = 'layar-hasil';
  document.getElementById('area-soal').style.display = '';
  tampilSoal();
}

(function() {
  const canvas = document.getElementById('c');
  const ctx2 = canvas.getContext('2d');
  let bintang = [];

  function setel() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    bintang = Array.from({ length: 160 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.1 + 0.2,
      fase: Math.random() * Math.PI * 2,
      kec: Math.random() * 0.006 + 0.002
    }));
  }

  function gambar() {
    ctx2.clearRect(0, 0, canvas.width, canvas.height);
    bintang.forEach(b => {
      b.fase += b.kec;
      const alpha = (Math.sin(b.fase) * 0.5 + 0.5) * 0.65;
      ctx2.beginPath();
      ctx2.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx2.fillStyle = `rgba(220,232,255,${alpha})`;
      ctx2.fill();
    });
    requestAnimationFrame(gambar);
  }

  window.addEventListener('resize', setel);
  setel();
  gambar();
})();

tampilSoal();