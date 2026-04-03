import { useState, ReactNode } from "react";
// @ts-ignore
import html2pdf from 'html2pdf.js';
import { 
  Wind, 
  Activity, 
  ShieldCheck, 
  AlertCircle, 
  ChevronRight, 
  BookOpen,
  Info,
  HeartPulse,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  RefreshCcw,
  Microscope,
  Stethoscope,
  Leaf,
  Printer,
  ClipboardCheck,
  Users,
  Search,
  FileText,
  Presentation,
  CheckSquare
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Utility for tailwind classes */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Types ---
interface Organ {
  name: string;
  latinName?: string;
  description: string;
  detailedFunction: string[];
  icon: ReactNode;
  image: string;
}

interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

// --- Data ---
const LEARNING_OBJECTIVES = [
  "Menganalisis struktur dan fungsi organ pernapasan manusia secara mendalam.",
  "Menjelaskan mekanisme pertukaran gas (O2 dan CO2) di alveolus melalui proses difusi.",
  "Membedakan mekanisme pernapasan dada dan pernapasan perut serta otot yang terlibat.",
  "Menganalisis faktor-faktor yang mempengaruhi frekuensi pernapasan seseorang.",
  "Mengidentifikasi berbagai gangguan pada sistem pernapasan dan cara pencegahannya.",
  "Merumuskan tindakan nyata untuk menjaga kesehatan organ pernapasan dalam kehidupan sehari-hari."
];

const ORGANS: Organ[] = [
  {
    name: "Hidung",
    latinName: "Nasus",
    description: "Gerbang utama sistem pernapasan yang dilengkapi dengan berbagai mekanisme perlindungan.",
    detailedFunction: [
      "Penyaringan: Rambut hidung (vibrissae) menyaring debu dan kotoran besar.",
      "Penyesuaian Suhu: Pembuluh darah kapiler di selaput lendir menghangatkan udara agar sesuai dengan suhu tubuh.",
      "Pelembapan: Selaput lendir menghasilkan mukus untuk melembapkan udara kering agar tidak merusak jaringan paru-paru.",
      "Indra Penciuman: Saraf olfaktori mendeteksi aroma di udara sebagai bentuk proteksi terhadap gas berbahaya."
    ],
    icon: <Wind className="w-6 h-6 text-blue-500" />,
    image: "https://picsum.photos/seed/nose-anatomy/800/600"
  },
  {
    name: "Faring & Laring",
    latinName: "Pharynx & Larynx",
    description: "Persimpangan antara jalur pernapasan dan pencernaan, serta pusat suara.",
    detailedFunction: [
      "Faring: Saluran udara dan makanan yang terletak di belakang rongga hidung dan mulut.",
      "Epiglotis: Katup tulang rawan yang menutup jalur napas saat menelan agar makanan tidak masuk ke paru-paru.",
      "Laring: Terdiri dari kepingan tulang rawan yang membentuk jakun pada laki-laki.",
      "Pita Suara: Lipatan jaringan yang bergetar saat udara lewat untuk menghasilkan bunyi/suara."
    ],
    icon: <Activity className="w-6 h-6 text-purple-500" />,
    image: "https://picsum.photos/seed/throat-anatomy/800/600"
  },
  {
    name: "Trakea",
    latinName: "Trachea",
    description: "Tabung kaku sepanjang 10-12 cm yang tersusun dari cincin tulang rawan berbentuk C.",
    detailedFunction: [
      "Struktur C-Ring: Menjaga agar saluran napas tetap terbuka dan tidak kempis saat tekanan udara berubah.",
      "Lapisan Silia: Rambut halus yang terus bergerak menyapu lendir dan kotoran keluar dari paru-paru (eskalator mukosiliar).",
      "Refleks Batuk: Membantu mengeluarkan benda asing yang masuk ke saluran napas secara paksa."
    ],
    icon: <Wind className="w-6 h-6 text-cyan-500" />,
    image: "https://picsum.photos/seed/trachea-detail/800/600"
  },
  {
    name: "Bronkus & Bronkiolus",
    latinName: "Bronchi & Bronchioles",
    description: "Sistem percabangan yang mendistribusikan udara ke seluruh bagian paru-paru secara merata.",
    detailedFunction: [
      "Bronkus Utama: Percabangan trakea menuju paru-paru kanan (lebih pendek dan lebar) dan kiri.",
      "Bronkiolus: Cabang yang lebih kecil (diameter < 1mm) dan tidak memiliki tulang rawan.",
      "Otot Polos: Mengatur diameter saluran udara untuk mengontrol volume udara yang masuk."
    ],
    icon: <Wind className="w-6 h-6 text-indigo-500" />,
    image: "https://picsum.photos/seed/bronchus-detail/800/600"
  },
  {
    name: "Alveolus",
    latinName: "Alveoli",
    description: "Unit fungsional terkecil paru-paru tempat pertukaran gas yang sangat vital (difusi).",
    detailedFunction: [
      "Difusi Gas: Oksigen masuk ke pembuluh kapiler, Karbon Dioksida keluar dari darah menuju alveolus.",
      "Luas Permukaan: Sekitar 300-500 juta alveolus menciptakan area seluas lapangan tenis untuk pertukaran gas.",
      "Surfaktan: Cairan yang mencegah alveolus kempis saat kita mengembuskan napas."
    ],
    icon: <Activity className="w-6 h-6 text-red-500" />,
    image: "https://picsum.photos/seed/alveoli-micro/800/600"
  },
  {
    name: "Paru-Paru & Diafragma",
    latinName: "Pulmo & Diaphragm",
    description: "Mesin utama pernapasan yang bekerja secara ritmis di dalam rongga dada.",
    detailedFunction: [
      "Pleura: Selaput ganda pembungkus paru-paru yang berisi cairan pelumas untuk mencegah gesekan.",
      "Diafragma: Otot utama pernapasan yang memisahkan rongga dada dan rongga perut.",
      "Mekanisme Tekanan: Pergerakan diafragma mengubah volume rongga dada, menciptakan tekanan negatif untuk menarik udara."
    ],
    icon: <HeartPulse className="w-6 h-6 text-pink-500" />,
    image: "https://picsum.photos/seed/lungs-diaphragm/800/600"
  }
];

const BREATHING_FACTORS = [
  { factor: "Umur", detail: "Bayi bernapas lebih cepat (30-60x/menit) dibanding orang dewasa (12-20x/menit) karena kebutuhan metabolisme yang tinggi." },
  { factor: "Jenis Kelamin", detail: "Laki-laki cenderung memiliki kapasitas paru-paru lebih besar, namun frekuensi napas perempuan seringkali sedikit lebih tinggi." },
  { factor: "Aktivitas Tubuh", detail: "Olahraga meningkatkan kebutuhan oksigen, sehingga otak memerintahkan paru-paru bernapas lebih cepat dan dalam." },
  { factor: "Posisi Tubuh", detail: "Berdiri membutuhkan lebih banyak energi untuk menjaga keseimbangan dibanding berbaring, sehingga frekuensi napas meningkat." },
  { factor: "Suhu Tubuh", detail: "Saat demam, metabolisme meningkat, sehingga frekuensi pernapasan juga ikut naik untuk membuang panas dan CO2." }
];

const LUNG_VOLUMES = [
  { name: "Volume Tidal", value: "± 500 mL", desc: "Volume udara yang masuk atau keluar saat pernapasan normal." },
  { name: "Volume Cadangan Inspirasi", value: "± 1500 mL", desc: "Udara ekstra yang masih bisa dihirup setelah inspirasi normal." },
  { name: "Volume Cadangan Ekspirasi", value: "± 1500 mL", desc: "Udara ekstra yang masih bisa diembuskan setelah ekspirasi normal." },
  { name: "Volume Sisa (Residu)", value: "± 1000 mL", desc: "Udara yang selalu tersisa di paru-paru agar alveolus tidak kempis." },
  { name: "Kapasitas Vital", value: "± 3500 mL", desc: "Jumlah maksimal udara yang bisa dikeluarkan setelah inspirasi maksimal." }
];

const DISEASES = [
  { 
    name: "Influenza (Flu)", 
    desc: "Infeksi virus akut pada saluran napas. Gejalanya meliputi demam, batuk, dan nyeri otot.",
    prevention: "Vaksinasi, menjaga jarak, dan mencuci tangan."
  },
  { 
    name: "Asma", 
    desc: "Penyempitan saluran napas akibat peradangan kronis yang dipicu oleh alergen (debu, bulu hewan, udara dingin).",
    prevention: "Menghindari pemicu alergi dan menggunakan inhaler jika diperlukan."
  },
  { 
    name: "Tuberkulosis (TBC)", 
    desc: "Penyakit menular akibat bakteri Mycobacterium tuberculosis yang membentuk bintil-bintil pada dinding alveolus.",
    prevention: "Imunisasi BCG dan menjaga ventilasi udara rumah tetap baik."
  },
  { 
    name: "Pneumonia", 
    desc: "Radang paru-paru di mana alveolus terisi cairan atau nanah, mengganggu pertukaran gas.",
    prevention: "Vaksinasi pneumonia dan menjaga kebersihan diri."
  },
  { 
    name: "Emfisema", 
    desc: "Kerusakan permanen pada dinding alveolus yang membuatnya kehilangan elastisitas, sering akibat merokok.",
    prevention: "Sangat penting untuk tidak merokok."
  }
];

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: "Apa nama latin dari batang tenggorokan?",
    options: ["Pharynx", "Larynx", "Trachea", "Bronchus"],
    correct: 2,
    explanation: "Trachea adalah nama latin dari batang tenggorokan yang tersusun dari cincin tulang rawan."
  },
  {
    question: "Proses pertukaran gas di alveolus terjadi secara...",
    options: ["Osmosis", "Difusi", "Filtrasi", "Konveksi"],
    correct: 1,
    explanation: "Difusi adalah perpindahan gas dari konsentrasi tinggi ke rendah melalui dinding tipis alveolus."
  },
  {
    question: "Saat kita menghirup napas (inspirasi), posisi diafragma adalah...",
    options: ["Melengkung ke atas", "Mendatar (berkontraksi)", "Tetap", "Mengecil"],
    correct: 1,
    explanation: "Saat inspirasi, diafragma berkontraksi dan mendatar untuk memperbesar rongga dada."
  },
  {
    question: "Volume udara yang selalu tersisa di paru-paru disebut...",
    options: ["Volume Tidal", "Volume Residu", "Kapasitas Vital", "Volume Cadangan"],
    correct: 1,
    explanation: "Volume Residu (± 1000 mL) adalah udara yang tetap ada di paru-paru agar tidak kempis total."
  }
];

// --- Components ---

const SectionHeader = ({ title, subtitle, icon, dark = false }: { title: string; subtitle?: string; icon: ReactNode; dark?: boolean }) => (
  <div className="mb-12 text-left">
    <div className="flex items-center gap-4 mb-3">
      <div className={cn("p-3 rounded-2xl", dark ? "bg-white/10 text-white" : "bg-blue-50 text-blue-600")}>
        {icon}
      </div>
      <h2 className={cn("text-3xl md:text-4xl font-bold tracking-tight", dark ? "text-white" : "text-slate-800")}>{title}</h2>
    </div>
    {subtitle && <p className={cn("text-lg", dark ? "text-slate-400" : "text-slate-500")}>{subtitle}</p>}
  </div>
);

const RPPView = () => (
  <div className="bg-white p-12 text-slate-900 font-serif max-w-4xl mx-auto border shadow-sm print:shadow-none print:border-none print:p-0">
    <div className="text-center border-b-4 border-double border-black pb-6 mb-8">
      <h1 className="text-2xl font-bold uppercase">RENCANA PELAKSANAAN PEMBELAJARAN (RPP)</h1>
      <h2 className="text-xl font-bold">KURIKULUM MERDEKA</h2>
    </div>

    <section className="mb-8">
      <h3 className="font-bold underline mb-2">I. IDENTITAS MODUL</h3>
      <table className="w-full text-sm">
        <tbody>
          <tr><td className="w-40 py-1">Penyusun</td><td>: jhery.fajri@gmail.com</td></tr>
          <tr><td className="py-1">Instansi</td><td>: SD Negeri Digital Indonesia</td></tr>
          <tr><td className="py-1">Tahun Penyusunan</td><td>: 2026</td></tr>
          <tr><td className="py-1">Jenjang Sekolah</td><td>: SD</td></tr>
          <tr><td className="py-1">Mata Pelajaran</td><td>: IPAS</td></tr>
          <tr><td className="py-1">Fase / Kelas</td><td>: C / V (Lima)</td></tr>
          <tr><td className="py-1">Bab / Tema</td><td>: Bagaimana Bernapas Membantuku Melakukan Aktivitas?</td></tr>
          <tr><td className="py-1">Materi Pokok</td><td>: Sistem Pernapasan Manusia</td></tr>
          <tr><td className="py-1">Alokasi Waktu</td><td>: 2 x 35 Menit (1 Pertemuan)</td></tr>
        </tbody>
      </table>
    </section>

    <section className="mb-8">
      <h3 className="font-bold underline mb-2">II. KOMPETENSI AWAL</h3>
      <ul className="list-disc ml-6 text-sm">
        <li>Peserta didik sudah mengenal organ tubuh secara umum.</li>
        <li>Peserta didik mengetahui bahwa manusia bernapas untuk hidup.</li>
      </ul>
    </section>

    <section className="mb-8">
      <h3 className="font-bold underline mb-2">III. PROFIL PELAJAR PANCASILA</h3>
      <p className="text-sm">Mandiri, Bernalar Kritis, Bergotong Royong.</p>
    </section>

    <section className="mb-8">
      <h3 className="font-bold underline mb-2">IV. TUJUAN PEMBELAJARAN</h3>
      <ul className="list-disc ml-6 text-sm">
        {LEARNING_OBJECTIVES.slice(0, 3).map((obj, i) => <li key={i}>{obj}</li>)}
      </ul>
    </section>

    <section className="mb-8">
      <h3 className="font-bold underline mb-2">V. MODEL PEMBELAJARAN</h3>
      <p className="text-sm font-bold">Problem Based Learning (PBL)</p>
    </section>

    <section className="mb-8">
      <h3 className="font-bold underline mb-2">VI. LANGKAH-LANGKAH PEMBELAJARAN</h3>
      <div className="space-y-4 text-sm">
        <div>
          <p className="font-bold">A. Kegiatan Pendahuluan (10 Menit)</p>
          <ul className="list-decimal ml-6">
            <li>Guru membuka pelajaran dengan salam dan doa.</li>
            <li>Apersepsi: Guru mengajak siswa berlari di tempat selama 30 detik dan menanyakan apa yang dirasakan pada napas mereka.</li>
            <li>Menyampaikan tujuan pembelajaran.</li>
          </ul>
        </div>
        <div>
          <p className="font-bold">B. Kegiatan Inti (50 Menit) - Sintaks PBL</p>
          <ul className="list-decimal ml-6 space-y-2">
            <li><strong>Orientasi Masalah:</strong> Menampilkan kasus polusi udara (asap pabrik) yang menyebabkan gangguan napas.</li>
            <li><strong>Organisasi Belajar:</strong> Membagi siswa ke dalam kelompok heterogen.</li>
            <li><strong>Penyelidikan:</strong> Siswa melakukan praktikum menghitung frekuensi napas dalam berbagai kondisi (diam vs lari).</li>
            <li><strong>Pengembangan Hasil:</strong> Kelompok mendiskusikan hasil praktikum dan mengaitkannya dengan materi organ.</li>
            <li><strong>Evaluasi:</strong> Presentasi kelompok dan penguatan materi oleh guru.</li>
          </ul>
        </div>
        <div>
          <p className="font-bold">C. Kegiatan Penutup (10 Menit)</p>
          <ul className="list-decimal ml-6">
            <li>Siswa melakukan refleksi pembelajaran.</li>
            <li>Guru memberikan evaluasi mandiri (tes pilihan ganda).</li>
            <li>Doa dan salam penutup.</li>
          </ul>
        </div>
      </div>
    </section>

    <section className="mb-8">
      <h3 className="font-bold underline mb-2">VII. ASESMEN</h3>
      <p className="text-sm">Asesmen Formatif (LKPD) dan Asesmen Sumatif (Pilihan Ganda).</p>
    </section>

    <div className="mt-20 flex justify-between text-sm">
      <div className="text-center">
        <p>Mengetahui,</p>
        <p className="mb-16">Kepala Sekolah</p>
        <p className="font-bold underline">.........................................</p>
        <p>NIP. .................................</p>
      </div>
      <div className="text-center">
        <p>Jakarta, 01 April 2026</p>
        <p className="mb-16">Guru Kelas</p>
        <p className="font-bold underline">jhery.fajri@gmail.com</p>
        <p>NIP. .................................</p>
      </div>
    </div>
  </div>
);

const WordFriendlyView = () => {
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const handleSavePdf = () => {
    const element = document.getElementById('word-export-content');
    if (!element) return;

    setIsGeneratingPdf(true);
    
    const opt = {
      margin:       [10, 10, 10, 10] as [number, number, number, number],
      filename:     'RPP_KBC.pdf',
      image:        { type: 'jpeg' as const, quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'mm' as const, format: 'a4' as const, orientation: 'portrait' as const }
    };

    html2pdf().set(opt).from(element).save().then(() => {
      setIsGeneratingPdf(false);
    }).catch((err: any) => {
      console.error("PDF Error:", err);
      alert("Gagal membuat PDF. Silakan gunakan tombol Cetak sebagai alternatif.");
      setIsGeneratingPdf(false);
    });
  };

  return (
    <div className="relative">
      <div className="sticky top-4 right-4 flex justify-end gap-2 mb-4 print:hidden">
        <button 
          onClick={handleSavePdf}
          disabled={isGeneratingPdf}
          className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50"
        >
          {isGeneratingPdf ? (
            <RefreshCcw className="w-4 h-4 animate-spin" />
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
          )}
          {isGeneratingPdf ? 'Generating...' : 'Save PDF'}
        </button>
        <button 
          onClick={() => window.print()}
          className="bg-slate-600 hover:bg-slate-700 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 transition-all active:scale-95"
        >
          <Printer className="w-4 h-4" />
          Cetak
        </button>
      </div>
      
      <div id="word-export-content" className="bg-white p-8 md:p-16 text-slate-900 font-serif max-w-4xl mx-auto border shadow-sm print:shadow-none print:border-none print:p-0">
        {/* --- LAMPIRAN 1: BAHAN AJAR --- */}
        <div className="mb-20">
          <div className="text-center border-b-4 border-double border-black pb-6 mb-10">
            <h1 className="text-3xl font-bold uppercase mb-1">Lampiran 1</h1>
            <h2 className="text-2xl font-bold uppercase">BAHAN AJAR</h2>
          </div>

          <section className="mb-8">
            <h3 className="font-bold mb-2">a. Pengertian</h3>
            <ul className="list-disc ml-6 space-y-1">
              <li><strong>Pernapasan</strong> adalah proses pengambilan oksigen (O2) dari udara dan pengeluaran karbon dioksida (CO2) serta uap air (H2O) dari dalam tubuh.</li>
              <li>Oksigen digunakan oleh sel-sel tubuh untuk melakukan pembakaran (oksidasi biologi) guna menghasilkan energi.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h3 className="font-bold mb-2">b. Organ Pernapasan dan Fungsinya</h3>
            <ol className="list-decimal ml-6 space-y-4">
              <li><strong>Hidung (Nasus):</strong>
                <ul className="list-disc ml-6">
                  <li>Penyaringan udara oleh rambut hidung.</li>
                  <li>Penyesuaian suhu oleh pembuluh kapiler.</li>
                  <li>Pelembapan udara oleh selaput lendir.</li>
                </ul>
              </li>
              <li><strong>Tenggorokan (Trakea):</strong>
                <ul className="list-disc ml-6">
                  <li>Saluran udara yang kaku (cincin tulang rawan).</li>
                  <li>Memiliki silia untuk menyapu kotoran keluar.</li>
                </ul>
              </li>
              <li><strong>Paru-Paru (Pulmo):</strong>
                <ul className="list-disc ml-6">
                  <li>Terdiri dari bronkus, bronkiolus, dan alveolus.</li>
                  <li><strong>Alveolus:</strong> Tempat pertukaran gas O2 dan CO2 secara difusi.</li>
                </ul>
              </li>
            </ol>
          </section>

          <section className="mb-8">
            <h3 className="font-bold mb-2">c. Mekanisme Pernapasan</h3>
            <ol className="list-decimal ml-6 space-y-2">
              <li><strong>Pernapasan Dada:</strong> Melibatkan otot antartulang rusuk.</li>
              <li><strong>Pernapasan Perut:</strong> Melibatkan otot diafragma.</li>
            </ol>
          </section>

          <section className="mb-8">
            <h3 className="font-bold mb-2">d. Hubungan dengan Kesehatan</h3>
            <ul className="list-disc ml-6 space-y-1">
              <li>Olahraga teratur meningkatkan kapasitas vital paru-paru.</li>
              <li>Lingkungan bersih mendukung pasokan oksigen yang berkualitas.</li>
              <li>Kebiasaan merokok merusak dinding alveolus (Emfisema).</li>
            </ul>
          </section>

          <section className="mb-8">
            <h3 className="font-bold mb-2">e. Dampak Perubahan Lingkungan</h3>
            <ul className="list-disc ml-6 space-y-1">
              <li><strong>Pencemaran Udara:</strong> Asap kendaraan dan pabrik mengandung CO yang mengikat hemoglobin lebih kuat dari O2.</li>
              <li><strong>Kebakaran Hutan:</strong> Partikel debu halus (ISPA) mengganggu saluran pernapasan.</li>
              <li><strong>Perubahan Iklim:</strong> Peningkatan suhu global memicu alergi dan penyebaran virus pernapasan.</li>
            </ul>
          </section>
        </div>

        <div style={{ pageBreakAfter: 'always' }} />

        {/* --- LAMPIRAN 2: MEDIA PEMBELAJARAN --- */}
        <div className="mb-20">
          <div className="text-center border-b-4 border-double border-black pb-6 mb-10">
            <h1 className="text-3xl font-bold uppercase mb-1">Lampiran 2</h1>
            <h2 className="text-2xl font-bold uppercase">MEDIA PEMBELAJARAN</h2>
            <p className="italic">Presentasi Visual</p>
          </div>

          <div className="space-y-10">
            <div className="border-2 border-black p-6 rounded-lg bg-blue-50">
              <h3 className="text-xl font-bold text-center mb-4">Slide 1: Sistem Pernapasan</h3>
              <div className="flex justify-center mb-4">
                <div className="w-48 h-48 bg-white border-2 border-blue-200 rounded-full flex items-center justify-center text-blue-600 font-bold">
                  GAMBAR PARU-PARU
                </div>
              </div>
              <p className="text-center font-bold">"Bernapas adalah Rahasia Energi Tubuhmu!"</p>
            </div>

            <div className="border-2 border-black p-6 rounded-lg bg-indigo-50">
              <h3 className="text-xl font-bold text-center mb-4">Slide 2: Jalur Udara</h3>
              <div className="flex justify-center gap-4 items-center font-bold text-xs">
                <div className="p-2 border border-black bg-white">HIDUNG</div>
                <span>→</span>
                <div className="p-2 border border-black bg-white">TRAKEA</div>
                <span>→</span>
                <div className="p-2 border border-black bg-white">BRONKUS</div>
                <span>→</span>
                <div className="p-2 border border-black bg-white">ALVEOLUS</div>
              </div>
            </div>

            <div className="border-2 border-black p-6 rounded-lg bg-green-50">
              <h3 className="text-xl font-bold text-center mb-4">Slide 3: Alveolus</h3>
              <p className="text-sm italic mb-4 text-center">"Tempat Oksigen Masuk, Karbon Dioksida Keluar"</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white border border-green-200 rounded text-center">
                  <p className="font-bold text-blue-600">O2 (Oksigen)</p>
                  <p className="text-[10px]">Dibutuhkan Sel</p>
                </div>
                <div className="p-4 bg-white border border-red-200 rounded text-center">
                  <p className="font-bold text-red-600">CO2 (Karbon Dioksida)</p>
                  <p className="text-[10px]">Dibuang Tubuh</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ pageBreakAfter: 'always' }} />

        {/* --- LAMPIRAN 3: ASESMEN AWAL --- */}
        <div className="mb-20">
          <div className="text-center border-b-4 border-double border-black pb-6 mb-10">
            <h1 className="text-3xl font-bold uppercase mb-1">Lampiran 3</h1>
            <h2 className="text-2xl font-bold uppercase">ASESMEN AWAL PEMBELAJARAN</h2>
          </div>

          <section className="mb-8">
            <ul className="list-disc ml-6 space-y-2 text-sm">
              <li><strong>Metode:</strong> Pertanyaan lisan singkat di awal pembelajaran.</li>
              <li><strong>Tujuan:</strong> Untuk mengetahui pengetahuan awal murid dan mengidentifikasi miskonsepsi.</li>
              <li><strong>Instrumen pertanyaan lisan:</strong>
                <ol className="list-decimal ml-6 mt-2 space-y-1">
                  <li>Apa yang kalian rasakan saat menahan napas selama 10 detik?</li>
                  <li>Sebutkan organ pernapasan yang kalian ketahui!</li>
                  <li>Mengapa kita harus bernapas melalui hidung, bukan mulut?</li>
                  <li>Menurut kalian, apa yang terjadi jika paru-paru kita kemasukan air?</li>
                </ol>
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h3 className="font-bold mb-4 underline">Rubrik Observasi Awal:</h3>
            <table className="w-full border-collapse border-2 border-black text-xs">
              <thead>
                <tr className="bg-slate-100">
                  <th className="border-2 border-black p-2">Aspek</th>
                  <th className="border-2 border-black p-2">Skor 3</th>
                  <th className="border-2 border-black p-2">Skor 2</th>
                  <th className="border-2 border-black p-2">Skor 1</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border-2 border-black p-2 font-bold">Partisipasi</td>
                  <td className="border-2 border-black p-2">Aktif menjawab dan bertanya</td>
                  <td className="border-2 border-black p-2">Menjawab jika ditunjuk</td>
                  <td className="border-2 border-black p-2">Pasif, tidak menjawab</td>
                </tr>
                <tr>
                  <td className="border-2 border-black p-2 font-bold">Pengetahuan Awal</td>
                  <td className="border-2 border-black p-2">Menyebutkan lebih dari 2 organ dengan benar</td>
                  <td className="border-2 border-black p-2">Menyebutkan 1-2 organ</td>
                  <td className="border-2 border-black p-2">Tidak menyebutkan contoh</td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>

        <div style={{ pageBreakAfter: 'always' }} />

        {/* --- LAMPIRAN 4: LKPD (PROYEK) --- */}
        <div className="mb-20">
          <div className="text-center border-b-4 border-double border-black pb-6 mb-10">
            <h1 className="text-3xl font-bold uppercase mb-1">Lampiran 4</h1>
            <h2 className="text-2xl font-bold uppercase">LEMBAR KERJA PESERTA DIDIK (LKPD)</h2>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6 text-xs border border-black p-4">
            <div>Nama Kelompok: ...........................</div>
            <div>Anggota: ...........................................................</div>
          </div>

          <section className="mb-8">
            <h3 className="text-xl font-bold text-center mb-4">Ayo Buat Model Paru-Paru Sederhana!</h3>
            <p className="text-sm mb-4"><strong>Tujuan:</strong> Membuat model paru-paru sederhana untuk memahami mekanisme inspirasi dan ekspirasi (pernapasan perut).</p>
            
            <div className="grid grid-cols-2 gap-4 text-xs mb-6">
              <div className="border border-black p-3">
                <p className="font-bold underline mb-2">Alat dan Bahan:</p>
                <ul className="list-disc ml-4">
                  <li>Botol plastik bekas (1.5L)</li>
                  <li>3 buah balon</li>
                  <li>Sedotan plastik (Y-shape)</li>
                  <li>Gunting / Cutter</li>
                  <li>Isolasi / Lakban</li>
                  <li>Plastisin</li>
                </ul>
              </div>
              <div className="border border-black p-3">
                <p className="font-bold underline mb-2">Analogi Model:</p>
                <ul className="list-disc ml-4">
                  <li>Botol = Rongga Dada</li>
                  <li>Sedotan = Tenggorokan</li>
                  <li>Balon Dalam = Paru-Paru</li>
                  <li>Balon Bawah = Diafragma</li>
                </ul>
              </div>
            </div>

            <p className="font-bold text-sm mb-2 underline">Petunjuk Kerja:</p>
            <ol className="list-decimal ml-6 text-sm space-y-2">
              <li>Potong bagian bawah botol plastik secara mendatar.</li>
              <li>Siapkan sedotan berbentuk Y, pasang balon pada kedua ujung cabang Y, ikat dengan karet/isolasi.</li>
              <li>Masukkan sedotan ke dalam botol melalui mulut botol.</li>
              <li>Tutup mulut botol dengan plastisin hingga kedap udara (sedotan di tengah).</li>
              <li>Potong bagian leher balon ketiga, lalu regangkan dan tutup bagian bawah botol yang terbuka. Ikat dengan lakban.</li>
              <li>Tarik balon bagian bawah ke arah bawah dan amati apa yang terjadi pada balon di dalam botol.</li>
              <li>Lepaskan tarikan balon bawah dan amati perubahannya.</li>
              <li>Diskusikan hasil pengamatan dengan kelompok.</li>
              <li>Presentasikan hasil karya dan penjelasan mekanismenya.</li>
            </ol>
          </section>

          <section className="mb-8">
            <h3 className="font-bold mb-4 underline">Rubrik Penilaian LKPD (Proyek):</h3>
            <table className="w-full border-collapse border-2 border-black text-[10px]">
              <thead>
                <tr className="bg-slate-100">
                  <th className="border-2 border-black p-2">Kriteria</th>
                  <th className="border-2 border-black p-2">Skor 4 (Sangat Baik)</th>
                  <th className="border-2 border-black p-2">Skor 3 (Baik)</th>
                  <th className="border-2 border-black p-2">Skor 2 (Cukup)</th>
                  <th className="border-2 border-black p-2">Skor 1 (Kurang)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border-2 border-black p-2 font-bold">Ketepatan Model</td>
                  <td className="border-2 border-black p-2">Model berfungsi sempurna dan kedap udara</td>
                  <td className="border-2 border-black p-2">Model berfungsi namun sedikit bocor</td>
                  <td className="border-2 border-black p-2">Model kurang berfungsi (balon tidak kembang)</td>
                  <td className="border-2 border-black p-2">Model tidak jadi / salah konsep</td>
                </tr>
                <tr>
                  <td className="border-2 border-black p-2 font-bold">Keterangan Mekanisme</td>
                  <td className="border-2 border-black p-2">Mampu menjelaskan analogi organ dengan tepat</td>
                  <td className="border-2 border-black p-2">Menjelaskan analogi dengan 1-2 kesalahan</td>
                  <td className="border-2 border-black p-2">Hanya menyebutkan nama organ</td>
                  <td className="border-2 border-black p-2">Tidak mampu menjelaskan</td>
                </tr>
                <tr>
                  <td className="border-2 border-black p-2 font-bold">Kreativitas & Kerjasama</td>
                  <td className="border-2 border-black p-2">Sangat rapi dan semua anggota aktif</td>
                  <td className="border-2 border-black p-2">Rapi dan sebagian besar aktif</td>
                  <td className="border-2 border-black p-2">Cukup rapi, partisipasi kurang merata</td>
                  <td className="border-2 border-black p-2">Tidak rapi, hanya 1-2 orang bekerja</td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>

        <div style={{ pageBreakAfter: 'always' }} />

        {/* --- LAMPIRAN 5: ASESMEN FORMATIF --- */}
        <div className="mb-20">
          <div className="text-center border-b-4 border-double border-black pb-6 mb-10">
            <h1 className="text-3xl font-bold uppercase mb-1">Lampiran 5</h1>
            <h2 className="text-2xl font-bold uppercase">ASESMEN FORMATIF</h2>
          </div>

          <section className="mb-8">
            <ul className="list-disc ml-6 space-y-2 text-sm">
              <li><strong>Bentuk Soal:</strong> Game Interaktif "Petualangan Oksigen"</li>
              <li><strong>Link Soal:</strong> <span className="text-blue-600 underline">https://wordwall.net/resource/pernapasan-manusia-fase-c</span></li>
              <li><strong>Tujuan:</strong> Mengukur pemahaman individu terhadap urutan organ dan mekanisme pernapasan secara menyenangkan.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h3 className="font-bold mb-4 underline">Tampilan Games:</h3>
            <div className="border-2 border-dashed border-slate-400 p-10 rounded-xl text-center bg-slate-50">
              <div className="mb-4 font-bold text-lg">GAME: SUSUN ORGAN PERNAPASAN</div>
              <div className="flex justify-center gap-2 mb-6">
                <div className="w-12 h-12 bg-white border border-black flex items-center justify-center">?</div>
                <div className="w-12 h-12 bg-white border border-black flex items-center justify-center">?</div>
                <div className="w-12 h-12 bg-white border border-black flex items-center justify-center">?</div>
                <div className="w-12 h-12 bg-white border border-black flex items-center justify-center">?</div>
              </div>
              <p className="text-xs italic">"Seret nama organ ke posisi yang tepat dalam sistem pernapasan!"</p>
              <div className="mt-6 flex justify-center gap-4">
                <div className="px-3 py-1 bg-blue-100 border border-blue-400 text-[10px]">Hidung</div>
                <div className="px-3 py-1 bg-blue-100 border border-blue-400 text-[10px]">Trakea</div>
                <div className="px-3 py-1 bg-blue-100 border border-blue-400 text-[10px]">Bronkus</div>
                <div className="px-3 py-1 bg-blue-100 border border-blue-400 text-[10px]">Alveolus</div>
              </div>
            </div>
          </section>
        </div>

        <div style={{ pageBreakAfter: 'always' }} />

        {/* --- LAMPIRAN 6: PENILAIAN SIKAP --- */}
        <div className="mb-20">
          <div className="text-center border-b-4 border-double border-black pb-6 mb-10">
            <h1 className="text-3xl font-bold uppercase mb-1">Lampiran 6</h1>
            <h2 className="text-2xl font-bold uppercase">PENILAIAN SIKAP (PROFIL PELAJAR PANCASILA)</h2>
          </div>

          <section className="mb-8">
            <h3 className="font-bold mb-4 underline">Rubrik Penilaian Sikap:</h3>
            <table className="w-full border-collapse border-2 border-black text-[10px]">
              <thead>
                <tr className="bg-slate-100">
                  <th className="border-2 border-black p-2">Sikap</th>
                  <th className="border-2 border-black p-2">Indikator</th>
                  <th className="border-2 border-black p-2">Skor 4 (Sangat Baik)</th>
                  <th className="border-2 border-black p-2">Skor 3 (Baik)</th>
                  <th className="border-2 border-black p-2">Skor 2 (Cukup)</th>
                  <th className="border-2 border-black p-2">Skor 1 (Kurang)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border-2 border-black p-2 font-bold">Bernalar Kritis</td>
                  <td className="border-2 border-black p-2">Mampu menganalisis hubungan organ dan mekanisme</td>
                  <td className="border-2 border-black p-2">Secara mandiri mampu menjelaskan dengan logis</td>
                  <td className="border-2 border-black p-2">Mampu menjelaskan namun perlu sedikit bimbingan</td>
                  <td className="border-2 border-black p-2">Kurang mampu menjelaskan, sering salah tafsir</td>
                  <td className="border-2 border-black p-2">Tidak menunjukkan pemahaman konsep</td>
                </tr>
                <tr>
                  <td className="border-2 border-black p-2 font-bold">Gotong Royong</td>
                  <td className="border-2 border-black p-2">Berkolaborasi aktif dalam pembuatan proyek</td>
                  <td className="border-2 border-black p-2">Selalu aktif bekerja sama dan membantu teman</td>
                  <td className="border-2 border-black p-2">Aktif bekerja sama, namun partisipasi kurang merata</td>
                  <td className="border-2 border-black p-2">Berpartisipasi jika diminta, kurang inisiatif</td>
                  <td className="border-2 border-black p-2">Tidak berpartisipasi dalam kerja kelompok</td>
                </tr>
                <tr>
                  <td className="border-2 border-black p-2 font-bold">Kreatif</td>
                  <td className="border-2 border-black p-2">Menghasilkan karya model yang unik dan rapi</td>
                  <td className="border-2 border-black p-2">Mampu membuat model yang unik dan menarik</td>
                  <td className="border-2 border-black p-2">Mampu membuat model, namun idenya umum</td>
                  <td className="border-2 border-black p-2">Hasil kerja sederhana, kurang kreatif</td>
                  <td className="border-2 border-black p-2">Hasil kerja meniru atau tidak sesuai</td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>

        <div style={{ pageBreakAfter: 'always' }} />

        {/* --- LAMPIRAN 7: INSTRUMEN PRESENTASI --- */}
        <div className="mb-20">
          <div className="text-center border-b-4 border-double border-black pb-6 mb-10">
            <h1 className="text-3xl font-bold uppercase mb-1">Lampiran 7</h1>
            <h2 className="text-2xl font-bold uppercase">INSTRUMEN PRESENTASI KELOMPOK</h2>
          </div>

          <section className="mb-8">
            <h3 className="font-bold mb-4 underline">Rubrik Presentasi:</h3>
            <table className="w-full border-collapse border-2 border-black text-xs">
              <thead>
                <tr className="bg-slate-100">
                  <th className="border-2 border-black p-2">Aspek</th>
                  <th className="border-2 border-black p-2">Skor 3</th>
                  <th className="border-2 border-black p-2">Skor 2</th>
                  <th className="border-2 border-black p-2">Skor 1</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border-2 border-black p-2 font-bold">Penyampaian</td>
                  <td className="border-2 border-black p-2">Jelas, percaya diri, dan runtut</td>
                  <td className="border-2 border-black p-2">Kurang jelas, terbata-bata</td>
                  <td className="border-2 border-black p-2">Tidak percaya diri, tidak runtut</td>
                </tr>
                <tr>
                  <td className="border-2 border-black p-2 font-bold">Isi</td>
                  <td className="border-2 border-black p-2">Menjelaskan mekanisme dengan lengkap dan tepat</td>
                  <td className="border-2 border-black p-2">Menjelaskan sebagian benar, banyak kekurangan</td>
                  <td className="border-2 border-black p-2">Penjelasan salah / tidak sesuai konsep</td>
                </tr>
                <tr>
                  <td className="border-2 border-black p-2 font-bold">Kerjasama</td>
                  <td className="border-2 border-black p-2">Semua anggota terlibat aktif</td>
                  <td className="border-2 border-black p-2">Hanya sebagian anggota yang aktif</td>
                  <td className="border-2 border-black p-2">Hanya 1 anggota yang aktif</td>
                </tr>
              </tbody>
            </table>
          </section>

          <div className="mt-20 text-right text-xs italic">
            <p>Dicetak pada: {new Date().toLocaleDateString('id-ID')}</p>
            <p>Oleh: jhery.fajri@gmail.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [activeOrgan, setActiveOrgan] = useState(0);
  const [quizStep, setQuizStep] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [isPrintMode, setIsPrintMode] = useState(false);
  const [isRPPMode, setIsRPPMode] = useState(false);

  const handleAnswer = (idx: number) => {
    if (showExplanation) return;
    if (idx === QUIZ_QUESTIONS[quizStep].correct) {
      setScore(score + 1);
    }
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    if (quizStep < QUIZ_QUESTIONS.length - 1) {
      setQuizStep(quizStep + 1);
      setShowExplanation(false);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setScore(0);
    setShowExplanation(false);
    setQuizFinished(false);
  };

  if (isRPPMode) {
    return (
      <div className="min-h-screen bg-slate-100 py-12 px-4">
        <div className="max-w-4xl mx-auto mb-6 flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-indigo-600" />
            <span className="font-bold">Mode Cetak RPP (PDF)</span>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => window.print()}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold flex items-center gap-2"
            >
              Cetak ke PDF
            </button>
            <button 
              onClick={() => setIsRPPMode(false)}
              className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg text-sm font-bold"
            >
              Kembali ke Aplikasi
            </button>
          </div>
        </div>
        <RPPView />
      </div>
    );
  }

  if (isPrintMode) {
    return (
      <div className="min-h-screen bg-slate-100 py-12 px-4">
        <div className="max-w-4xl mx-auto mb-6 flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border">
          <div className="flex items-center gap-3">
            <Printer className="w-5 h-5 text-blue-600" />
            <span className="font-bold">Mode Cetak / Ekspor Word</span>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => window.print()}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold flex items-center gap-2"
            >
              Cetak ke PDF
            </button>
            <button 
              onClick={() => setIsPrintMode(false)}
              className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg text-sm font-bold"
            >
              Kembali ke Aplikasi
            </button>
          </div>
        </div>
        <WordFriendlyView />
        <div className="max-w-4xl mx-auto mt-8 text-center text-slate-500 text-sm">
          <p>Tips: Gunakan "Cetak ke PDF" lalu konversi ke Word, atau blok teks di atas dan Copy-Paste langsung ke Microsoft Word.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20 selection:bg-blue-100">
      {/* Header / Hero */}
      <header className="relative overflow-hidden bg-white border-b border-slate-200 pt-24 pb-36 px-6">
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-bold mb-8"
          >
            <BookOpen className="w-4 h-4" />
            Materi Ajar IPAS Terpadu - Fase C (Kelas 5 & 6)
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black text-slate-900 mb-8 leading-[1.05] tracking-tighter"
          >
            Sistem Organ <br />
            <span className="text-blue-600">Pernapasan Manusia</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl text-slate-500 max-w-3xl leading-relaxed font-medium"
          >
            Panduan lengkap sesuai Capaian Pembelajaran (CP) dengan integrasi LKPD Model PBL.
          </motion.p>
          
          <div className="mt-12 flex flex-wrap gap-4">
            <button 
              onClick={() => setIsPrintMode(true)}
              className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all flex items-center gap-3 shadow-xl shadow-blue-200"
            >
              <Printer className="w-5 h-5" />
              Bahan Ajar & LKPD
            </button>
            <button 
              onClick={() => setIsRPPMode(true)}
              className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all flex items-center gap-3 shadow-xl shadow-indigo-200"
            >
              <FileText className="w-5 h-5" />
              Cetak RPP (PDF)
            </button>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-blue-50 rounded-full blur-[120px] opacity-60" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[400px] h-[400px] bg-indigo-50 rounded-full blur-[100px] opacity-40" />
      </header>

      <main className="max-w-6xl mx-auto px-6 -mt-20 relative z-20">
        
        {/* Learning Objectives */}
        <section className="mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900 p-10 md:p-16 rounded-[50px] text-white shadow-2xl shadow-slate-900/20"
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-6 flex items-center gap-3">
                  <Microscope className="w-8 h-8 text-blue-400" />
                  Tujuan Pembelajaran
                </h3>
                <ul className="space-y-4">
                  {LEARNING_OBJECTIVES.map((obj, i) => (
                    <li key={i} className="flex gap-4 text-slate-300 leading-relaxed">
                      <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 mt-1 font-bold text-xs">
                        {i + 1}
                      </div>
                      {obj}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-sm">
                <h4 className="text-xl font-bold mb-4 text-blue-400">Pentingnya Bernapas</h4>
                <p className="text-slate-400 leading-relaxed italic">
                  "Bernapas adalah jembatan antara dunia luar dan energi di dalam sel kita. Tanpa oksigen, sel-sel tubuh tidak dapat menghasilkan energi untuk bergerak, berpikir, dan tumbuh."
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Detailed Anatomy Section */}
        <section className="mb-32">
          <SectionHeader 
            title="Anatomi Organ Terperinci" 
            subtitle="Struktur organ yang dirancang sempurna untuk mendukung kehidupan."
            icon={<Info className="w-6 h-6" />} 
          />
          
          <div className="grid lg:grid-cols-12 gap-10">
            {/* Navigation Rail */}
            <div className="lg:col-span-4 space-y-4">
              {ORGANS.map((organ, idx) => (
                <button
                  key={organ.name}
                  onClick={() => setActiveOrgan(idx)}
                  className={cn(
                    "w-full text-left p-6 rounded-[28px] transition-all duration-300 border",
                    activeOrgan === idx 
                    ? "bg-white border-blue-200 shadow-xl shadow-blue-100/50 translate-x-4" 
                    : "bg-white/40 border-transparent hover:bg-white text-slate-400"
                  )}
                >
                  <div className="flex items-center gap-5">
                    <div className={cn("p-3 rounded-2xl transition-colors", activeOrgan === idx ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-400")}>
                      {organ.icon}
                    </div>
                    <div>
                      <p className={cn("font-bold text-lg", activeOrgan === idx ? "text-slate-900" : "")}>
                        {organ.name}
                      </p>
                      {organ.latinName && (
                        <p className="text-xs font-mono italic opacity-60">{organ.latinName}</p>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Detail View */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeOrgan}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  className="bg-white rounded-[48px] overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-100 h-full flex flex-col"
                >
                  <div className="aspect-[16/9] w-full relative group">
                    <img 
                      src={ORGANS[activeOrgan].image} 
                      alt={ORGANS[activeOrgan].name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-8 left-8">
                      <h3 className="text-4xl font-black text-white mb-1">{ORGANS[activeOrgan].name}</h3>
                      <p className="text-white/80 font-mono text-sm italic">{ORGANS[activeOrgan].latinName}</p>
                    </div>
                  </div>
                  
                  <div className="p-10 md:p-14 flex-1">
                    <p className="text-xl text-slate-500 mb-10 leading-relaxed">
                      {ORGANS[activeOrgan].description}
                    </p>
                    
                    <div className="space-y-6">
                      <h4 className="text-sm font-black text-blue-600 uppercase tracking-[0.2em] mb-4">Fungsi & Mekanisme</h4>
                      <div className="grid gap-4">
                        {ORGANS[activeOrgan].detailedFunction.map((func, i) => (
                          <div key={i} className="flex gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 transition-colors">
                            <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0 mt-0.5">
                              <CheckCircle2 className="w-4 h-4" />
                            </div>
                            <p className="text-slate-700 leading-relaxed">{func}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Factors & Volumes */}
        <section className="mb-32 grid lg:grid-cols-2 gap-12">
          <div>
            <SectionHeader 
              title="Faktor Frekuensi" 
              subtitle="Hal-hal yang mempengaruhi cepat lambatnya kita bernapas."
              icon={<Activity className="w-6 h-6" />} 
            />
            <div className="space-y-4">
              {BREATHING_FACTORS.map((f, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                  <h4 className="font-bold text-blue-600 mb-1">{f.factor}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{f.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeader 
              title="Volume Paru-Paru" 
              subtitle="Kapasitas udara yang dapat ditampung oleh paru-paru kita."
              icon={<RefreshCcw className="w-6 h-6" />} 
            />
            <div className="bg-white rounded-[40px] border border-slate-100 overflow-hidden shadow-sm">
              {LUNG_VOLUMES.map((v, i) => (
                <div key={i} className={cn("p-6 flex justify-between items-center", i !== LUNG_VOLUMES.length - 1 && "border-b border-slate-50")}>
                  <div>
                    <h4 className="font-bold text-slate-800">{v.name}</h4>
                    <p className="text-xs text-slate-400">{v.desc}</p>
                  </div>
                  <div className="px-4 py-2 bg-blue-50 text-blue-600 rounded-xl font-bold text-sm">
                    {v.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LKPD Preview (PBL) */}
        <section className="mb-32">
          <SectionHeader 
            title="LKPD (Problem Based Learning)" 
            subtitle="Lembar kerja siswa berbasis pemecahan masalah nyata."
            icon={<FileText className="w-6 h-6" />} 
          />
          <div className="bg-white rounded-[48px] border border-slate-100 shadow-xl overflow-hidden">
            <div className="bg-slate-900 p-10 text-white">
              <h3 className="text-2xl font-bold mb-2">Sintaks PBL: Polusi Udara & Pernapasan</h3>
              <p className="text-slate-400">Gunakan panduan ini untuk aktivitas kelompok di kelas.</p>
            </div>
            <div className="p-10 grid md:grid-cols-2 gap-10">
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                    <Search className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">1. Orientasi Masalah</h4>
                    <p className="text-sm text-slate-500 leading-relaxed italic">"Mengapa penduduk di kota besar lebih rentan terkena ISPA dibanding penduduk desa?"</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 shrink-0">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">2. Organisasi Belajar</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">Siswa berbagi peran: pencatat data, pengukur waktu, dan pengamat frekuensi napas.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center text-green-600 shrink-0">
                    <Activity className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">3. Penyelidikan</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">Eksperimen: Menghitung napas saat diam vs setelah aktivitas fisik berat.</p>
                  </div>
                </div>
              </div>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-600 shrink-0">
                    <Presentation className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">4. Pengembangan Hasil</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">Membuat poster kampanye "Paru-Paru Sehat Tanpa Polusi".</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center text-red-600 shrink-0">
                    <CheckSquare className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">5. Evaluasi</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">Refleksi: Bagaimana polusi udara menghambat difusi gas di alveolus?</p>
                  </div>
                </div>
                <div className="p-6 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                  <button 
                    onClick={() => setIsPrintMode(true)}
                    className="w-full py-3 bg-white border border-slate-200 rounded-xl font-bold text-blue-600 hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
                  >
                    <Printer className="w-4 h-4" />
                    Cetak LKPD Lengkap
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quiz Section */}
        <section className="mb-32 bg-slate-900 rounded-[60px] p-12 md:p-20 text-white relative overflow-hidden">
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <SectionHeader 
              title="Evaluasi Pemahaman" 
              subtitle="Uji pengetahuanmu untuk memastikan penguasaan materi."
              icon={<HelpCircle className="w-6 h-6 text-white" />} 
              dark
            />

            {!quizFinished ? (
              <div className="mt-12">
                <div className="mb-10">
                  <p className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">Pertanyaan {quizStep + 1} dari {QUIZ_QUESTIONS.length}</p>
                  <h3 className="text-3xl font-bold leading-tight">{QUIZ_QUESTIONS[quizStep].question}</h3>
                </div>

                <div className="grid gap-4 mb-10">
                  {QUIZ_QUESTIONS[quizStep].options.map((option, i) => (
                    <button
                      key={i}
                      onClick={() => handleAnswer(i)}
                      disabled={showExplanation}
                      className={cn(
                        "p-6 rounded-3xl text-left transition-all border-2",
                        showExplanation
                          ? i === QUIZ_QUESTIONS[quizStep].correct
                            ? "bg-green-500/20 border-green-500 text-green-400"
                            : "bg-white/5 border-white/10 text-white/40"
                          : "bg-white/5 border-white/10 hover:border-blue-500 hover:bg-white/10 text-white"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-sm font-bold">
                          {String.fromCharCode(65 + i)}
                        </div>
                        <span className="text-lg font-medium">{option}</span>
                      </div>
                    </button>
                  ))}
                </div>

                <AnimatePresence>
                  {showExplanation && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-blue-500/10 border border-blue-500/30 p-8 rounded-[32px] mb-10 text-left"
                    >
                      <h4 className="font-bold text-blue-400 mb-2 flex items-center gap-2">
                        <Info className="w-5 h-5" />
                        Penjelasan Ilmiah
                      </h4>
                      <p className="text-slate-300 leading-relaxed">{QUIZ_QUESTIONS[quizStep].explanation}</p>
                      <button 
                        onClick={nextQuestion}
                        className="mt-6 px-8 py-3 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-500 transition-colors flex items-center gap-2 mx-auto md:mx-0"
                      >
                        {quizStep < QUIZ_QUESTIONS.length - 1 ? "Pertanyaan Selanjutnya" : "Lihat Hasil Akhir"}
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12"
              >
                <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-green-500/40">
                  <CheckCircle2 className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-5xl font-black mb-4">Selesai!</h3>
                <p className="text-2xl text-slate-400 mb-10">Skor kamu: <span className="text-white font-bold">{score}</span> / <span className="text-white font-bold">{QUIZ_QUESTIONS.length}</span></p>
                <button 
                  onClick={resetQuiz}
                  className="px-10 py-5 bg-white text-slate-900 rounded-3xl font-black hover:bg-slate-200 transition-colors flex items-center gap-3 mx-auto"
                >
                  <RefreshCcw className="w-5 h-5" />
                  Ulangi Evaluasi
                </button>
              </motion.div>
            )}
          </div>
          
          {/* Background Glows */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px]" />
        </section>

        {/* Final Footer */}
        <footer className="text-center py-10 border-t border-slate-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-left">
              <h4 className="text-xl font-bold text-slate-900">Bahan Ajar Organ Pernapasan</h4>
              <p className="text-slate-400">Kurikulum Merdeka - IPAS Fase C</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => setIsRPPMode(true)}
                className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-colors flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                Cetak RPP
              </button>
              <button 
                onClick={() => setIsPrintMode(true)}
                className="px-6 py-3 bg-white border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 transition-colors flex items-center gap-2"
              >
                <Printer className="w-4 h-4" />
                Cetak Rangkuman
              </button>
              <button 
                onClick={() => setIsPrintMode(true)}
                className="px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-colors flex items-center gap-2"
              >
                <ClipboardCheck className="w-4 h-4" />
                Ekspor ke Word
              </button>
            </div>
          </div>
          <p className="mt-16 text-slate-400 text-xs uppercase tracking-widest">
            &copy; 2026 Platform Edukasi Digital - Dikembangkan untuk Masa Depan Pendidikan Indonesia
          </p>
        </footer>
      </main>
    </div>
  );
}
