import type { ModuleContent, ModuleStatus, Question, QuizAttempt, QuizConfig, MediaItem } from '../types';

export const TEAM = [
  { name: 'M. Ramzy Sunda Permana', nim: '2406041', role: 'Project Manager & Riset' },
  { name: 'Fauziah Zaenudin', nim: '2406061', role: 'Penulis Naskah & Desainer Grafis' },
  { name: 'Dicki Firgiawan', nim: '2406067', role: 'Animator/Videografer & Audio Engineer' },
  { name: 'Ilham Rizki Risnandi', nim: '2406070', role: 'Programmer & Integrator' },
];

export const MODULES: ModuleContent[] = [
  {
    id: 'm1', num: 1, title: 'Pengenalan TBC', subtitle: 'Mengenal penyakit, cara penularan, dan sikap anti-stigma',
    icon: 'BookOpen', summary: 'Memahami apa itu Tuberkulosis, bagaimana penularannya, serta etika pencegahan dan dukungan tanpa stigma.',
    objectives: ['Menjelaskan pengertian Tuberkulosis (TBC) dengan bahasa yang mudah dipahami.', 'Membedakan cara penularan TBC yang benar dan mitos yang keliru.', 'Menerapkan etika batuk/bersin, ventilasi rumah, dan sikap anti-stigma.'],
    sections: [
      { heading: 'Apa itu Tuberkulosis (TBC)?', points: [
        'Tuberkulosis (TBC) adalah penyakit menular yang disebabkan oleh bakteri Mycobacterium tuberculosis.',
        'TBC paling sering menyerang paru-paru (TBC paru), tetapi dapat juga menyerang organ lain seperti kelenjar getah bening, tulang, selaput otak, atau ginjal (TBC ekstra-paru).',
        'TBC dapat disembuhkan dengan pengobatan teratur dan tuntas sesuai standar petugas kesehatan. Kader berperan penting memberi dukungan agar pasien tetap semangat berobat.'
      ]},
      { heading: 'Bagaimana TBC Menular?', points: [
        'TBC menular melalui percikan droplet/udara (droplet nuclei) ketika penderita TBC paru aktif batuk, bersin, berbicara, atau bernyanyi.',
        'Penularan lebih mudah terjadi di ruang tertutup dengan ventilasi buruk dan pencahayaan matahari yang kurang.',
        'TBC TIDAK menular lewat sekadar bersalaman, berbagi alat makan/minum, pelukan singkat, atau pakaian yang sudah dicuci bersih. Memahami ini penting untuk mencegah stigma.'
      ]},
      { heading: 'Pencegahan Sederhana & Etika di Rumah', points: [
        'Etika batuk/bersin: tutup mulut dan hidung dengan tisu atau lipatan siku bagian dalam, lalu buang tisu ke tempat sampah tertutup dan cuci tangan pakai sabun.',
        'Buka jendela setiap hari agar sirkulasi udara lancar dan cahaya matahari masuk; sinar matahari membantu mengurangi kuman di ruangan.',
        'Gunakan masker bila batuk atau saat mendampingi pasien sesuai anjuran petugas kesehatan, dan jaga kebersihan rumah.'
      ]},
      { heading: 'Sikap Anti-Stigma & Dukungan Moral', points: [
        'Jangan menjauhi, menyalahkan, atau menyebarkan identitas pasien tanpa izin. TBC adalah masalah kesehatan, bukan aib.',
        'Berikan dukungan moral: dengarkan dengan empati, ingatkan jadwal berobat/minum obat dengan cara yang sopan, dan ajak keluarga berperan.',
        'Gunakan bahasa yang ramah: hindari sebutan yang merendahkan; sebut "orang dengan TBC" atau "pasien TBC" dengan hormat.'
      ]}
    ],
    keyMessage: 'TBC bisa disembuhkan. Penularannya lewat udara dari batuk/bersin penderita TBC aktif—bukan lewat sentuhan atau alat makan. Kader hadir untuk mendukung, bukan menghakimi.',
    defaultVideoId: 'v-m1', defaultImageId: 'g-m1'
  },
  {
    id: 'm2', num: 2, title: 'Deteksi Dini TBC', subtitle: 'Kenali gejala utama dan kapan harus segera periksa',
    icon: 'Stethoscope', summary: 'Mengenali tanda dan gejala TBC sejak dini agar warga segera memeriksakan diri ke fasilitas kesehatan terdekat.',
    objectives: ['Mengenali gejala utama dan gejala penyerta TBC.', 'Menentukan kapan warga perlu didorong untuk periksa segera.', 'Menjelaskan peran kader dalam menemukan terduga TBC di komunitas.'],
    sections: [
      { heading: 'Gejala Utama (Tanda Bahaya yang Perlu Diwaspadai)', points: [
        'Batuk selama 2 minggu atau lebih, berdahak maupun tidak berdahak. Ini adalah gejala utama TBC paru yang paling sering ditemukan.',
        'Batuk yang tidak kunjung sembuh meski sudah minum obat batuk biasa perlu dicurigai dan diperiksakan ke Puskesmas/fasilitas kesehatan.'
      ]},
      { heading: 'Gejala Penyerta', points: [
        'Demam meriang (tidak terlalu tinggi) yang berlangsung lama, terutama pada sore/malam hari.',
        'Berkeringat pada malam hari tanpa aktivitas fisik berat.',
        'Penurunan berat badan tanpa sebab jelas atau berat badan tidak naik pada anak (gagal tumbuh).',
        'Nafsu makan menurun, badan lemas/cepat lelah, dan pada beberapa kasus dapat disertai batuk berdarah atau nyeri dada saat bernapas/batuk.'
      ]},
      { heading: 'Peran Kader dalam Deteksi Dini', points: [
        'Amati dan dengarkan keluhan warga saat kunjungan rumah, posyandu, pertemuan PKK, atau kegiatan komunitas.',
        'Tanyakan dengan sopan: "Apakah ada batuk lebih dari 2 minggu?" serta gejala penyerta lainnya. Catat secara rahasia dan rapi.',
        'Segera dorong dan dampingi warga dengan gejala curiga untuk periksa ke Puskesmas/fasilitas kesehatan terdekat. Deteksi dini mencegah penularan lebih luas dan mempercepat kesembuhan.'
      ]},
      { heading: 'Kapan Harus Segera Periksa?', points: [
        'Segera: bila batuk >= 2 minggu, apalagi disertai demam lama, keringat malam, berat badan turun, atau ada riwayat kontak erat dengan pasien TBC.',
        'Jangan menunggu parah. Pemeriksaan dini membuat pengobatan lebih mudah dan melindungi keluarga/lingkungan sekitar.'
      ]}
    ],
    keyMessage: 'Batuk 2 minggu atau lebih adalah tanda penting. Kader yang peka gejala dapat menyelamatkan keluarga dan komunitas dengan mendorong pemeriksaan dini.',
    defaultVideoId: 'v-m2', defaultImageId: 'g-m2'
  },
  {
    id: 'm3', num: 3, title: 'Skrining TBC', subtitle: 'Penapisan awal dan alur rujukan pemeriksaan medis',
    icon: 'ClipboardCheck', summary: 'Memahami skrining gejala, alur pemeriksaan lanjutan, dan batas peran kader yang aman dan etis.',
    objectives: ['Menjelaskan tujuan skrining TBC di komunitas.', 'Menyebutkan contoh alur pemeriksaan medis lanjutan sesuai standar layanan.', 'Membedakan peran kader (edukasi/skrining/rujukan) dengan peran tenaga medis (diagnosis/pengobatan).'],
    sections: [
      { heading: 'Apa itu Skrining TBC?', points: [
        'Skrining adalah penapisan awal untuk menemukan orang yang bergejala atau berisiko TBC di masyarakat, posyandu, tempat kerja, sekolah, atau kunjungan rumah.',
        'Skrining membantu menemukan "terduga TBC" lebih cepat sehingga bisa dirujuk untuk pemeriksaan pasti.',
        'Alat bantu sederhana: daftar tanya gejala (batuk >= 2 minggu, demam, keringat malam, BB turun, riwayat kontak).'
      ]},
      { heading: 'Alur Pemeriksaan Medis Lanjutan', points: [
        'Jika hasil skrining menunjukkan gejala curiga, kader mendampingi warga ke Puskesmas/fasilitas kesehatan.',
        'Pemeriksaan dapat meliputi: pemeriksaan dahak / Tes Cepat Molekuler (TCM) untuk mendeteksi bakteri TBC, rontgen dada, serta pemeriksaan penunjang lain sesuai indikasi dokter/petugas kesehatan.',
        'Hasil pemeriksaan dan keputusan diagnosis ditegakkan oleh tenaga kesehatan/dokter sesuai standar nasional.'
      ]},
      { heading: 'Batas Peran Kader (Sangat Penting)', points: [
        'Kader BOLEH: memberi edukasi, melakukan skrining awal, mencatat gejala, mendampingi rujukan, memberi dukungan minum obat, dan melaporkan ke petugas kesehatan.',
        'Kader TIDAK BOLEH: menetapkan diagnosis medis, menentukan jenis/dosis obat, menyuruh pasien berhenti minum obat, atau mengganti pengobatan sendiri.',
        'Jika ada pertanyaan medis/efek samping obat, arahkan selalu ke petugas kesehatan, dokter, atau Puskesmas.'
      ]},
      { heading: 'Dokumentasi Skrining yang Baik', points: [
        'Catat nama/inisial sesuai kebijakan, usia, alamat/area, gejala, tanggal skrining, dan tindak lanjut rujukan.',
        'Jaga kerahasiaan data. Informasi kesehatan adalah data sensitif; hanya bagikan kepada petugas kesehatan yang berwenang.'
      ]}
    ],
    keyMessage: 'Skrining adalah jembatan menuju pemeriksaan pasti. Kader berperan menemani dan merujuk—diagnosis dan pengobatan adalah kewenangan tenaga kesehatan.',
    defaultVideoId: 'v-m3', defaultImageId: 'g-m3'
  },
  {
    id: 'm4', num: 4, title: 'Investigasi Kontak', subtitle: 'Menelusuri kontak erat dengan aman, santun, dan rahasia',
    icon: 'Users', summary: 'Memahami investigasi kontak serumah/kontak erat dan cara pendekatan lapangan yang empatik serta menjaga privasi.',
    objectives: ['Menjelaskan pengertian investigasi kontak TBC.', 'Mempraktikkan langkah pendekatan yang santun, rahasia, dan empatik.', 'Memahami pentingnya koordinasi dengan Puskesmas/petugas kesehatan.'],
    sections: [
      { heading: 'Apa itu Investigasi Kontak?', points: [
        'Investigasi kontak adalah kegiatan penelusuran dan pemeriksaan gejala pada orang-orang yang memiliki kontak erat atau tinggal serumah dengan pasien TBC terkonfirmasi.',
        'Tujuannya menemukan kasus TBC baru sedini mungkin dan mendeteksi infeksi TBC pada kelompok rentan (anak-anak, lansia, orang dengan daya tahan tubuh rendah).',
        'Kegiatan ini dilakukan bekerja sama dengan petugas Puskesmas/tenaga kesehatan, bukan oleh kader sendirian tanpa koordinasi.'
      ]},
      { heading: 'Siapa yang Termasuk Kontak Erat?', points: [
        'Anggota keluarga yang tinggal serumah dengan pasien TBC paru.',
        'Orang yang sering berinteraksi dekat dalam waktu lama di ruang yang sama (misalnya pengasuh, teman sekamar), sesuai penilaian petugas kesehatan.',
        'Anak-anak yang tinggal serumah dengan pasien TBC perlu diprioritaskan untuk diperiksa.'
      ]},
      { heading: 'Pendekatan Lapangan yang Santun & Empatik', points: [
        'Minta izin pasien indeks (pasien sumber) sebelum mengunjungi kontak, dan jelaskan tujuan kunjungan dengan bahasa sederhana.',
        'Jaga kerahasiaan: jangan menyebut diagnosis pasien secara terbuka di depan tetangga. Bicara di tempat yang privat.',
        'Gunakan kalimat suportif: "Kami ingin memastikan keluarga juga sehat. Pemeriksaan ini gratis dan untuk kebaikan bersama."',
        'Jangan menghakimi, jangan menyalahkan pasien, dan hindari sikap yang membuat keluarga merasa dikucilkan.'
      ]},
      { heading: 'Pencatatan & Koordinasi', points: [
        'Catat jumlah kontak serumah, siapa yang sudah diskrining, hasil gejala, dan siapa yang perlu dirujuk.',
        'Laporkan hasil penelusuran ke petugas Puskesmas/penanggung jawab program TBC secara berkala.',
        'Pastikan kontak bergejala mendapat rujukan pemeriksaan. Kontak tanpa gejala tetap diberi edukasi tanda bahaya yang perlu diwaspadai.'
      ]}
    ],
    keyMessage: 'Investigasi kontak melindungi keluarga pasien. Lakukan dengan izin, jaga rahasia, bekerja sama dengan petugas kesehatan, dan utamakan empati.',
    defaultVideoId: 'v-m4', defaultImageId: 'g-m4'
  },
  {
    id: 'm5', num: 5, title: 'Akses Layanan TBC', subtitle: 'Alur layanan, peran PMO, dan bahaya putus obat',
    icon: 'Hospital', summary: 'Mengenal alur pemeriksaan-pengobatan TBC di fasilitas resmi, peran PMO, serta pentingnya pengobatan tuntas.',
    objectives: ['Menjelaskan alur layanan TBC di fasilitas kesehatan resmi.', 'Memahami peran PMO (Pengawas Menelan Obat) dan dukungan keluarga.', 'Menjelaskan bahaya putus obat/tidak tuntas berobat dan risiko TB-RO.'],
    sections: [
      { heading: 'Akses Pemeriksaan & Pengobatan', points: [
        'Pemeriksaan dan pengobatan TBC tersedia di Puskesmas dan fasilitas pelayanan kesehatan resmi. Pasien perlu didampingi agar tidak menunda.',
        'Sampaikan informasi dengan jelas: pengobatan TBC program nasional mengikuti standar dan perlu dijalani sampai tuntas sesuai keputusan tenaga kesehatan.',
        'Kader membantu mengatasi hambatan praktis: mengingatkan jadwal kontrol, membantu transportasi/pendampingan, dan menghubungkan dengan petugas bila ada kendala.'
      ]},
      { heading: 'Alur Layanan (Gambaran Umum)', points: [
        '1) Pendaftaran/keluhan di fasilitas kesehatan. 2) Skrining & anamnesis oleh petugas. 3) Pemeriksaan penunjang (mis. dahak/TCM, rontgen) sesuai indikasi.',
        '4) Penetapan diagnosis & rencana pengobatan oleh dokter/tenaga kesehatan. 5) Pengambilan obat dan edukasi cara minum. 6) Pemantauan rutin hingga dinyatakan selesai pengobatan.',
        'Kader dapat mendampingi pada langkah pendaftaran, edukasi, dan pemantauan kepatuhan minum obat.'
      ]},
      { heading: 'Peran PMO (Pengawas Menelan Obat)', points: [
        'PMO adalah orang terpercaya (keluarga/kader) yang mendampingi dan memastikan pasien menelan obat TBC secara teratur sesuai jadwal dari petugas kesehatan.',
        'Tugas PMO: mengingatkan jadwal, menyemangati, mengamati efek samping ringan dan melaporkan ke petugas kesehatan, serta memastikan pasien kontrol rutin.',
        'PMO bukan pengganti dokter: PMO tidak mengubah dosis atau menghentikan obat tanpa instruksi tenaga kesehatan.'
      ]},
      { heading: 'Bahaya Putus Obat & TB Resistan Obat (TB-RO)', points: [
        'Tidak tuntas berobat atau putus obat dapat membuat bakteri TBC tidak mati sempurna dan menjadi kebal (resistan) terhadap obat.',
        'TB Resistan Obat (TB-RO) lebih sulit, lebih lama, dan lebih berat pengobatannya. Ini juga berisiko menularkan TB yang sudah resistan ke orang lain.',
        'Dukungan gizi seimbang, istirahat cukup, dan lingkungan rumah sehat membantu pemulihan. Selalu rujuk keluhan efek samping ke Puskesmas, jangan berhenti obat sendiri.'
      ]}
    ],
    keyMessage: 'Pengobatan TBC harus tuntas. PMO membantu pasien disiplin minum obat. Putus obat berbahaya karena bisa menyebabkan TB Resistan Obat (TB-RO).',
    defaultVideoId: 'v-m5', defaultImageId: 'g-m5'
  },
  {
    id: 'm6', num: 6, title: 'Evaluasi Pembelajaran', subtitle: 'Uji pemahaman kader melalui kuis interaktif',
    icon: 'Award', summary: 'Mengukur pemahaman materi Bab 1-5 melalui kuis interaktif dengan umpan balik dan pembahasan.',
    objectives: ['Menguji pemahaman konsep TBC, deteksi dini, skrining, investigasi kontak, dan akses layanan.', 'Memberikan umpan balik langsung agar kader tahu bagian yang perlu dipelajari ulang.', 'Mencatat riwayat skor untuk memantau kesiapan kader.'],
    sections: [
      { heading: 'Petunjuk Evaluasi', points: [
        'Kuis terdiri dari 10 soal pilihan ganda yang mencakup seluruh materi (Bab 1-5) dan etika peran kader.',
        'Pilih satu jawaban yang paling tepat. Setelah menekan "Kumpulkan / Periksa Hasil", Anda akan melihat skor, status kelulusan, dan pembahasan tiap soal.',
        'Skor minimal kelulusan modul: 70/100. Anda dapat mengulang kuis untuk memperkuat pemahaman. Riwayat skor tersimpan di perangkat ini.'
      ]},
      { heading: 'Kompetensi yang Diuji', points: [
        'Pemahaman penularan TBC dan pencegahan stigma.',
        'Kemampuan mengenali gejala utama/penyerta dan urgensi pemeriksaan dini.',
        'Pemahaman alur skrining, batas peran kader, investigasi kontak yang etis, akses layanan, peran PMO, dan risiko putus obat.'
      ]},
      { heading: 'Setelah Lulus', points: [
        'Kader dinyatakan "Siaga TBC" pada modul ini dan dapat menggunakan ringkasan materi sebagai bekal edukasi di lapangan.',
        'Tetap koordinasikan setiap temuan kasus dengan petugas kesehatan/Puskesmas setempat. Modul ini adalah alat bantu edukasi, bukan pengganti layanan medis.'
      ]}
    ],
    keyMessage: 'Evaluasi membantu memastikan kader siap mendampingi masyarakat dengan informasi yang benar, empatik, dan aman.',
    defaultVideoId: 'v-m6', defaultImageId: 'g-m6'
  }
];

export const QUESTIONS: Question[] = [
  { id:'q1', module:'Materi 1', text:'Apa penyebab penyakit Tuberkulosis (TBC)?', options:['Virus influenza','Bakteri Mycobacterium tuberculosis','Jamur pada makanan','Kurang tidur saja'], answer:1, explanation:'TBC disebabkan oleh bakteri Mycobacterium tuberculosis yang paling sering menyerang paru-paru.' },
  { id:'q2', module:'Materi 1', text:'Pernyataan yang BENAR tentang penularan TBC adalah...', options:['TBC menular lewat berbagi alat makan yang sudah dicuci','TBC menular lewat percikan udara saat penderita TBC aktif batuk/bersin/berbicara','TBC menular lewat bersalaman','TBC menular lewat pakaian yang sudah dicuci bersih'], answer:1, explanation:'TBC menular melalui droplet/percikan udara dari penderita TBC paru aktif, terutama di ruang tertutup berventilasi buruk. Bersalaman, alat makan bersih, dan pakaian bersih tidak menularkan TBC.' },
  { id:'q3', module:'Materi 2', text:'Gejala utama TBC paru yang perlu diwaspadai adalah...', options:['Batuk selama 2 minggu atau lebih','Sakit gigi selama 1 hari','Gatal-gatal di kulit sesaat','Mata merah karena debu'], answer:0, explanation:'Batuk >= 2 minggu (berdahak maupun tidak) adalah gejala utama TBC paru yang perlu segera diperiksakan.' },
  { id:'q4', module:'Materi 2', text:'Berikut ini yang termasuk gejala penyerta TBC adalah...', options:['Nafsu makan meningkat pesat tanpa keluhan lain','Berkeringat pada malam hari tanpa aktivitas fisik dan berat badan menurun','Rambut rontok setelah keramas','Kesemutan setelah duduk lama'], answer:1, explanation:'Gejala penyerta TBC dapat berupa demam meriang lama, keringat malam tanpa aktivitas, BB turun/nafsu makan turun, dan badan lemas.' },
  { id:'q5', module:'Materi 3', text:'Peran kader yang TEPAT saat menemukan warga dengan gejala curiga TBC adalah...', options:['Menetapkan diagnosis TBC dan memberi antibiotik sendiri','Menyuruh pasien berhenti minum obat dari Puskesmas','Melakukan edukasi, skrining awal, dan mendampingi rujukan ke fasilitas kesehatan','Menyebarkan nama pasien ke grup warga agar semua takut'], answer:2, explanation:'Kader berperan edukasi, skrining awal, pencatatan, dan pendampingan rujukan. Diagnosis dan pengobatan adalah kewenangan tenaga kesehatan.' },
  { id:'q6', module:'Materi 3', text:'Contoh pemeriksaan lanjutan untuk memastikan TBC di fasilitas kesehatan adalah...', options:['Tes Cepat Molekuler (TCM) / pemeriksaan dahak dan penunjang sesuai indikasi','Melihat telapak tangan saja','Tes cita rasa makanan','Mengukur tinggi badan saja'], answer:0, explanation:'Pemeriksaan TBC dapat meliputi pemeriksaan dahak/TCM, rontgen dada, dan pemeriksaan penunjang lain sesuai indikasi tenaga kesehatan.' },
  { id:'q7', module:'Materi 4', text:'Investigasi kontak TBC sebaiknya dilakukan dengan cara...', options:['Mengumumkan diagnosis pasien ke seluruh warga lewat pengeras suara','Mendatangi kontak erat secara santun, menjaga kerahasiaan, dan bekerja sama dengan Puskesmas','Memaksa semua orang minum obat tanpa pemeriksaan','Mengabaikan keluarga serumah karena tidak penting'], answer:1, explanation:'Investigasi kontak harus dengan izin, menjaga privasi, empatik, dan dikoordinasikan dengan petugas kesehatan/Puskesmas.' },
  { id:'q8', module:'Materi 4', text:'Siapa yang perlu diprioritaskan dalam investigasi kontak serumah pasien TBC?', options:['Orang yang tidak pernah bertemu pasien','Anak-anak dan anggota keluarga yang tinggal serumah/kontak erat','Hanya tetangga beda desa','Hanya hewan peliharaan'], answer:1, explanation:'Kontak serumah/kontak erat, terutama anak-anak dan kelompok rentan, perlu diprioritaskan untuk diskrining/pemeriksaan sesuai anjuran petugas.' },
  { id:'q9', module:'Materi 5', text:'Peran PMO (Pengawas Menelan Obat) yang benar adalah...', options:['Mengganti dosis obat sesuai perasaan pasien','Memastikan pasien menelan obat teratur sesuai jadwal dan melaporkan kendala ke petugas kesehatan','Menyimpan obat dan tidak memberikannya','Menghentikan obat ketika pasien sudah merasa sehat tanpa kontrol'], answer:1, explanation:'PMO mendampingi kepatuhan minum obat, memberi semangat, dan melaporkan efek samping/kendala ke petugas kesehatan; tidak mengubah dosis/menyetop obat sendiri.' },
  { id:'q10', module:'Materi 5', text:'Mengapa putus obat TBC berbahaya?', options:['Karena membuat obat menjadi lebih manis','Karena dapat menyebabkan bakteri kebal obat (TB Resistan Obat/TB-RO) dan penularan berlanjut','Karena tidak ada efek apa pun','Karena membuat batuk langsung hilang selamanya'], answer:1, explanation:'Putus obat/tidak tuntas berobat dapat menyebabkan pengobatan gagal dan memicu TB Resistan Obat (TB-RO) yang lebih sulit diobati serta tetap menular.' },
  { id:'q11', module:'Materi 6', text:'Apa kepanjangan dari gerakan TOSS TBC?', options:['Tes Obat Sampai Sembuh','Temukan, Obati Sampai Sembuh','Terapi Ortostatik Sementara Sembuh','Tindakan Observasi Sumber Penularan'], answer:1, explanation:'TOSS TBC adalah singkatan Temukan, Obati Sampai Sembuh: menemukan gejala di masyarakat, mengobati dengan tepat, dan memantau pengobatan hingga sembuh.' },
  { id:'q12', module:'Materi 6', text:'Langkah paling tepat ketika kader menemukan warga dengan batuk lebih dari 2 minggu adalah...', options:['Menunggu sampai sembuh sendiri tanpa tindakan','Memberi obat batuk bebas dan menyuruh tetap bekerja seperti biasa','Mendorong dan mendampingi pemeriksaan ke Puskesmas/faskes sesuai alur rujukan','Menyebarkan informasi ke media sosial agar warga waspada'], answer:2, explanation:'Kader mendorong dan mendampingi warga bergejala ke Puskesmas/faskes untuk skrining dan pemeriksaan lanjutan, dengan menjaga kerahasiaan.' }
];

export const QUIZZES: QuizConfig[] = [
  {
    id: 'kuis-1',
    title: 'Kuis 1 — Dasar & Deteksi TBC',
    subtitle: 'Penularan, gejala, dan skrining awal',
    durationMinutes: 10,
    questions: QUESTIONS.filter((q) => ['q1', 'q2', 'q3', 'q4', 'q5'].includes(q.id)),
  },
  {
    id: 'kuis-2',
    title: 'Kuis 2 — Layanan, TOSS & Rujukan',
    subtitle: 'Investigasi kontak, PMO, TOSS TBC, dan alur rujukan',
    durationMinutes: 15,
    questions: QUESTIONS.filter((q) => ['q6', 'q7', 'q8', 'q9', 'q10', 'q11', 'q12'].includes(q.id)),
  },
];

export const MAX_QUIZ_ATTEMPTS = 3;
export const QUIZ_PASS_SCORE = 70;

export const DEFAULT_MEDIA: MediaItem[] = [
  { id:'v-m1', type:'video', title:'Video Edukasi: Pengenalan TBC', description:'Placeholder video pengenalan TBC. Ganti dengan file MP4 lokal atau URL video edukasi tim.', source:'', sourceKind:'default', attribution:'Materi edukasi TBC (rujukan umum Kemenkes RI)', moduleId:'m1', duration:'—', transcript:'TBC disebabkan bakteri Mycobacterium tuberculosis, menular lewat udara saat batuk/bersin, tidak menular lewat alat makan. Etika batuk, ventilasi, dan anti-stigma penting.' },
  { id:'g-m1', type:'infografis', title:'Infografis: Cara Penularan & Anti-Stigma', description:'Infografis perbedaan penularan TBC dan mitos.', source:'', sourceKind:'default', attribution:'Materi edukasi TBC (rujukan umum Kemenkes RI/WHO)', moduleId:'m1' },
  { id:'v-m2', type:'video', title:'Video: Kenali Gejala TBC', description:'Placeholder video deteksi dini gejala TBC.', source:'', sourceKind:'default', attribution:'Materi edukasi TBC', moduleId:'m2', duration:'—', transcript:'Batuk 2 minggu atau lebih, demam meriang, keringat malam, BB turun, nafsu makan turun, badan lemas. Segera periksa ke fasilitas kesehatan.' },
  { id:'g-m2', type:'infografis', title:'Infografis: Gejala TBC', description:'Poster gejala utama dan penyerta TBC.', source:'', sourceKind:'default', attribution:'Materi edukasi TBC', moduleId:'m2' },
  { id:'v-m3', type:'video', title:'Video: Alur Skrining TBC', description:'Placeholder video skrining dan rujukan.', source:'', sourceKind:'default', attribution:'Materi edukasi TBC', moduleId:'m3', duration:'—', transcript:'Skrining gejala, catat hasil, rujuk ke Puskesmas untuk TCM/dahak/rontgen. Kader tidak mendiagnosis.' },
  { id:'g-m3', type:'gambar', title:'Diagram: Alur Skrining ke Rujukan', description:'Diagram alur skrining hingga pemeriksaan medis.', source:'', sourceKind:'default', attribution:'Materi edukasi TBC', moduleId:'m3' },
  { id:'v-m4', type:'video', title:'Video: Investigasi Kontak yang Empatik', description:'Placeholder video investigasi kontak.', source:'', sourceKind:'default', attribution:'Materi edukasi TBC', moduleId:'m4', duration:'—', transcript:'Minta izin, jaga rahasia, sapa dengan empati, catat kontak serumah, koordinasi dengan Puskesmas.' },
  { id:'g-m4', type:'ilustrasi', title:'Ilustrasi: Kunjungan Kontak Serumah', description:'Ilustrasi kader melakukan kunjungan rumah yang santun.', source:'', sourceKind:'default', attribution:'Materi edukasi TBC', moduleId:'m4' },
  { id:'v-m5', type:'video', title:'Video: Akses Layanan & Peran PMO', description:'Placeholder video layanan TBC dan PMO.', source:'', sourceKind:'default', attribution:'Materi edukasi TBC', moduleId:'m5', duration:'—', transcript:'Akses ke Puskesmas, alur pemeriksaan-pengobatan, PMO mendampingi minum obat, bahaya putus obat dan TB-RO.' },
  { id:'g-m5', type:'infografis', title:'Infografis: PMO & Pengobatan Tuntas', description:'Infografis peran PMO dan risiko putus obat.', source:'', sourceKind:'default', attribution:'Materi edukasi TBC', moduleId:'m5' },
  { id:'v-m6', type:'video', title:'Video: Motivasi Kader Siaga TBC', description:'Placeholder video penutup/motivasi.', source:'', sourceKind:'default', attribution:'Materi edukasi TBC', moduleId:'m6', duration:'—', transcript:'Kader siap mendampingi masyarakat dengan informasi benar, empatik, dan aman. TBC bisa disembuhkan.' },
  { id:'g-m6', type:'gambar', title:'Sertifikat/Badge Siaga TBC (Contoh)', description:'Visual badge kelulusan modul.', source:'', sourceKind:'default', attribution:'Materi edukasi TBC', moduleId:'m6' },
  { id:'g-hero', type:'ilustrasi', title:'Ilustrasi Hero Kader Siaga TBC', description:'Ilustrasi utama beranda.', source:'', sourceKind:'default', attribution:'Materi edukasi TBC', moduleId:'umum' },
  { id:'a-narasi', type:'audio', title:'Contoh Narasi Audio Edukasi', description:'Slot audio/narasi (dapat diisi file audio lokal).', source:'', sourceKind:'default', attribution:'Materi edukasi TBC', moduleId:'umum', transcript:'Selamat datang di Kader Siaga TBC. Bersama kita kenali, cegah, dan dampingi pengobatan TBC dengan empati.' }
];

export function moduleProgressPercent(status: Record<string, ModuleStatus>): number {
  const total = MODULES.length || 1;
  const done = MODULES.filter((m) => status[m.id] === 'selesai').length;
  return Math.round((done / total) * 100);
}

export function quizProgressPercent(attempts: QuizAttempt[]): number {
  const total = QUIZZES.length || 1;
  const completed = new Set(
    attempts
      .filter((a) => a && typeof a.score === 'number' && Number.isFinite(a.score))
      .map((a) => (typeof a.quizId === 'string' && QUIZZES.some((q) => q.id === a.quizId) ? a.quizId : 'kuis-1'))
  );
  return Math.round((completed.size / total) * 100);
}

export function overallProgressPercent(status: Record<string, ModuleStatus>, attempts: QuizAttempt[]): number {
  const value = Math.round(moduleProgressPercent(status) * 0.7 + quizProgressPercent(attempts) * 0.3);
  return Math.max(0, Math.min(100, value));
}
