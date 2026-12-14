// MITA case study page. Text comes from the KTI paper and the PPT; images come from the booklet and the PPT.
import './style.css'
import './mita.css'
import { lang, applyStatic, mountSwitch } from './i18n.js'
import { reveal, reduce } from './shared.js'

const T = (en, id) => (lang === 'id' ? id : en)
const $ = s => document.querySelector(s)
const loc = lang === 'id' ? 'id-ID' : 'en-US'
const num = (n, d = 0) => n.toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d })
const img = (name, alt, cls = '', lazy = true) => `<img class="${cls}" src="mita/${name}.webp" alt="${alt}"${lazy ? ' loading="lazy"' : ''} decoding="async" />`

const ICON = {
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3z" fill="none" stroke="currentColor" stroke-width="2"/><path d="m3 6 9 7 9-7" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3ZM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Z"/></svg>',
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
  reset: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4 6v6c0 5 3.4 8.3 8 9 4.6-.7 8-4 8-9V6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="m8.5 12 2.5 2.5 4.5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  wheel: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3v6.5M4.2 16.5l5.6-3.2M19.8 16.5l-5.6-3.2" stroke="currentColor" stroke-width="2"/></svg>',
  school: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M6 11v5c2 2 10 2 12 0v-5" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
}

// ---------- data from the KTI and the PPT ----------
const depok = [ // year, accidents, deaths, serious injuries, minor injuries, material loss (Rp). Satlantas Polres Metro Depok, 2023
  [2017, 253, 10, 150, 175, 347400000], [2018, 217, 5, 191, 118, 473300000], [2019, 428, 12, 316, 216, 780750000],
  [2020, 512, 6, 198, 422, 394050000], [2021, 461, 7, 182, 44, 304150000], [2022, 622, 9, 261, 474, 297450000],
  [2023, 734, 9, 246, 648, 569500000],
]
const sum = i => depok.reduce((a, r) => a + r[i], 0)
const rupiah = v => v >= 1e9
  ? T(`Rp${num(v / 1e9, 2)} billion`, `Rp${num(v / 1e9, 2)} miliar`)
  : T(`Rp${num(v / 1e6, 1)} million`, `Rp${num(v / 1e6, 1)} juta`)

const parts = [ // x, y in % of robot.webp
  { x: 37, y: 22, n: 'Microbit V2', d: T('The processor. Reads the sensor and drives both motors.', 'Prosesor. Membaca sensor dan menggerakkan kedua motor.') },
  { x: 74, y: 40, n: 'HC SR04', d: T('Ultrasonic sensor. Sends a sound pulse and times the echo to measure distance.', 'Sensor ultrasonik. Mengirim gelombang suara dan menghitung pantulannya untuk mengukur jarak.') },
  { x: 90, y: 30, n: T('Charging port', 'Pengisi daya'), d: T('Micro USB, for charging and for uploading the program.', 'Micro USB, untuk mengisi daya dan mengunggah program.') },
  { x: 29, y: 52, n: 'Microbit Yahboom', d: T('Tiny:bit car board that carries the motors and connectors.', 'Papan mobil Tiny:bit tempat motor dan konektor terpasang.') },
  { x: 77, y: 79, n: T('Yahboom battery', 'Baterai Yahboom'), d: T('Powers the whole car.', 'Sumber daya seluruh mobil.') },
  { x: 59, y: 71, n: 'LED', d: T('Onboard light at the front of the car.', 'Lampu di bagian depan mobil.') },
  { x: 46, y: 66, n: T('Switch', 'Saklar'), d: T('Turns MITA on. The sensor starts measuring right away.', 'Menyalakan MITA. Sensor langsung mulai mengukur.') },
  { x: 15, y: 62, n: T('Wheels', 'Roda'), d: T('Two driven wheels for forward, reverse and spin.', 'Dua roda penggerak untuk maju, mundur dan berputar.') },
]


const sdgs = [
  [3, T('Good health and well being', 'Kehidupan sehat dan sejahtera')],
  [7, T('Affordable and clean energy', 'Energi bersih dan terjangkau')],
  [8, T('Decent work and economic growth', 'Pekerjaan layak dan pertumbuhan ekonomi')],
  [9, T('Industry, innovation and infrastructure', 'Industri, inovasi dan infrastruktur')],
  [11, T('Sustainable cities and communities', 'Kota dan permukiman berkelanjutan')],
  [12, T('Responsible consumption and production', 'Konsumsi dan produksi bertanggung jawab')],
  [13, T('Climate action', 'Penanganan perubahan iklim')],
]

const supporters = [
  ['depok', 'Pemerintah Kota Depok'], ['ui', 'Universitas Indonesia'], ['aici', 'Artificial Intelligence Center Indonesia'],
  ['dishub', 'Dinas Perhubungan Kota Depok'], ['sapasaba', 'Sapa Saba'],
]

const book = [1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 18]
const bookName = {
  1: T('Cover', 'Sampul'), 3: T('Introduction', 'Pengenalan'), 4: T('Plan', 'Rencana'), 5: T('Components', 'Komponen'), 6: T('Stage 1 test', 'Uji Tahap 1'),
  7: T('Sensor placement', 'Peletakan sensor'), 8: T('Plan, stage 1 done', 'Rencana, Tahap 1 selesai'), 9: T('Stage 2 progress', 'Progres Tahap 2'), 10: T('Stage 2 design', 'Desain Tahap 2'),
  11: T('Simulation', 'Simulasi'), 12: 'SDGs', 13: 'SDGs', 14: 'SDGs', 16: T('Achievements', 'Prestasi'), 17: T('Achievements', 'Prestasi'), 18: T('Closing', 'Penutup'),
}

// ---------- nav ----------
$('#mnav').innerHTML = [
  ['#problem', T('Problem', 'Masalah')], ['#how', T('How it works', 'Cara kerja')], ['#roadmap', T('Roadmap', 'Rencana')],
  ['#impact', T('Impact', 'Dampak')], ['#booklet', 'Booklet'],
].map(([h, t]) => `<a href="${h}">${t}</a>`).join('') + `<a class="pill" href="#contact">${T('Contact', 'Kontak')}</a>`

// ---------- page ----------
$('#app').innerHTML = `
<section class="m-hero" id="top">
  <div class="shards" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <div class="wrap m-hero-in">
    <div class="m-hero-copy">
      <a class="m-back" href="./">${ICON.back}${T('Back to portfolio', 'Kembali ke portofolio')}</a>
      <p class="m-kicker"><span class="k1">Pelajar Pelopor Keselamatan LLAJ 2024</span><span class="k2">${T('Ministry of Transportation, Republic of Indonesia', 'Kementerian Perhubungan Republik Indonesia')}</span></p>
      <h1 class="m-logo"><span>MITA</span></h1>
      <p class="m-tagbox">Microbit Accident Avoider</p>
      <p class="m-lead">${T('A smart vehicle prototype that senses an obstacle ahead and steers itself out of the way. Designed for road traffic safety and written up as a scientific paper for the national selection of Pelajar Pelopor Keselamatan LLAJ 2024.', 'Prototipe kendaraan cerdas yang mendeteksi rintangan di depannya lalu menghindar sendiri. Dirancang untuk keselamatan lalu lintas dan ditulis sebagai karya tulis ilmiah untuk Pemilihan Pelajar Pelopor Keselamatan LLAJ Tingkat Nasional 2024.')}</p>
      <div class="m-cta">
        <a class="btn m-amber" href="#how">${T('See how it works', 'Lihat cara kerjanya')}</a>
        <a class="btn m-ghost" href="#booklet">${T('Open the booklet', 'Buka booklet')}</a>
      </div>
      <p class="m-by">Ghaisan Raziq Syams · Kota Depok, ${T('West Java', 'Jawa Barat')} · 2024</p>
    </div>
    <div class="m-hero-art" aria-hidden="true">
      <div class="m-robot">
        ${img('robot', '', 'm-robot-img', false)}
        <svg class="waves" viewBox="0 0 120 120"><path d="M20 30a42 42 0 0 1 0 60"/><path d="M38 18a62 62 0 0 1 0 84"/><path d="M56 6a82 82 0 0 1 0 108"/></svg>
        <span class="m-proto"><i></i>${T('Stage 1 prototype', 'Prototipe Tahap 1')}</span>
      </div>
      <div class="m-hud"><span>${T('Distance', 'Jarak')}</span><b id="hudD">48</b><em>cm</em><i id="hudS">${T('Clear', 'Aman')}</i></div>
    </div>
  </div>
  <div class="wrap m-facts">
    <div><b>Rp508.462</b><span>${T('Cost of the stage 1 prototype', 'Biaya prototipe Tahap 1')}</span></div>
    <div><b>15 cm</b><span>${T('Distance that triggers avoidance', 'Jarak pemicu menghindar')}</span></div>
    <div><b>3</b><span>${T('Stages, from prototype to a four seat car', 'Tahap, dari prototipe ke mobil empat kursi')}</span></div>
    <div><b>${T('1st', 'Juara 1')}</b><span>${T('Scientific paper, Dishub Jawa Barat 2024', 'Karya tulis ilmiah, Dishub Jawa Barat 2024')}</span></div>
  </div>
</section>

<section class="section wrap" id="problem">
  <div class="sec-head reveal">
    <p class="eyebrow">${T('The problem', 'Masalahnya')}</p>
    <h2>${T('Three lives lost on Indonesian roads <em>every hour.</em>', 'Tiga nyawa hilang di jalan raya Indonesia <em>setiap jam.</em>')}</h2>
    <p class="lead m-sublead">${T('Vehicles keep multiplying while most of them still drive blind: nothing on board reacts when the driver does not.', 'Jumlah kendaraan terus bertambah, sementara sebagian besar masih berjalan tanpa sensor: tidak ada yang bereaksi saat pengemudi lengah.')}</p>
  </div>
  <div class="m-stats">
    <article class="m-stat reveal"><b data-count="27531">0</b><p>${T('Road deaths in Indonesia in 2022, about 3 every hour.', 'Korban meninggal kecelakaan di Indonesia pada 2022, setara 3 jiwa per jam.')}</p><small>Statista, 2023</small></article>
    <article class="m-stat reveal"><b><span data-count="3.1" data-dec="1">0</span>%</b><p>${T('Of GDP lost to road crashes, about Rp448 to 478 trillion.', 'PDB hilang akibat kecelakaan, sekitar Rp448 sampai 478 triliun.')}</p><small>Asian Development Bank</small></article>
    <article class="m-stat reveal"><b><span data-count="148.3" data-dec="1">0</span>${T(' M', ' jt')}</b><p>${T('Motor vehicles in 2022, 6,269,244 more than a year before.', 'Kendaraan bermotor pada 2022, bertambah 6.269.244 unit dari tahun sebelumnya.')}</p><small>BPS, 2022</small></article>
    <article class="m-stat reveal"><b><span data-count="32">0</span>%</b><p>${T('Of what affects a driver\'s concentration comes from the vehicle\'s condition.', 'Faktor konsentrasi pengemudi berasal dari kondisi kendaraan.')}</p><small>Nurdjanah and Puspitasari, 2017</small></article>
  </div>

  <div class="m-depok reveal">
    <div class="m-depok-head">
      <div>
        <p class="eyebrow">${T('Close to home', 'Dekat dengan rumah')}</p>
        <h3>${T('Accidents in Kota Depok, 2017 to 2023', 'Kecelakaan di Kota Depok, 2017 sampai 2023')}</h3>
      </div>
      <p class="m-note">${T('Tap a year for the breakdown. Source: Satlantas Polres Metro Depok, 2023.', 'Ketuk tahun untuk rinciannya. Sumber: Satlantas Polres Metro Depok, 2023.')}</p>
    </div>
    <div class="m-depok-grid">
      <div class="m-bars" id="bars" role="group" aria-label="${T('Accidents per year', 'Kecelakaan per tahun')}">
        ${depok.map((r, i) => `<button type="button" class="m-bar${i === depok.length - 1 ? ' on' : ''}" data-i="${i}" style="--k:${(r[1] / 734).toFixed(3)};--d:${i * 70}ms" aria-pressed="${i === depok.length - 1}"><span class="v">${num(r[1])}</span><span class="b"></span><span class="y">${r[0]}</span></button>`).join('')}
      </div>
      <div class="m-detail" id="detail" aria-live="polite"></div>
    </div>
    <div class="m-totals">
      <div><b>${num(sum(1))}</b><span>${T('accidents', 'kejadian')}</span></div>
      <div><b>${num(sum(2))}</b><span>${T('deaths', 'meninggal')}</span></div>
      <div><b>${num(sum(3))}</b><span>${T('serious injuries', 'luka berat')}</span></div>
      <div><b>${num(sum(4))}</b><span>${T('minor injuries', 'luka ringan')}</span></div>
      <div><b>${rupiah(sum(5))}</b><span>${T('material loss', 'kerugian materiil')}</span></div>
    </div>
    <p class="m-foot">${T('Motorcycles were the vehicles most often involved: 773 of them in 2023 alone.', 'Sepeda motor paling banyak terlibat: 773 unit pada 2023 saja.')}</p>
  </div>
</section>

<section class="m-policy">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">${T('Policy fit', 'Landasan kebijakan')}</p>
      <h2>${T('Built on what the regulation <em>already asks for.</em>', 'Sejalan dengan yang <em>sudah diminta regulasi.</em>')}</h2>
    </div>
    <div class="m-laws">
      <article class="m-law m-law-main reveal">
        <span class="m-law-tag">Permenhub No. 76 Tahun 2021, Pasal 17</span>
        <blockquote>${T('Vehicle safety can be raised by fitting an autonomous control system: visual sensing devices, sensors, processors and vehicle controllers, or automatic driving protection.', 'Keselamatan kendaraan dapat ditingkatkan dengan memasang sistem pengendalian otonom: perangkat penginderaan visual, sensor, prosesor dan pengendali kendaraan, ataupun pengamanan berkendara otomatis.')}</blockquote>
        <p>${T('MITA is that system at student scale: a sensor, a processor and a controller that keep the car from hitting what is in front of it.', 'MITA adalah sistem itu dalam skala pelajar: sensor, prosesor dan pengendali yang menjaga mobil agar tidak menabrak apa pun di depannya.')}</p>
      </article>
      <article class="m-law reveal">
        <span class="m-law-tag">PP No. 37 Tahun 2017</span>
        <p>${T('Government Regulation on Road Traffic and Transport Safety.', 'Peraturan Pemerintah tentang Keselamatan Lalu Lintas dan Angkutan Jalan.')}</p>
      </article>
      <article class="m-law reveal">
        <span class="m-law-tag">Perpres No. 1 Tahun 2022, RUNK LLAJ</span>
        <p>${T('The national road safety plan. Pillar 1 calls for road safety research, pillar 3 for safer vehicles.', 'Rencana Umum Nasional Keselamatan LLAJ. Pilar 1 memuat riset keselamatan jalan, pilar 3 kendaraan yang berkeselamatan.')}</p>
      </article>
    </div>
  </div>
</section>

<section class="section wrap" id="how">
  <div class="sec-head reveal">
    <p class="eyebrow">${T('How it works', 'Cara kerja')}</p>
    <h2>${T('Sense, decide, <em>avoid.</em>', 'Deteksi, putuskan, <em>hindari.</em>')}</h2>
    <p class="lead m-sublead">${T('MITA drives straight while the way is clear. The ultrasonic sensor measures the distance ahead in a loop. Under 15 cm the car backs up, spins right and carries on.', 'MITA melaju lurus selama jalan kosong. Sensor ultrasonik terus mengukur jarak di depan. Di bawah 15 cm mobil mundur, berputar ke kanan, lalu melaju lagi.')}</p>
  </div>
  <div class="m-sim reveal">
    <div class="m-sim-stage">
      <canvas id="sim" aria-label="${T('Simulation of MITA avoiding obstacles', 'Simulasi MITA menghindari rintangan')}"></canvas>
      <div class="m-sim-bar">
        <div class="m-read"><span>${T('Distance', 'Jarak')}</span><b id="simD">0</b><em>cm</em></div>
        <div class="m-read"><span>${T('Action', 'Aksi')}</span><b id="simS">Run</b></div>
        <div class="m-sim-btns">
          <button type="button" class="m-icon" id="simPlay" aria-label="${T('Pause', 'Jeda')}">${ICON.pause}</button>
          <button type="button" class="m-icon" id="simReset" aria-label="${T('Reset', 'Ulangi')}">${ICON.reset}</button>
        </div>
      </div>
      <p class="m-note">${T('A live simulation of the exact program. Tap the floor to drop an obstacle.', 'Simulasi langsung dari program yang sama persis. Ketuk lantai untuk menaruh rintangan.')}</p>
    </div>
    <div class="m-code">
      <p class="m-code-h">MakeCode · Tiny:bit</p>
      <div class="mc mc-loop">forever
        <div class="mc mc-var" data-s="run">set <i>jarak</i> to <span class="mc-in mc-tb">ultrasonic return distance (cm)</span></div>
        <div class="mc mc-if">if <span class="mc-in"><i>jarak</i> &lt; 15</span> then
          <div class="mc mc-tb" data-s="back">CarCtrlSpeed <span class="mc-in">Back</span> speed <span class="mc-in">80</span></div>
          <div class="mc mc-basic" data-s="back">pause (ms) <span class="mc-in">100</span></div>
          <div class="mc mc-tb" data-s="spin">CarCtrlSpeed <span class="mc-in">SpinRight</span> speed <span class="mc-in">100</span></div>
          <div class="mc mc-basic" data-s="spin">pause (ms) <span class="mc-in">100</span></div>
          <span class="mc-else">else</span>
          <div class="mc mc-tb" data-s="run">CarCtrlSpeed <span class="mc-in">Run</span> speed <span class="mc-in">100</span></div>
        </div>
      </div>
      <p class="m-note">${T('Programmed in Microsoft MakeCode with the Yahboom Tiny:bit extension. Speed and timing can be tuned to the test floor.', 'Diprogram di Microsoft MakeCode dengan ekstensi Yahboom Tiny:bit. Kecepatan dan waktu bisa disesuaikan dengan lantai uji.')}</p>
    </div>
  </div>

  <div class="m-sub reveal"><p class="eyebrow">${T('Stage 1, tested for real', 'Tahap 1, diuji langsung')}</p></div>
  <div class="m-steps">
    ${[
      T('MITA drives straight toward an obstacle that would cause a high speed collision.', 'MITA berjalan lurus dan di depannya ada objek penghalang yang bisa menyebabkan tabrakan dengan kecepatan tinggi.'),
      T('The sensor detects the object in time and MITA swerves away automatically.', 'Sensor mendeteksi objek tersebut dan MITA menghindar secara otomatis.'),
      T('MITA comes out of it safely and drives on as before.', 'MITA selamat dari kecelakaan dan berkendara seperti semula.'),
    ].map((t, i) => `<figure class="m-step reveal" style="--i:${i}"><div class="m-ph">${img('test' + (i + 1), T('Stage 1 test, step ', 'Uji Tahap 1, langkah ') + (i + 1))}<span class="m-num">${i + 1}</span></div><figcaption>${t}</figcaption></figure>`).join('')}
  </div>
</section>

<section class="section wrap" id="parts">
  <div class="sec-head reveal">
    <p class="eyebrow">${T('Components', 'Komponen')}</p>
    <h2>${T('Eight parts, <em>Rp508.462.</em>', 'Delapan komponen, <em>Rp508.462.</em>')}</h2>
    <p class="lead m-sublead">${T('Built on a Yahboom Tiny:bit smart car (US$31.99) with a BBC micro:bit V2 as its brain. Hover or tap a point to see what each part does.', 'Dibangun dari mobil pintar Yahboom Tiny:bit (US$31,99) dengan BBC micro:bit V2 sebagai otaknya. Arahkan atau ketuk titik untuk melihat fungsi tiap komponen.')}</p>
  </div>
  <div class="m-parts reveal">
    <div class="m-parts-art">
      <div class="m-parts-img">
        ${img('robot', T('MITA robot with its components', 'Robot MITA dan komponennya'))}
        ${parts.map((p, i) => `<button type="button" class="m-dot" style="left:${p.x}%;top:${p.y}%" data-p="${i}" aria-label="${p.n}"><span>${i + 1}</span></button>`).join('')}
      </div>
    </div>
    <ol class="m-plist" id="plist">
      ${parts.map((p, i) => `<li data-p="${i}"><span class="k">${String(i + 1).padStart(2, '0')}</span><div><h4>${p.n}</h4><p>${p.d}</p></div></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section m-road" id="roadmap">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">${T('Roadmap', 'Rencana')}</p>
      <h2>${T('From a desk robot <em>to a real car.</em>', 'Dari robot meja <em>ke mobil sungguhan.</em>')}</h2>
    </div>
    <div class="m-stages">
      ${[
        { s: 'done', img: 'robot', k: T('Stage 1', 'Tahap 1'), st: T('Done', 'Selesai'), h: T('Vehicle without a driver seat', 'Kendaraan tanpa kursi pengemudi'), c: 'Rp508.462', n: T('Microbit V2, HC SR04, Microbit Yahboom, LED, Yahboom battery, 2 wheels, Micro USB cable.', 'Microbit V2, HC SR04, Microbit Yahboom, LED, baterai Yahboom, 2 roda, kabel Micro USB.') },
        { s: 'late', img: 'stage2', k: T('Stage 2', 'Tahap 2'), st: T('Delayed', 'Tertunda'), h: T('Single seat vehicle', 'Kendaraan satu kursi'), c: 'Rp85.286.500', n: T('Cost based on a Universitas Muhammadiyah Surakarta publication. The MITA sensor is not included yet.', 'Biaya berdasarkan publikasi Universitas Muhammadiyah Surakarta. Belum termasuk sensor MITA.') },
        { s: 'next', img: 'stage3', k: T('Stage 3', 'Tahap 3'), st: T('Next', 'Berikutnya'), h: T('Vehicle with about four seats', 'Kendaraan sekitar empat kursi'), c: T('Rp300 million to 1 billion+', 'Rp300 jt sampai 1 M+'), n: T('Starts once stage 2 is complete.', 'Dimulai setelah Tahap 2 selesai.') },
      ].map((x, i) => `
      <article class="m-stage is-${x.s} reveal" style="--i:${i}">
        <div class="m-stage-top"><span class="k">${x.k}</span><span class="st">${x.s === 'done' ? ICON.check : x.s === 'late' ? ICON.clock : ''}${x.st}</span></div>
        <div class="m-stage-img">${img(x.img, x.h)}</div>
        <h3>${x.h}</h3>
        <p class="c">${x.c}</p>
        <p class="n">${x.n}</p>
      </article>`).join('')}
    </div>

    <div class="m-sub reveal"><p class="eyebrow">${T('Stage 2 so far', 'Progres Tahap 2')}</p></div>
    <div class="m-progress">
      <figure class="reveal">${img('design', T('Three design alternatives for stage 2', 'Tiga alternatif desain Tahap 2'))}<figcaption><b>${T('Three design alternatives', 'Tiga alternatif desain')}</b>${T('Body and chassis options for the single seat car, fitted to MITA\'s components.', 'Pilihan bodi dan sasis untuk kendaraan satu kursi, disesuaikan dengan komponen MITA.')}</figcaption></figure>
      <figure class="reveal">${img('aici', T('Presenting MITA to the AICI team on a video call', 'Presentasi MITA ke tim AICI lewat panggilan video'))}<figcaption><b>${T('AICI, Universitas Indonesia', 'AICI, Universitas Indonesia')}</b>${T('Partnership with the Artificial Intelligence Center Indonesia to develop the stage 2 sensor, starting with a presentation of MITA to their team.', 'Kerja sama dengan Artificial Intelligence Center Indonesia untuk mengembangkan sensor Tahap 2, diawali presentasi MITA ke tim mereka.')}</figcaption></figure>
      <figure class="reveal">${img('bappeda', T('Meeting about MITA at Bappeda Kota Depok', 'Pertemuan tentang MITA di Bappeda Kota Depok'))}<figcaption><b>Bappeda ${T('and', 'dan')} Dishub Kota Depok</b>${T('MITA offered to the local government to develop stage 2 together.', 'MITA ditawarkan ke pemerintah setempat untuk mengembangkan Tahap 2 bersama.')}</figcaption></figure>
    </div>

    <div class="m-laying reveal">
      <div class="m-ev">
        ${img('ev', T('Sensor placement on an electric car', 'Peletakan sensor pada mobil listrik'))}
        <span class="m-ping" style="left:15.4%;top:41%"></span>
      </div>
      <div>
        <p class="eyebrow">${T('Stage 2 and 3', 'Tahap 2 dan 3')}</p>
        <h3>${T('The same sensor, mounted on an electric car.', 'Sensor yang sama, dipasang di mobil listrik.')}</h3>
        <p>${T('The visual from the booklet shows where the MITA sensor sits once it moves from the prototype to a real vehicle: at the front, facing the road.', 'Visual dari booklet menunjukkan letak sensor MITA saat berpindah dari prototipe ke kendaraan sungguhan: di bagian depan, menghadap jalan.')}</p>
      </div>
    </div>

    <div class="m-sub reveal"><p class="eyebrow">${T('Simulation, stage 2 and 3', 'Simulasi Tahap 2 dan 3')}</p></div>
    <div class="m-steps m-steps-sim">
      ${[
        T('A driver who is speeding and impaired heads toward an object that could cause a crash.', 'Pengemudi sedang ngebut dalam keadaan human error, dan di depannya ada objek yang bisa menyebabkan kecelakaan.'),
        T('Even with human error such as drunk driving, the MITA sensor steers the car around the object on its own.', 'Walaupun pengemudi dalam keadaan human error (mabuk), sensor MITA menghindar secara otomatis sehingga tidak terjadi kecelakaan.'),
        T('After avoiding it the car carries on as normal, and the driver learns that driving impaired is never safe.', 'Setelah menghindar, mobil melaju seperti semula, dan pengemudi belajar bahwa berkendara dalam keadaan mabuk tidak aman.'),
      ].map((t, i) => `<figure class="m-step reveal" style="--i:${i}"><div class="m-ph wide">${img('sim' + (i + 1), T('Simulation, step ', 'Simulasi, langkah ') + (i + 1))}<span class="m-num">${i + 1}</span></div><figcaption>${t}</figcaption></figure>`).join('')}
    </div>
  </div>
</section>

<section class="section wrap" id="outreach">
  <div class="sec-head reveal">
    <p class="eyebrow">${T('Outreach', 'Sosialisasi')}</p>
    <h2>${T('Taken to the people <em>who decide.</em>', 'Dibawa langsung ke <em>para pengambil keputusan.</em>')}</h2>
    <p class="lead m-sublead">${T('Government is where policy on safe smart vehicles is made, so stage 1 was presented there first, with mentoring from the AICI team at Universitas Indonesia.', 'Pemerintah adalah tempat kebijakan kendaraan cerdas berkeselamatan dirumuskan, jadi Tahap 1 dipresentasikan di sana, dengan pendampingan tim AICI Universitas Indonesia.')}</p>
  </div>
  <div class="m-out">
    <figure class="reveal">${img('sos-jabar', T('MITA presented to staff of the West Java provincial government', 'Sosialisasi MITA di lingkungan Pemprov Jawa Barat'))}<figcaption><b>${T('West Java provincial government', 'Pemprov Jawa Barat')}</b>${T('Presented to transport officers of the province.', 'Dipresentasikan ke jajaran perhubungan provinsi.')}</figcaption></figure>
    <figure class="reveal">${img('dishub', T('MITA demonstrated with Dishub Kota Depok officers', 'Demonstrasi MITA bersama petugas Dishub Kota Depok'))}<figcaption><b>${T('Kota Depok city government', 'Pemkot Depok')}</b>${T('Demonstrated to Dishub Kota Depok, part of the city\'s policy makers on safe vehicles.', 'Didemonstrasikan ke Dishub Kota Depok, bagian dari perumus kebijakan kendaraan berkeselamatan.')}</figcaption></figure>
    <article class="m-out-card reveal">
      <span class="m-out-ic">${ICON.school}</span>
      <b>SLB Negeri Kota Depok</b>
      <p>${T('Students at the special needs school welcomed MITA warmly and learned that a vehicle fitted with sensors makes the road safer.', 'Adik adik di SLB menyambut MITA dengan antusias dan belajar bahwa kendaraan bersensor membuat jalan lebih aman.')}</p>
    </article>
  </div>
</section>

<div class="marquee m-marquee reveal">
  <span class="mq-label">${T('Supported by', 'Didukung oleh')}</span>
  <div class="mq-view" aria-label="${T('Supporting institutions', 'Institusi pendukung')}"><div class="marquee-track">${Array(4).fill(supporters.map((l, i) => `<img class="lg-${l[0]}" src="mita/logos/${l[0]}.webp" alt="${l[1]}" title="${l[1]}"${i ? ' loading="lazy"' : ''} />`).join('')).join('')}</div></div>
</div>

<section class="section m-impact" id="impact">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">${T('Impact', 'Dampak')}</p>
      <h2>${T('Why it <em>matters.</em>', 'Mengapa ini <em>penting.</em>')}</h2>
    </div>
    <div class="m-benefits">
      ${[
        [ICON.shield, T('Lower accident risk', 'Mengurangi risiko kecelakaan'), T('The sensor reacts to what is ahead even when the driver does not, protecting the people in the car.', 'Sensor bereaksi terhadap apa yang ada di depan meski pengemudi lengah, melindungi orang di dalam kendaraan.')],
        [ICON.eye, T('A calmer drive', 'Berkendara lebih nyaman'), T('Less stress and fatigue in dense traffic or at night, because the car watches the road too.', 'Mengurangi stres dan lelah di lalu lintas padat atau malam hari, karena mobil ikut mengawasi jalan.')],
        [ICON.wheel, T('Sharper driver awareness', 'Pengemudi lebih waspada'), T('Detecting vehicles, pedestrians, cyclists and obstacles keeps the driver alert to danger.', 'Mendeteksi kendaraan, pejalan kaki, pesepeda dan rintangan membuat pengemudi lebih waspada terhadap bahaya.')],
      ].map(([ic, h, p], i) => `<article class="m-ben reveal" style="--i:${i}"><span class="m-ben-ic">${ic}</span><h3>${h}</h3><p>${p}</p></article>`).join('')}
    </div>
    <div class="m-sdg reveal">
      <div class="m-sdg-head">
        <h3>${T('Seven Sustainable Development Goals', 'Tujuh Tujuan Pembangunan Berkelanjutan')}</h3>
        <p>${T('Reached once MITA moves into stage 2 and 3.', 'Tercapai saat MITA masuk Tahap 2 dan 3.')}</p>
      </div>
      <div class="m-sdg-grid">${sdgs.map(([n, t]) => `<figure title="SDG ${n}">${img('sdg' + n, `SDG ${n}, ${t}`)}</figure>`).join('')}</div>
    </div>
  </div>
</section>

<section class="section m-bookwrap" id="booklet">
  <div class="wrap">
    <div class="m-book-head">
      <div class="sec-head reveal">
        <p class="eyebrow">Booklet</p>
        <h2>${T('Flip through <em>the booklet.</em>', 'Buka lembar <em>booklet.</em>')}</h2>
      </div>
      <div class="m-book-nav reveal">
        <button type="button" class="m-icon" data-b="-1" aria-label="${T('Previous', 'Sebelumnya')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <button type="button" class="m-icon" data-b="1" aria-label="${T('Next', 'Berikutnya')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      </div>
    </div>
  </div>
  <div class="m-book" id="book">
    ${book.map((p, i) => `<button type="button" class="m-page" data-k="${i}"><img src="mita/book/p${String(p).padStart(2, '0')}.webp" alt="${T('Booklet page', 'Halaman booklet')} ${p}, ${bookName[p]}" loading="lazy" decoding="async" /><span>${String(i + 1).padStart(2, '0')} · ${bookName[p]}</span></button>`).join('')}
  </div>
</section>

<section class="m-close" id="contact">
  <div class="shards" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  <div class="wrap">
    <h2 class="m-motto reveal">${T('<span>Avoid accidents.</span><span>Safe transport.</span><span>A more comfortable ride.</span>', '<span>Hindari kecelakaan.</span><span>Transportasi aman.</span><span>Berkendara lebih nyaman.</span>')}</h2>
    <p class="m-close-lead reveal">${T('Open to working with government, universities and industry to take MITA to stage 2.', 'Terbuka untuk bekerja sama dengan pemerintah, kampus dan industri untuk membawa MITA ke Tahap 2.')}</p>
    <div class="m-cta reveal">
      <a class="btn m-amber" href="mailto:ghaisansyams@gmail.com">${ICON.mail}ghaisansyams@gmail.com</a>
      <a class="btn m-ghost" href="https://wa.me/6282211278857" target="_blank" rel="noopener">${ICON.wa}WhatsApp</a>
      <a class="btn m-ghost" href="./">${ICON.back}${T('Back to portfolio', 'Kembali ke portofolio')}</a>
    </div>
  </div>
  <footer class="wrap m-footer"><span>Ghaisan Raziq Syams</span><span>MITA · Microbit Accident Avoider · 2024</span></footer>
</section>

<div class="m-lb" id="lb" hidden>
  <button type="button" class="m-lb-x" data-x aria-label="${T('Close', 'Tutup')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
  <button type="button" class="m-lb-a prev" data-d="-1" aria-label="${T('Previous', 'Sebelumnya')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  <img id="lbImg" alt="" />
  <button type="button" class="m-lb-a next" data-d="1" aria-label="${T('Next', 'Berikutnya')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  <p id="lbCap"></p>
</div>
`

document.documentElement.lang = lang
document.title = T('MITA, Microbit Accident Avoider · Ghaisan Raziq Syams', 'MITA, Microbit Accident Avoider · Ghaisan Raziq Syams')
applyStatic()
mountSwitch()
reveal()

// ---------- hero HUD: distance counts down, then the car avoids ----------
{
  const d = $('#hudD'), s = $('#hudS'), hud = d.closest('.m-hud')
  let v = 48
  if (!reduce) setInterval(() => {
    v -= 3
    if (v < 15) { hud.classList.add('warn'); s.textContent = T('Avoiding', 'Menghindar') }
    if (v < 6) { v = 48; hud.classList.remove('warn'); s.textContent = T('Clear', 'Aman') }
    d.textContent = v
  }, 260)
}

// ---------- count up ----------
{
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return
    io.unobserve(e.target)
    const el = e.target, to = +el.dataset.count, dec = +(el.dataset.dec || 0)
    if (reduce) { el.textContent = num(to, dec); return }
    const t0 = performance.now(), dur = 1400
    const tick = t => {
      const k = Math.min(1, (t - t0) / dur), e3 = 1 - (1 - k) ** 3
      el.textContent = num(to * e3, dec)
      if (k < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }), { threshold: 0.6 })
  document.querySelectorAll('[data-count]').forEach(el => io.observe(el))
}

// ---------- Depok chart ----------
{
  const det = $('#detail')
  const show = i => {
    const r = depok[i]
    det.innerHTML = `<p class="eyebrow">${r[0]}</p><b>${num(r[1])}</b><span class="u">${T('accidents', 'kejadian')}</span>
    <dl><div><dt>${T('Deaths', 'Meninggal')}</dt><dd>${num(r[2])}</dd></div><div><dt>${T('Serious injuries', 'Luka berat')}</dt><dd>${num(r[3])}</dd></div><div><dt>${T('Minor injuries', 'Luka ringan')}</dt><dd>${num(r[4])}</dd></div><div><dt>${T('Material loss', 'Kerugian materiil')}</dt><dd>${rupiah(r[5])}</dd></div></dl>`
    document.querySelectorAll('.m-bar').forEach(b => { const on = +b.dataset.i === i; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on) })
  }
  $('#bars').addEventListener('click', e => { const b = e.target.closest('.m-bar'); if (b) show(+b.dataset.i) })
  show(depok.length - 1)
}

// ---------- component hotspots ----------
{
  const items = [...document.querySelectorAll('.m-plist li')], dots = [...document.querySelectorAll('.m-dot')]
  const set = i => { items.forEach((li, k) => li.classList.toggle('on', k === i)); dots.forEach((d, k) => d.classList.toggle('on', k === i)) }
  ;[...items, ...dots].forEach(el => {
    el.addEventListener('mouseenter', () => set(+el.dataset.p))
    el.addEventListener('click', () => set(+el.dataset.p))
  })
  set(1)
}

// ---------- booklet strip and lightbox ----------
{
  const strip = $('#book'), lb = $('#lb'), li = $('#lbImg'), cap = $('#lbCap')
  let k = 0
  document.querySelectorAll('[data-b]').forEach(b => b.addEventListener('click', () => {
    const w = strip.querySelector('.m-page').getBoundingClientRect().width + 16
    strip.scrollBy({ left: +b.dataset.b * w * 2, behavior: reduce ? 'auto' : 'smooth' })
  }))
  const open = i => {
    k = (i + book.length) % book.length
    const p = book[k]
    li.src = `mita/book/p${String(p).padStart(2, '0')}.webp`
    li.alt = `${T('Booklet page', 'Halaman booklet')} ${p}, ${bookName[p]}`
    cap.textContent = `${k + 1} / ${book.length} · ${bookName[p]}`
  }
  let last = null
  strip.addEventListener('click', e => {
    const b = e.target.closest('.m-page'); if (!b) return
    last = b; open(+b.dataset.k); lb.hidden = false; document.body.style.overflow = 'hidden'; lb.querySelector('[data-x]').focus()
  })
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; last?.focus() }
  lb.addEventListener('click', e => {
    if (e.target.closest('[data-x]') || e.target === lb) return close()
    const a = e.target.closest('[data-d]'); if (a) open(k + +a.dataset.d)
  })
  addEventListener('keydown', e => {
    if (lb.hidden) return
    if (e.key === 'Escape') close()
    if (e.key === 'ArrowRight') open(k + 1)
    if (e.key === 'ArrowLeft') open(k - 1)
  })
}

// ---------- nav and progress ----------
{
  const nav = $('#nav'), bar = $('#progress')
  const onScroll = () => {
    nav.classList.toggle('scrolled', scrollY > 24)
    bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`
  }
  addEventListener('scroll', onScroll, { passive: true })
  onScroll()
}

// ---------- the simulator: the same loop as the MakeCode program ----------
{
  const cv = $('#sim'), ctx = cv.getContext('2d')
  const W = 200, H = 110, R = 6, LIMIT = 15 // arena in cm, robot radius, trigger distance
  const SPEED = { run: 34, back: -54 }, SPIN = 9, HOLD = 0.1, SLOW = 0.5 // speed 100 and 80, spin right, pause 100 ms, shown in slow motion
  const label = { run: 'Run', back: 'Back', spin: 'SpinRight' }
  const start = () => [{ x: 118, y: 0, w: 14, h: 48 }, { x: 52, y: 74, w: 30, h: 14 }, { x: 160, y: 66, w: 16, h: 16 }]
  let boxes, bot, st, left, d, trail, playing = !reduce, visible = false, s = 1, raf = 0, prev = 0
  const reset = () => { boxes = start(); bot = { x: 26, y: 40, a: 0.12 }; st = 'run'; left = 0; d = 99; trail = [] }
  reset()

  const ray = (ox, oy, dx, dy) => {
    let best = Infinity
    if (dx > 0) best = Math.min(best, (W - ox) / dx); if (dx < 0) best = Math.min(best, -ox / dx)
    if (dy > 0) best = Math.min(best, (H - oy) / dy); if (dy < 0) best = Math.min(best, -oy / dy)
    for (const b of boxes) {
      let t0 = -Infinity, t1 = Infinity, miss = false
      for (const [o, v, lo, hi] of [[ox, dx, b.x, b.x + b.w], [oy, dy, b.y, b.y + b.h]]) {
        if (Math.abs(v) < 1e-9) { if (o < lo || o > hi) miss = true; continue }
        let a = (lo - o) / v, c = (hi - o) / v
        if (a > c) [a, c] = [c, a]
        t0 = Math.max(t0, a); t1 = Math.min(t1, c)
      }
      if (!miss && t0 <= t1 && t1 >= 0) best = Math.min(best, Math.max(0, t0))
    }
    return best
  }
  // the beam covers the width of the car and spreads a little, like the HC SR04
  const measure = () => {
    let m = Infinity
    const cx = Math.cos(bot.a), cy = Math.sin(bot.a)
    for (const k of [-1, -0.5, 0, 0.5, 1]) {
      const ox = bot.x + cx * R - cy * k * R * 0.8, oy = bot.y + cy * R + cx * k * R * 0.8, a = bot.a + k * 0.13
      m = Math.min(m, ray(ox, oy, Math.cos(a), Math.sin(a)))
    }
    return m
  }
  const blocked = (x, y) => x < R || y < R || x > W - R || y > H - R || boxes.some(b => {
    const qx = Math.max(b.x, Math.min(x, b.x + b.w)), qy = Math.max(b.y, Math.min(y, b.y + b.h))
    return (x - qx) ** 2 + (y - qy) ** 2 < R * R
  })

  const step = dt => {
    if (st === 'run') {
      d = measure() // set jarak to ultrasonic distance
      if (d < LIMIT) { st = 'back'; left = HOLD } // if jarak < 15
    }
    if (st === 'back' || st === 'run') {
      const v = SPEED[st] * dt, nx = bot.x + Math.cos(bot.a) * v, ny = bot.y + Math.sin(bot.a) * v
      if (!blocked(nx, ny)) { bot.x = nx; bot.y = ny }
    } else bot.a += SPIN * dt
    if (st !== 'run') {
      left -= dt
      if (left <= 0) { if (st === 'back') { st = 'spin'; left = HOLD } else st = 'run' }
    }
    if (!trail.length || Math.hypot(trail.at(-1)[0] - bot.x, trail.at(-1)[1] - bot.y) > 2.5) { trail.push([bot.x, bot.y]); if (trail.length > 90) trail.shift() }
  }

  const size = () => {
    const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1)
    cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.width * H / W * dpr); s = cv.width / W
  }
  const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r) }

  const draw = () => {
    ctx.setTransform(s, 0, 0, s, 0, 0)
    ctx.fillStyle = '#f3f5fb'; ctx.fillRect(0, 0, W, H)
    ctx.strokeStyle = 'rgba(23,70,200,.08)'; ctx.lineWidth = 0.25
    for (let x = 10; x < W; x += 10) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke() }
    for (let y = 10; y < H; y += 10) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke() }
    // trail
    trail.forEach(([x, y], i) => { ctx.fillStyle = `rgba(23,70,200,${(i / trail.length) * 0.35})`; ctx.beginPath(); ctx.arc(x, y, 0.7, 0, 7); ctx.fill() })
    // obstacles
    boxes.forEach(b => {
      ctx.fillStyle = '#ffc247'; rr(b.x, b.y, b.w, b.h, 1.4); ctx.fill()
      ctx.strokeStyle = '#e59a00'; ctx.lineWidth = 0.5; ctx.stroke()
      ctx.fillStyle = 'rgba(0,0,0,.07)'
      for (let k = 2; k < b.w + b.h; k += 4) { ctx.beginPath(); ctx.moveTo(b.x + Math.min(k, b.w), b.y + Math.max(0, k - b.w)); ctx.lineTo(b.x + Math.max(0, k - b.h), b.y + Math.min(k, b.h)); ctx.lineTo(b.x + Math.max(0, k - b.h) + 1.2, b.y + Math.min(k, b.h)); ctx.lineTo(b.x + Math.min(k, b.w) + 1.2, b.y + Math.max(0, k - b.w)); ctx.fill() }
    })
    // beam
    const near = d < LIMIT, reach = Math.min(d, 70)
    ctx.save(); ctx.translate(bot.x, bot.y); ctx.rotate(bot.a)
    const g = ctx.createLinearGradient(R, 0, R + reach, 0)
    g.addColorStop(0, near ? 'rgba(230,57,70,.45)' : 'rgba(23,70,200,.28)'); g.addColorStop(1, near ? 'rgba(230,57,70,.08)' : 'rgba(23,70,200,.03)')
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(R, -R * 0.8); ctx.lineTo(R + reach, -R * 0.8 - reach * 0.13); ctx.lineTo(R + reach, R * 0.8 + reach * 0.13); ctx.lineTo(R, R * 0.8); ctx.fill()
    ctx.setLineDash([1.2, 1.2]); ctx.strokeStyle = near ? 'rgba(230,57,70,.8)' : 'rgba(23,70,200,.35)'; ctx.lineWidth = 0.35
    ctx.beginPath(); ctx.arc(0, 0, R + LIMIT, -0.45, 0.45); ctx.stroke(); ctx.setLineDash([])
    // robot, seen from above
    ctx.fillStyle = '#1b1f2a'; rr(-6.5, -7.4, 4.4, 2.6, 0.8); ctx.fill(); rr(-6.5, 4.8, 4.4, 2.6, 0.8); ctx.fill()
    ctx.fillStyle = '#e9edf5'; rr(-5.7, -7.1, 2.8, 2, 0.6); ctx.fill(); rr(-5.7, 5.1, 2.8, 2, 0.6); ctx.fill()
    ctx.fillStyle = '#12151d'; rr(-6, -5, 11.6, 10, 2.6); ctx.fill()
    ctx.fillStyle = '#2c3242'; rr(-4.6, -3.6, 6.4, 7.2, 1.2); ctx.fill()
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { ctx.fillStyle = (i + j) % 2 ? 'rgba(255,80,80,.9)' : 'rgba(255,80,80,.25)'; ctx.fillRect(-4 + i * 1.2, -3 + j * 1.2, 0.6, 0.6) }
    ctx.fillStyle = '#cfd6e2'; ctx.beginPath(); ctx.arc(R - 0.2, -2.3, 1.5, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(R - 0.2, 2.3, 1.5, 0, 7); ctx.fill()
    ctx.fillStyle = '#7c8597'; ctx.beginPath(); ctx.arc(R - 0.2, -2.3, 0.7, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(R - 0.2, 2.3, 0.7, 0, 7); ctx.fill()
    ctx.restore()
  }

  const ui = () => {
    $('#simD').textContent = d > 400 ? '400+' : num(d, 0)
    $('#simS').textContent = label[st]
    $('#simS').parentElement.classList.toggle('warn', st !== 'run')
    document.querySelectorAll('.m-code [data-s]').forEach(el => el.classList.toggle('on', el.dataset.s === st))
  }
  const frame = t => {
    raf = 0
    const dt = Math.min(0.05, (t - prev) / 1000) * SLOW; prev = t
    for (let i = 0; i < 4; i++) step(dt / 4)
    draw(); ui()
    if (playing && visible) raf = requestAnimationFrame(frame)
  }
  const go = () => { if (playing && visible && !raf) { prev = performance.now(); raf = requestAnimationFrame(frame) } }
  const btn = $('#simPlay')
  const setPlay = p => { playing = p; btn.innerHTML = p ? ICON.pause : ICON.play; btn.setAttribute('aria-label', p ? T('Pause', 'Jeda') : T('Play', 'Putar')); go() }
  btn.addEventListener('click', () => setPlay(!playing))
  $('#simReset').addEventListener('click', () => { reset(); draw(); ui() })
  cv.addEventListener('pointerdown', e => {
    const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H
    const b = { x: Math.max(0, Math.min(W - 14, x - 7)), y: Math.max(0, Math.min(H - 14, y - 7)), w: 14, h: 14 }
    const qx = Math.max(b.x, Math.min(bot.x, b.x + b.w)), qy = Math.max(b.y, Math.min(bot.y, b.y + b.h))
    if ((bot.x - qx) ** 2 + (bot.y - qy) ** 2 < (R + 3) ** 2) return
    boxes.push(b); if (boxes.length > 9) boxes.splice(3, 1)
    draw()
  })
  new IntersectionObserver(es => { visible = es[0].isIntersecting; go() }, { threshold: 0.15 }).observe(cv)
  new ResizeObserver(() => { size(); draw() }).observe(cv)
  setPlay(playing)
  size(); d = measure(); draw(); ui()
}

import('./visitors.js')
