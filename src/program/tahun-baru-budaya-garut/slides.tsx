import type { ReactNode } from "react";
import latarMewah from "@/assets/tahun-baru-latar-mewah.webp.asset.json";
import {
  KONTEN_SANGGAR_TAHUN_BARU,
  KOMPOSISI_PENARI_TAHUN_BARU,
  PARADE_TARI_NUSANTARA,
  PENJELASAN_KONSEP_TAHUN_BARU,
  TOTAL_PENARI_TAHUN_BARU,
  TAHUN_BARU_BUDAYA,
  proposalTahunBaruWaUrl,
  type ButirKonsepSanggar,
  type JenisSlideTahunBaru,
  type TariNusantara,
} from "@/data/tahun-baru-budaya";

function Frame({ children, foto, shade = "left" }: { children: ReactNode; foto?: string; shade?: "left" | "cover" | "content" }) {
  return (
    <div className={`tbb-slide ${foto ? "tbb-slide-photo" : "tbb-slide-editorial"}`}>
      <img src={foto ?? latarMewah.url} alt="" className="tbb-photo" />
      <div className={foto ? `tbb-shade-${shade}` : "tbb-shade-editorial"} />
      <div className="tbb-body">{children}</div>
      <footer className="tbb-footer z-10">
        <span>Gema Budaya Nusantara · Konsep Kolaborasi Talent & Sanggar · Saduli Ragap Present</span>
      </footer>
    </div>
  );
}

function GridKonsep({ items, duaKolom = false }: { items: readonly ButirKonsepSanggar[]; duaKolom?: boolean }) {
  return (
    <div className={`tbb-content-grid ${duaKolom ? "grid-cols-2" : "grid-cols-3"}`}>
      {items.map((it) => (
        <div key={it.label} className="tbb-card">
          <p className="tbb-card-label">{it.label}</p>
          <h3 className="tbb-card-title">{it.judul}</h3>
          <p className="tbb-card-copy">{it.isi}</p>
        </div>
      ))}
    </div>
  );
}

function SlideParadeTari({ tari }: { tari: TariNusantara | undefined }) {
  if (!tari) return null;
  return (
    <Frame>
      <div className="tbb-dance-layout">
        <figure className="tbb-costume">
          <img src={tari.fotoBusana} alt={`Ilustrasi referensi busana ${tari.tarian}`} />
          <figcaption>Busana panggung</figcaption>
        </figure>
        <div className="tbb-dance-copy">
          <p className="tbb-eyebrow">{tari.wilayah} · Usulan Penampilan</p>
          <h2 className="tbb-title">{tari.tarian}</h2>
          <p className="tbb-lead">{tari.makna}</p>
          <dl className="tbb-dance-details">
            <div><dt>Asal daerah</dt><dd>{tari.asal}</dd></div>
            <div><dt>Busana & properti</dt><dd>{tari.busana}</dd></div>
            <div><dt>Judul lagu / iringan</dt><dd><strong>{tari.lagu}</strong><p>{tari.catatanIringan}</p></dd></div>
          </dl>
          <p className="tbb-dance-note">Busana, karya, dan rekaman merupakan usulan untuk dikonfirmasi bersama sanggar. <a href={tari.sumber} target="_blank" rel="noopener noreferrer">Referensi budaya ↗</a></p>
        </div>
      </div>
    </Frame>
  );
}

function TombolDiskusi() {
  return (
    <a
      href={proposalTahunBaruWaUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center rounded-full bg-[var(--tbb-gold)] px-[2.2cqw] py-[1cqw] text-[1.2cqw] font-bold text-[var(--tbb-bg)] transition hover:brightness-110"
    >
      Diskusikan Kolaborasi Sanggar (WhatsApp)
    </a>
  );
}

export function SlideTahunBaru({ id }: { id: JenisSlideTahunBaru }) {
  switch (id) {
    case "sampul":
      return (
        <Frame foto={TAHUN_BARU_BUDAYA.sampul} shade="cover">
          <div className="mt-auto pb-[2.6cqw]">
            <p className="tbb-eyebrow">{TAHUN_BARU_BUDAYA.mitra}</p>
            <h1 className="tbb-cover-title mt-[0.8cqw]">{TAHUN_BARU_BUDAYA.judul}</h1>
            <p className="mt-[1cqw] font-psg-display text-[1.7cqw] italic text-[var(--tbb-gold)]">{TAHUN_BARU_BUDAYA.tagline}</p>
            <div className="mt-[1.8cqw] flex flex-wrap gap-[1.8cqw] text-[1.08cqw] text-[var(--tbb-text)]/90">
              <span>{TOTAL_PENARI_TAHUN_BARU} penari · {KOMPOSISI_PENARI_TAHUN_BARU.lakiLaki} laki-laki · {KOMPOSISI_PENARI_TAHUN_BARU.perempuan} perempuan · Lima tarian daerah</span>
              <span>·</span>
              <span>{TAHUN_BARU_BUDAYA.lokasi} · Dokumen diskusi kreatif</span>
            </div>
          </div>
        </Frame>
      );
    case "tentang":
      return (
        <Frame>
          <p className="tbb-eyebrow">Tentang Konsep</p>
          <h2 className="tbb-title">Konsep Panggung Kolaborasi untuk Talent & Sanggar</h2>
          <p className="tbb-lead">{PENJELASAN_KONSEP_TAHUN_BARU}</p>
          <GridKonsep items={KONTEN_SANGGAR_TAHUN_BARU.tentang} />
          <p className="tbb-section-note">{TAHUN_BARU_BUDAYA.statusUsulan}</p>
        </Frame>
      );
    case "nilai":
      return (
        <Frame>
          <p className="tbb-eyebrow">Nilai Kolaborasi</p>
          <h2 className="tbb-title">Karya, Identitas, dan Proses Sanggar Tetap Menjadi Pusat</h2>
          <p className="tbb-lead">Kolaborasi tidak berarti menyeragamkan semua penampilan. Setiap sanggar tetap membawa karakter karya dan pengalaman yang dimilikinya.</p>
          <GridKonsep items={KONTEN_SANGGAR_TAHUN_BARU.nilai} />
        </Frame>
      );
    case "konsep":
      return (
        <Frame foto={TAHUN_BARU_BUDAYA.fotoPanggung} shade="left">
          <div className="my-auto max-w-[54%]">
            <p className="tbb-eyebrow">Konsep Panggung</p>
            <h2 className="tbb-title">Lima Tarian, Satu Perjalanan Nusantara</h2>
            <p className="tbb-lead !max-w-full">Usulan alur dimulai dari energi Papua, kelincahan Sumatera Barat, penyambutan Bali, keanggunan Jawa Tengah, lalu ditutup oleh semangat Jawa Barat sebagai tuan rumah.</p>
            <ul className="mt-[1.8cqw] space-y-[0.9cqw] text-[1.18cqw] text-[var(--tbb-text)]">
              <li>• <strong>Satu Tim</strong> berisi 5 laki-laki dan 9 perempuan, dengan formasi sesuai karya.</li>
              <li>• <strong>Transisi Mengalir</strong> memberi waktu untuk pergantian kostum dan iringan.</li>
              <li>• <strong>Salam Penutup</strong> seluruh penari kembali bersama; bukan tarian tambahan.</li>
            </ul>
          </div>
        </Frame>
      );
    case "tari-papua": return <SlideParadeTari tari={PARADE_TARI_NUSANTARA[0]} />;
    case "tari-sumatera-barat": return <SlideParadeTari tari={PARADE_TARI_NUSANTARA[1]} />;
    case "tari-bali": return <SlideParadeTari tari={PARADE_TARI_NUSANTARA[2]} />;
    case "tari-jawa-tengah": return <SlideParadeTari tari={PARADE_TARI_NUSANTARA[3]} />;
    case "tari-jawa-barat": return <SlideParadeTari tari={PARADE_TARI_NUSANTARA[4]} />;
    case "peran":
      return (
        <Frame>
          <p className="tbb-eyebrow">Peran dalam Kolaborasi</p>
          <h2 className="tbb-title">Setiap Talent Punya Ruang Berkontribusi</h2>
          <p className="tbb-lead">Bentuk keterlibatan dapat disesuaikan dengan bidang, pengalaman, dan karya yang ingin dibawa.</p>
          <GridKonsep items={KONTEN_SANGGAR_TAHUN_BARU.peran} duaKolom />
        </Frame>
      );
    case "persiapan":
      return (
        <Frame>
          <p className="tbb-eyebrow">Bahan Diskusi dari Sanggar</p>
          <h2 className="tbb-title">Apa yang Perlu Disiapkan untuk Berdiskusi?</h2>
          <p className="tbb-lead">Tidak perlu membuat proposal baru. Informasi sederhana berikut sudah cukup untuk memulai pembicaraan.</p>
          <GridKonsep items={KONTEN_SANGGAR_TAHUN_BARU.persiapan} duaKolom />
        </Frame>
      );
    case "alur":
      return (
        <Frame>
          <p className="tbb-eyebrow">Alur Kolaborasi</p>
          <h2 className="tbb-title">Dari Perkenalan sampai Penampilan</h2>
          <p className="tbb-lead">Setiap tahap menjadi ruang diskusi. Belum ada kewajiban tampil sebelum konsep dan kesepakatan dibicarakan bersama.</p>
          <GridKonsep items={KONTEN_SANGGAR_TAHUN_BARU.alur} duaKolom />
        </Frame>
      );
    case "artistik":
      return (
        <Frame>
          <p className="tbb-eyebrow">Arah Artistik</p>
          <h2 className="tbb-title">Musik, Kostum, dan Properti Mengikuti Kebutuhan Karya</h2>
          <p className="tbb-lead">Keputusan artistik tidak dibuat sepihak. Sanggar memahami karyanya, sedangkan kolaborasi membantu menyatukan kebutuhan antarpenampil.</p>
          <GridKonsep items={KONTEN_SANGGAR_TAHUN_BARU.artistik} />
        </Frame>
      );
    case "latihan":
      return (
        <Frame>
          <p className="tbb-eyebrow">Proses Kreatif</p>
          <h2 className="tbb-title">Latihan yang Menghormati Cara Kerja Setiap Sanggar</h2>
          <p className="tbb-lead">Tidak semua latihan harus dilakukan bersama. Pertemuan lintas sanggar difokuskan pada bagian yang benar-benar membutuhkan penyatuan.</p>
          <GridKonsep items={KONTEN_SANGGAR_TAHUN_BARU.latihan} />
          <p className="tbb-section-note">Jadwal latihan disepakati setelah kesiapan talent dan agenda masing-masing sanggar diketahui.</p>
        </Frame>
      );
    case "kesepakatan":
      return (
        <Frame>
          <p className="tbb-eyebrow">Kesepakatan Kreatif</p>
          <h2 className="tbb-title">Hal yang Perlu Jelas Sebelum Karya Dipentaskan</h2>
          <p className="tbb-lead">Kesepakatan dibuat untuk menjaga karya, talent, dan hubungan kerja sama semua pihak.</p>
          <GridKonsep items={KONTEN_SANGGAR_TAHUN_BARU.kesepakatan} duaKolom />
        </Frame>
      );
    case "dokumentasi":
      return (
        <Frame foto={TAHUN_BARU_BUDAYA.fotoPanggung} shade="left">
          <div className="my-auto max-w-[54%]">
            <p className="tbb-eyebrow">Dokumentasi & Atribusi</p>
            <h2 className="tbb-title">Karya Sanggar Tetap Terlihat</h2>
            <p className="tbb-lead !max-w-full">Dokumentasi bukan sekadar pelengkap. Identitas kreator dan persetujuan penggunaan rekaman perlu dibicarakan sejak proses awal.</p>
            <ul className="mt-[1.8cqw] space-y-[0.9cqw] text-[1.12cqw] text-[var(--tbb-text)]">
              {KONTEN_SANGGAR_TAHUN_BARU.dokumentasi.map((item) => (
                <li key={item.label}>• <strong>{item.judul}</strong> — {item.isi}</li>
              ))}
            </ul>
          </div>
        </Frame>
      );
    case "gabung":
      return (
        <Frame>
          <p className="tbb-eyebrow">Ajakan Berkolaborasi</p>
          <h2 className="tbb-title">Siapa yang Bisa Membuka Diskusi?</h2>
          <p className="tbb-lead">Sanggar, talent, maupun kreator pendukung dapat memulai dari gagasan sederhana dan referensi karya yang sudah ada.</p>
          <GridKonsep items={KONTEN_SANGGAR_TAHUN_BARU.peserta} />
          <div className="mt-[2cqw]"><TombolDiskusi /></div>
        </Frame>
      );
    case "penutup":
      return (
        <Frame foto={TAHUN_BARU_BUDAYA.sampul} shade="content">
          <div className="my-auto max-w-[74%]">
            <p className="tbb-eyebrow">Langkah Berikutnya untuk Sanggar</p>
            <h2 className="tbb-cover-title mt-[0.6cqw]">Mari Bicarakan Penampilan Terbaik untuk Sanggar Anda</h2>
            <p className="tbb-lead mt-[1.2cqw] !max-w-full">Ceritakan karya, talent, dan gagasan yang ingin dibawa. Saduli Ragap akan berdiskusi mengenai kecocokan konsep serta bentuk kolaborasi yang paling masuk akal.</p>
            <div className="mt-[2.2cqw] flex flex-wrap items-center gap-[1.4cqw]">
              <TombolDiskusi />
              <span className="text-[1.1cqw] text-[var(--tbb-text)]/80">Saduli Ragap Present · +62 857-2498-1356</span>
            </div>
          </div>
        </Frame>
      );
  }
}
