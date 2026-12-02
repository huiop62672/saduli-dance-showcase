import { NEMPO_WA_URL } from "@/lib/contact";
import busanaSajojo from "@/assets/tahun-baru-busana-sajojo.webp";
import busanaPiring from "@/assets/tahun-baru-busana-piring.webp";
import busanaPendet from "@/assets/tahun-baru-busana-pendet.webp";
import busanaGambyong from "@/assets/tahun-baru-busana-gambyong.webp";
import busanaJaipong from "@/assets/tahun-baru-busana-jaipong.webp";
import sampulPanggung from "@/assets/tahun-baru-sampul-penari.webp";

/** Browser-safe creative concept for talent and traditional arts studios. */
export const RUANG_LINGKUP_TAHUN_BARU = {
  jenis: "konsep-kolaborasi",
  audiens: ["talent", "sanggar"],
  bukanProposalEO: true,
} as const;

export const TAHUN_BARU_BUDAYA = {
  slug: "tahun-baru-budaya-garut",
  judul: "Gema Budaya Nusantara — Tahun Baru 2027",
  tagline: "Dari Garut untuk Nusantara — Konsep Kolaborasi Talent & Sanggar",
  penyelenggara: "Saduli Ragap Present",
  mitra: "Saduli Ragap Present · Konsep untuk Talent & Sanggar",
  tahun: "2026–2027",
  lokasi: "Hotel Harmoni Garut (rencana lokasi)",
  statusUsulan: "Konsep kreatif untuk talent dan sanggar dengan 12 penari dan lima tarian daerah. Pilihan karya, pembagian penari, jadwal, lokasi, dan kebutuhan artistik dikonfirmasi bersama sanggar.",
  sampul: sampulPanggung,
  fotoPanggung: "/media/tahun-baru-budaya/panggung-tari-nusantara.webp",
} as const;

export const KOMPOSISI_PENARI_TAHUN_BARU = {
  lakiLaki: 5,
  perempuan: 7,
} as const;

export const TOTAL_PENARI_TAHUN_BARU = KOMPOSISI_PENARI_TAHUN_BARU.lakiLaki + KOMPOSISI_PENARI_TAHUN_BARU.perempuan;

export const PENJELASAN_KONSEP_TAHUN_BARU = "Gema Budaya Nusantara menghadirkan perjalanan budaya melalui lima tarian: Papua, Sumatera Barat, Bali, Jawa Tengah, dan Jawa Barat. Sebanyak 12 penari—5 laki-laki dan 7 perempuan—menjadi satu tim yang membawakan rangkaian penampilan secara bergantian. Setiap tarian membawa karakter gerak, iringan, dan kostum daerahnya, disatukan oleh transisi yang mengalir untuk menyambut tahun baru di Hotel Harmoni Garut bersama Saduli Ragap Present.";

export type TariNusantara = {
  wilayah: string;
  tarian: string;
  makna: string;
  asal: string;
  busana: string;
  fotoBusana: string;
  lagu: string;
  catatanIringan: string;
  sumber: string;
  usulan: true;
};

/** Five requested regional dances; specific works remain references for studio discussion. */
export const PARADE_TARI_NUSANTARA: readonly TariNusantara[] = [
  { wilayah: "Papua", tarian: "Tari Sajojo", asal: "Papua, Indonesia", makna: "Langkah ritmis dan gerak kelompok membuka perjalanan Nusantara dengan energi kebersamaan.", busana: "Usulan busana panggung bernuansa Papua: atasan kain tertutup, rok serat di atas celana, ikat kepala dekoratif, dan kalung manik. Bukan klaim busana adat satu suku tertentu.", fotoBusana: busanaSajojo, lagu: "Sajojo", catatanIringan: "Usulan lagu Sajojo versi pertunjukan; tempo, durasi, dan rekaman dipilih bersama sanggar.", sumber: "https://id.wikipedia.org/wiki/Sajojo", usulan: true },
  { wilayah: "Sumatera Barat", tarian: "Tari Piring", asal: "Solok · Minangkabau, Sumatera Barat", makna: "Gerak lincah dan piring di kedua tangan menghadirkan warna Minangkabau. Tanpa atraksi pecahan kaca.", busana: "Baju kurung atau busana beludru bersulam emas, kain songket, serta hiasan kepala panggung. Penari laki-laki memakai celana longgar, kain pinggang, dan destar; properti dua piring.", fotoBusana: busanaPiring, lagu: "Instrumental Tari Piring", catatanIringan: "Label usulan rekaman talempong dan saluang, bukan judul lagu baku. Versi iringan mengikuti koreografi sanggar.", sumber: "https://kebudayaan.kemdikbud.go.id/bpnbsumbar/tari-piring-tarian-tradisional-khas-minangkabau/", usulan: true },
  { wilayah: "Bali", tarian: "Tari Pendet Penyambutan", asal: "Bali, Indonesia", makna: "Ekspresi mata, detail tangan, dan bunga menghadirkan sambutan hangat. Gunakan versi pertunjukan penyambutan, bukan ritual.", busana: "Kain prada atau songket, anteng/penutup badan, sabuk prada, sanggul berhias bunga, serta bokor berisi bunga. Detail busana mengikuti versi sanggar Bali.", fotoBusana: busanaPendet, lagu: "Iringan Tari Pendet", catatanIringan: "Label usulan rekaman gamelan gong Bali, bukan lagu pop. Susunan tabuh dan versi rekaman dikonfirmasi sanggar.", sumber: "https://www.detik.com/edu/detikpedia/d-5491011/tari-pendet-ciri-khas-pembagian-tempat-tari-dan-susunan-pemusik", usulan: true },
  { wilayah: "Jawa Tengah", tarian: "Tari Gambyong Pangkur", asal: "Surakarta, Jawa Tengah", makna: "Gerak lembut, terukur, dan anggun memberi jeda artistik. Fokus pada keselarasan sikap tubuh, tangan, dan iringan.", busana: "Kemben, kain batik wiron, sampur, sanggul, dan rangkaian melati. Hijau dan kuning menjadi usulan warna; detail diselaraskan dengan sanggar.", fotoBusana: busanaGambyong, lagu: "Lestari", catatanIringan: "Usulan iringan gamelan Jawa dengan tembang Lestari untuk versi Gambyong Pangkur; struktur dan rekaman harus cocok dengan koreografi.", sumber: "https://javanologi.uns.ac.id/2022/11/01/gambyong/", usulan: true },
  { wilayah: "Jawa Barat", tarian: "Tari Jaipong Keser Bojong", asal: "Tanah Sunda, Jawa Barat", makna: "Gerak dinamis dan tabuhan kendang menutup perjalanan dengan semangat Sunda sebagai tuan rumah.", busana: "Kebaya/apok, sinjang batik, sampur, dan sanggul untuk perempuan. Bila ada peran laki-laki, busana pangsi dan iket disesuaikan koreografer; warna biru kehijauan dan merah sebagai usulan.", fotoBusana: busanaJaipong, lagu: "Manuk Dadali", catatanIringan: "Lagu Manuk Dadali sebagai iringan penampilan Jawa Barat; aransemen, tempo, dan versi rekaman diselaraskan dengan koreografi bersama sanggar.", sumber: "https://jptam.org/index.php/jptam/article/view/30704", usulan: true },
] as const;

export type ButirKonsepSanggar = {
  label: string;
  judul: string;
  isi: string;
};

/** Editorial sections discuss artistic collaboration only, never EO budgets or sponsorship. */
export const KONTEN_SANGGAR_TAHUN_BARU = {
  tentang: [
    { label: "Penampil", judul: `${TOTAL_PENARI_TAHUN_BARU} Penari dalam Satu Tim`, isi: `${KOMPOSISI_PENARI_TAHUN_BARU.lakiLaki} laki-laki dan ${KOMPOSISI_PENARI_TAHUN_BARU.perempuan} perempuan membawakan rangkaian karya; bukan kelompok penari baru untuk setiap tarian.` },
    { label: "Penampilan", judul: "Lima Warna Budaya", isi: "Papua, Sumatera Barat, Bali, Jawa Tengah, dan Jawa Barat hadir sebagai lima bagian tari yang saling terhubung." },
    { label: "Tujuan", judul: "Satu Perjalanan Nusantara", isi: "Merayakan keberagaman dan kebersamaan menjelang tahun baru, tanpa menghilangkan ciri khas setiap daerah." },
  ],
  nilai: [
    { label: "Panggung Karya", judul: "Ruang untuk Karya Sanggar", isi: "Setiap penampilan dirancang agar karakter, kemampuan, dan identitas seni sanggar tetap terlihat." },
    { label: "Lintas Budaya", judul: "Bertemu Talent Daerah Lain", isi: "Sanggar dapat berdiskusi dan membangun karya bersama penari, musisi, serta koreografer lintas tradisi." },
    { label: "Apresiasi", judul: "Identitas Tetap Dibawa", isi: "Nama sanggar, koreografer, dan talent dibicarakan sejak awal agar atribusi karya disepakati bersama." },
  ],
  peran: [
    { label: "Sanggar Tari", judul: "Penari & Koreografi", isi: "Menyiapkan tim 5 laki-laki dan 7 perempuan. Formasi tiap tarian mengikuti kebutuhan karya; tidak semua penari wajib tampil pada setiap bagian." },
    { label: "Talent Musik", judul: "Musik & Iringan", isi: "Mengembangkan iringan tradisional atau kolaborasi musik sesuai kebutuhan koreografi." },
    { label: "Koreografer", judul: "Penyatuan Gerak", isi: "Membantu transisi dan adegan kolaborasi tanpa mengubah pakem yang dijaga masing-masing sanggar." },
    { label: "Kreator Pendukung", judul: "Kostum, Rias & Properti", isi: "Menyiapkan detail visual yang mendukung penampilan dan tetap menghormati konteks budayanya." },
  ],
  persiapan: [
    { label: "Profil", judul: "Ceritakan Sanggar Anda", isi: "Nama sanggar, bidang seni, pengalaman, kontak penanggung jawab, dan gambaran talent yang terlibat." },
    { label: "Penampilan", judul: "Siapkan Lima Bagian Tari", isi: "Ajukan karya untuk lima daerah yang dipilih, durasi tiap bagian, dan pembagian peran dari tim 12 penari yang sama." },
    { label: "Referensi", judul: "Tunjukkan Karakter Karya", isi: "Foto atau video penampilan dapat membantu diskusi gerak, komposisi, dan kebutuhan panggung." },
    { label: "Artistik", judul: "Sampaikan Kebutuhan", isi: "Iringan, kostum, properti, pola lantai, serta hal teknis yang penting bagi keselamatan penari." },
  ],
  alur: [
    { label: "Perkenalan", judul: "Diskusi Awal", isi: "Saduli Ragap dan sanggar saling mengenal karya, pengalaman, serta harapan dari kolaborasi." },
    { label: "Kurasi Bersama", judul: "Pilih Bentuk Penampilan", isi: "Tarian, musik, durasi, dan bagian kolaborasi ditentukan melalui diskusi, bukan penugasan sepihak." },
    { label: "Proses Kreatif", judul: "Latihan & Penyatuan", isi: "Latih lima tarian, lalu satukan jalur masuk-keluar penari, pergantian kostum, dan perpindahan musik agar penampilan mengalir." },
    { label: "Penampilan", judul: "Tampil & Dokumentasi", isi: "Pelaksanaan, kredit, serta penggunaan dokumentasi mengikuti kesepakatan yang telah dibicarakan." },
  ],
  artistik: [
    { label: "Musik", judul: "Iringan yang Menghidupkan Gerak", isi: "Rekaman atau musisi langsung dipilih berdasarkan kebutuhan karya dan hasil diskusi dengan talent musik." },
    { label: "Visual", judul: "Kostum, Rias & Warna", isi: "Identitas visual setiap daerah dijaga, sementara benang merah panggung dapat hadir melalui detail kecil." },
    { label: "Properti", judul: "Fungsi Sebelum Dekorasi", isi: "Properti harus mendukung gerak dan aman digunakan; bentuk serta penggunaannya dikonfirmasi sanggar." },
  ],
  latihan: [
    { label: "Di Sanggar", judul: "Pendalaman Karya", isi: "Masing-masing sanggar memimpin latihan inti sesuai metode, pakem, dan kebutuhan para talentnya." },
    { label: "Bersama", judul: "Penyatuan Kolaborasi", isi: "Pertemuan difokuskan pada transisi, komposisi bersama, dan bagian yang memang melibatkan lintas sanggar." },
    { label: "Di Area Tampil", judul: "Gladi & Penyesuaian", isi: "Penyesuaian akhir dilakukan setelah talent mencoba pola lantai, musik, serta kondisi area penampilan." },
  ],
  kesepakatan: [
    { label: "Atribusi", judul: "Nama & Kredit", isi: "Penulisan nama sanggar, koreografer, pemusik, dan talent disepakati sebelum materi publikasi dibuat." },
    { label: "Rekaman", judul: "Persetujuan Dokumentasi", isi: "Pengambilan serta penggunaan foto dan video dibicarakan terbuka, terutama bila melibatkan talent anak." },
    { label: "Karya", judul: "Penghormatan pada Tradisi", isi: "Perubahan gerak, musik, kostum, atau properti tidak dilakukan tanpa persetujuan pemilik karya." },
    { label: "Komitmen", judul: "Jadwal yang Realistis", isi: "Jadwal diskusi dan latihan disusun dengan mempertimbangkan kesiapan talent serta kegiatan sanggar." },
  ],
  dokumentasi: [
    { label: "Kredit", judul: "Sanggar Tidak Hilang di Balik Panggung", isi: "Identitas dan peran kreator disiapkan sebagai bagian dari kebutuhan dokumentasi, sesuai kesepakatan." },
    { label: "Arsip", judul: "Catatan Proses Kreatif", isi: "Latihan dan penampilan dapat menjadi arsip bersama bila seluruh pihak menyetujui perekaman." },
    { label: "Karya Bersama", judul: "Bahan Evaluasi", isi: "Dokumentasi membantu sanggar menilai penampilan dan merumuskan kolaborasi berikutnya." },
  ],
  peserta: [
    { label: "Sanggar Seni", judul: "Tari, Musik & Tradisi", isi: "Sanggar dengan karya yang telah ada maupun gagasan baru dapat mengajukan bentuk kolaborasi." },
    { label: "Talent Individu", judul: "Penari, Pemusik & Koreografer", isi: "Talent dapat membuka diskusi mengenai kemampuan, referensi karya, dan peran yang ingin diambil." },
    { label: "Komunitas Kreatif", judul: "Kostum, Rias & Dokumentasi", isi: "Kreator pendukung dapat menawarkan gagasan visual atau dokumentasi yang relevan dengan konsep." },
  ],
} as const satisfies Record<string, readonly ButirKonsepSanggar[]>;

export type JenisSlideTahunBaru =
  | "sampul"
  | "tentang"
  | "nilai"
  | "konsep"
  | "tari-papua"
  | "tari-sumatera-barat"
  | "tari-bali"
  | "tari-jawa-tengah"
  | "tari-jawa-barat"
  | "peran"
  | "persiapan"
  | "alur"
  | "artistik"
  | "latihan"
  | "kesepakatan"
  | "dokumentasi"
  | "paket"
  | "gabung"
  | "penutup";

export type MetaSlideTahunBaru = {
  id: JenisSlideTahunBaru;
  judul: string;
};

/** Authoritative slide manifest: the program card count derives from this array. */
export const SLIDE_TAHUN_BARU: readonly MetaSlideTahunBaru[] = [
  { id: "sampul", judul: "Sampul — Gema Budaya Nusantara 2027" },
  { id: "tentang", judul: "Tentang Konsep untuk Talent & Sanggar" },
  { id: "nilai", judul: "Nilai Kolaborasi untuk Sanggar" },
  { id: "konsep", judul: "Konsep Panggung: Peuting Budaya Nusantara" },
  { id: "tari-papua", judul: "Tari Sajojo · Papua" },
  { id: "tari-sumatera-barat", judul: "Tari Piring · Sumatera Barat" },
  { id: "tari-bali", judul: "Tari Pendet · Bali" },
  { id: "tari-jawa-tengah", judul: "Tari Gambyong · Jawa Tengah" },
  { id: "tari-jawa-barat", judul: "Tari Jaipong · Jawa Barat" },
  { id: "peran", judul: "Peran Talent, Sanggar & Kreator" },
  { id: "persiapan", judul: "Yang Perlu Disiapkan Sanggar" },
  { id: "alur", judul: "Alur Diskusi & Kolaborasi" },
  { id: "artistik", judul: "Arah Musik, Kostum & Properti" },
  { id: "latihan", judul: "Latihan & Penyatuan Penampilan" },
  { id: "kesepakatan", judul: "Kesepakatan Kreatif Bersama" },
  { id: "dokumentasi", judul: "Dokumentasi & Kredit Sanggar" },
  { id: "paket", judul: "Paket Pertunjukan Rp7.500.000" },
  { id: "gabung", judul: "Siapa yang Bisa Berkolaborasi" },
  { id: "penutup", judul: "Ajakan Diskusi Kolaborasi Sanggar" },
] as const;

export function proposalTahunBaruWaUrl(catatan?: string): string {
  const baris = [
    "Halo tim Saduli Ragap, saya mewakili talent/sanggar dan tertarik membahas *Konsep Kolaborasi Gema Budaya Nusantara — Tahun Baru 2027*.",
    catatan?.trim() ? `Nama talent/sanggar dan usulan penampilan: ${catatan.trim()}` : "Mohon jadwal diskusi konsep dan kebutuhan penampilan sanggar.",
  ];
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(baris.join("\n"))}`;
}

/** Harga paket pertunjukan dalam rupiah. */
export const HARGA_PAKET_TAHUN_BARU = 7_500_000;

export const ISI_PAKET_TAHUN_BARU: readonly ButirKonsepSanggar[] = [
  { label: "Penari", judul: "12 Penari Profesional", isi: "7 penari perempuan dan 5 penari laki-laki dalam satu tim." },
  { label: "Kostum", judul: "Kostum Pertunjukan Lengkap", isi: "Busana panggung untuk setiap tarian." },
  { label: "Konsep", judul: "Konsep Pertunjukan", isi: "Dirancang khusus untuk acara Anda." },
  { label: "Gladi", judul: "Gladi Resik", isi: "Latihan di lokasi sebelum hari pertunjukan." },
  { label: "Bendera", judul: "Penari Bendera", isi: "Pembuka atau penutup yang meriah." },
  { label: "Kru", judul: "Kru Pendukung", isi: "Mendampingi tim selama acara berlangsung." },
  { label: "Publikasi", judul: "Publikasi di Media Nempo", isi: "Instagram, TikTok, dan website @nempo.id." },
];
