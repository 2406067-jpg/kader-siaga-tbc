import { Shield, BookMarked, HeartHandshake, ExternalLink, CheckCircle2, AlertTriangle, Workflow, BookOpenCheck } from 'lucide-react';

export default function About() {
  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold tracking-wider text-teal-700 dark:text-teal-300 uppercase">Informasi & Akuntabilitas</span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">Info Edukasi & Etika TBC</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 max-w-3xl">Panduan belajar 6 modul, etika penyampaian informasi TBC, serta rujukan umum untuk membantu kader memberikan edukasi yang aman, empatik, dan bertanggung jawab.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-teal-600" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Pedoman Etika Konten Kesehatan</h2>
          </div>
          <div className="space-y-3 text-sm text-slate-700 dark:text-slate-200">
            {[
              { ok: true, t: 'Bukan pengganti diagnosis/resep', d: 'Modul ini untuk edukasi. Kader tidak menetapkan diagnosis dan tidak memberikan saran dosis/resep obat. Selalu arahkan ke dokter, perawat, atau Puskesmas.' },
              { ok: true, t: 'Jaga privasi & kerahasiaan', d: 'Jangan menyebarkan nama/status pasien tanpa izin. Informasi kesehatan adalah data sensitif. Gunakan inisial bila pencatatan internal diperlukan.' },
              { ok: true, t: 'Bahasa ramah & anti-stigma', d: 'Gunakan kalimat empatik, tidak menakut-nakuti, tidak menyalahkan, dan tidak merendahkan penderita. TBC adalah masalah kesehatan yang bisa disembuhkan.' },
              { ok: true, t: 'Akurasi & rujukan jelas', d: 'Materi disusun berdasarkan prinsip program TBC dan rujukan kesehatan yang umum digunakan. Jika ragu, sarankan konfirmasi ke petugas kesehatan.' },
              { ok: false, t: 'Larangan yang harus dihindari', d: 'Jangan menyuruh pasien berhenti obat, jangan mengganti dosis, jangan menjanjikan kesembuhan instan, dan jangan membagikan data pasien di media publik.' },
            ].map((x, i) => (
              <div key={i} className="flex gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70">
                {x.ok ? <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" /> : <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />}
                <div><div className="font-semibold text-slate-900 dark:text-white">{x.t}</div><p className="mt-0.5 text-slate-600 dark:text-slate-300">{x.d}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <BookMarked className="w-5 h-5 text-teal-600" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Sumber Rujukan Umum</h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">Konten modul merujuk pada pedoman dan informasi publik berikut (untuk edukasi, bukan keputusan diagnosis individual):</p>
          <div className="space-y-3">
            {[
              { name: 'Kementerian Kesehatan Republik Indonesia (Kemenkes RI)', desc: 'Informasi resmi Kemenkes tentang gejala TBC dan edukasi TOSS TBC.', url: 'https://kemkes.go.id/id/apa-itu-toss-tbc-dan-kenali-gejala-tbc' },
              { name: 'WHO – Tuberculosis', desc: 'Panduan global pencegahan, penemuan kasus, pengobatan, dan pencegahan stigma TBC.', url: 'https://www.who.int/health-topics/tuberculosis' },
              { name: 'Puskesmas / Fasilitas Kesehatan Setempat', desc: 'Untuk layanan pemeriksaan/pengobatan, kunjungi Puskesmas atau fasilitas kesehatan terdekat. Rujukan informasi resmi: Kemenkes RI.', url: 'https://kemkes.go.id/' },
            ].map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="block p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-teal-300 dark:hover:border-teal-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white text-sm">{s.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{s.desc}</div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 flex-shrink-0" />
                </div>
              </a>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-900 text-xs text-amber-900 dark:text-amber-100">
            <strong>Catatan:</strong> Jika ada gejala TBC atau kebutuhan pemeriksaan lanjutan, segera arahkan ke Puskesmas atau fasilitas kesehatan terdekat.
          </div>
        </section>
      </div>

      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <BookOpenCheck className="w-5 h-5 text-teal-600" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Alur Belajar Kader Siaga TBC</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
            <div className="font-semibold text-slate-900 dark:text-white">1. Pelajari 6 Modul</div>
            <p className="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">Mulai dari Pengenalan TBC, Deteksi Dini, Skrining, Investigasi Kontak, Akses Layanan, lalu Evaluasi Pembelajaran.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
            <div className="font-semibold text-slate-900 dark:text-white">2. Pahami Peran Kader</div>
            <p className="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">Fokus pada edukasi, pemantauan, dukungan pengobatan, dan rujukan ke layanan kesehatan tanpa menggantikan peran tenaga medis.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
            <div className="font-semibold text-slate-900 dark:text-white">3. Uji dengan Kuis</div>
            <p className="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">Kerjakan kuis evaluasi untuk melihat pemahaman. Progres dan hasil tersimpan di perangkat (localStorage) agar bisa dilanjutkan.</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4"><Workflow className="w-5 h-5 text-teal-600" /><h2 className="text-lg font-bold text-slate-900 dark:text-white">Fokus Materi Kader Siaga TBC</h2></div>
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-2">Materi inti yang dipelajari</h3>
            <div className="flex flex-wrap gap-2">{['Pengenalan TBC', 'Deteksi Dini', 'Skrining', 'Investigasi Kontak', 'Akses Layanan', 'Evaluasi/Kuis'].map((e) => <span key={e} className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium">{e}</span>)}</div>
          </div>
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-2">Prinsip penyampaian edukasi</h3>
          <ol className="space-y-2 text-sm text-slate-600 dark:text-slate-300 list-decimal list-inside">
            {['Gunakan bahasa sederhana dan mudah dipahami.', 'Sampaikan fakta TBC secara jelas dan tidak menakut-nakuti.', 'Ajak warga berperilaku sehat dan memeriksakan diri bila bergejala.', 'Dukung pengobatan tuntas dengan cara yang empatik.', 'Jaga kerahasiaan dan hindari stigma terhadap pasien/keluarga.'].map((s, i) => <li key={i}>{s}</li>)}
          </ol>
        </section>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4"><HeartHandshake className="w-5 h-5 text-teal-600" /><h2 className="text-lg font-bold text-slate-900 dark:text-white">Panduan Singkat Penggunaan</h2></div>
          <ol className="space-y-3 text-sm text-slate-700 dark:text-slate-200">
            {[
              'Masuk dengan nama dan email @gmail.com, atau gunakan akun demo edukasi kader.',
              'Di Beranda, lihat progres belajar dan lanjutkan modul terakhir.',
              'Buka Modul Pelatihan dan pelajari Bab 1 sampai Bab 6 secara berurutan.',
              'Gunakan gambar/infografis pada tiap bab untuk membantu pemahaman materi.',
              'Kerjakan Kuis & Evaluasi untuk mengukur pemahaman dan melihat pembahasan.',
              'Pantau progres di Profil Saya. Data belajar tersimpan lokal di perangkat.',
              'Jika menemukan gejala TBC di masyarakat, edukasi dengan ramah dan arahkan ke fasilitas kesehatan.',
            ].map((s, i) => (
              <li key={i} className="flex gap-3"><span className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</span><span>{s}</span></li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
