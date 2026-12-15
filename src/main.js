import './style.css';

const app = document.querySelector('#app');

app.innerHTML = `
  <main class="shell">
    <header class="topbar">
      <div class="brand-mark">MV</div>
      <div>
        <div class="eyebrow">CREATIVE AUDIO WORKSTATION</div>
        <h1>Music Visualizer Studio</h1>
      </div>
      <span class="status"><i></i> LAB</span>
    </header>

    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">MILESTONE 00 · FOUNDATION</p>
        <h2>Render Engine<br><span>Laboratory</span></h2>
        <p class="muted">Fondasi proyek sudah siap. Kita akan menguji mesin render native secara terpisah sebelum membangun editor lengkap.</p>
      </div>
      <div class="visualizer" aria-label="Ilustrasi gelombang audio">
        ${Array.from({length:  thirty()}, (_, i) => `<span style="--i:${i};--h:${18 + ((i * 17) % 65)}%"></span>`).join('')}
      </div>
    </section>

    <section class="panel">
      <div class="section-head">
        <div><p class="eyebrow">OUTPUT PROFILE</p><h3>Target pengujian</h3></div>
        <span class="pill">Belum render</span>
      </div>
      <div class="stats">
        <div><small>Resolusi target</small><strong>1920 × 1080</strong></div>
        <div><small>Frame rate awal</small><strong>30 FPS</strong></div>
        <div><small>Video</small><strong>H.264</strong></div>
        <div><small>Audio</small><strong>AAC</strong></div>
      </div>
      <div class="notice"><b>Catatan:</b> UI ini belum melakukan export MP4. Tombol render baru akan diaktifkan setelah native encoder dan muxer lulus pengujian.</div>
    </section>

    <section class="panel">
      <p class="eyebrow">ROADMAP</p>
      <h3>Urutan pembangunan</h3>
      <ol class="roadmap">
        <li class="done"><span>01</span><div><b>Project scaffold</b><small>Vite + Capacitor + GitHub Actions</small></div><em>Siap</em></li>
        <li><span>02</span><div><b>Native capability test</b><small>Periksa codec dan kemampuan perangkat</small></div><em>Berikutnya</em></li>
        <li><span>03</span><div><b>Frame scheduler + renderer</b><small>Timestamp frame deterministik</small></div></li>
        <li><span>04</span><div><b>H.264 + AAC + MP4 muxer</b><small>Encoding dan sinkronisasi audio/video</small></div></li>
        <li><span>05</span><div><b>Long render validation</b><small>5 hingga 180 detik, 16:9 dan 9:16</small></div></li>
      </ol>
    </section>

    <footer>Music Visualizer Studio <span>·</span> Foundation build 0.1.0</footer>
  </main>
`;

function thirty() { return 30; }
