/**
 * Grounded regional profile metadata for each verified PT Mesindo Teknisia workshop.
 * Only references real capabilities, founding years, and areas recorded in COMPANY_INFO.workshops.
 * Do NOT add unverified street addresses, branch phone numbers, client names, or fabricated reviews here.
 */
export interface WorkshopFaq {
  question: string;
  answer: string;
}

export interface WorkshopJob {
  title: string;
  detail: string;
}

export interface WorkshopProfile {
  cityLabel: string;
  addressLocality: string;
  addressRegion: string;
  seoTitle: string;
  seoDescription: string;
  heroImage: string;
  heroImageAlt: string;
  summary: string;
  industrialContext: string[];
  typicalJobs: WorkshopJob[];
  intakeChecklist: string[];
  workflowNotes: { stage: string; detail: string }[];
  coverageAreas: string[];
  targetSectors: string[];
  recommendedServices: string[];
  recommendedArticles: string[];
  faqs: WorkshopFaq[];
}

export const WORKSHOP_PROFILES: Record<string, WorkshopProfile> = {
  'jakarta-utara': {
    cityLabel: 'Jakarta Utara',
    addressLocality: 'Jakarta Utara',
    addressRegion: 'DKI Jakarta',
    seoTitle: 'Workshop Rewinding & Balancing Jakarta Utara - MESINDO TEKNISIA',
    seoDescription:
      'Kantor pusat & workshop utama 25.000 m² di Jakarta Utara: rewinding motor HV/LV, balancing 150 ton, VPI chamber, dan test bench 3.3kV–15kV.',
    heroImage: '/images/facility-testarea-real.webp',
    heroImageAlt: 'Area pengujian motor listrik dan generator HV di workshop utama Jakarta Utara',
    summary:
      'Kantor pusat sekaligus main workshop seluas 25.000 m² (10.000 m² indoor dan 15.000 m² outdoor) yang menangani pengerjaan rotating equipment berkapasitas besar. Fasilitas ini memusatkan heavy rewinding HV/LV, vacuum pressure impregnation (VPI), dynamic balancing hingga 150 ton, serta pengujian tegangan tinggi 3.3kV–15kV.',
    industrialContext: [
      'Posisi Jakarta Utara menjadi simpul utama bagi utilitas pembangkit listrik, kawasan industri terpadu, fasilitas penyimpanan energi, serta aktivitas pelabuhan Tanjung Priok dan armada offshore. Gangguan pada motor penggerak utama, generator darurat, atau rotor turbin di koridor ini berdampak langsung pada jadwal produksi maupun jadwal sandar kapal.',
      'Karena berfungsi sebagai workshop pusat, cabang Jakarta Utara juga menerima pengiriman unit berat lintas pulau dari sembilan workshop regional ketika pekerjaan membutuhkan tangki VPI kapasitas besar, ruang uji tegangan tinggi 3.3kV–15kV, atau high-speed dynamic balancing hingga 150 ton dengan vacuum chamber 20.000 RPM.',
    ],
    typicalJobs: [
      {
        title: 'Heavy Rewinding Motor HV & LV',
        detail: 'Penggulungan ulang stator dan rotor motor tegangan rendah maupun tinggi menggunakan kawat tembaga dan sistem isolasi Class H melalui proses VPI serta oven curing terkontrol.',
      },
      {
        title: 'High-Speed Dynamic Balancing 150 Ton',
        detail: 'Penyeimbangan rotor turbin, generator, dan impeller industri berat hingga kapasitas 150 ton (20.000 RPM vacuum chamber) sesuai toleransi vibrasi ISO 1940-1.',
      },
      {
        title: 'Vacuum Pressure Impregnation (VPI)',
        detail: 'Impregnasi resin bertekanan dan vakum untuk menutup rongga udara pada gulungan tegangan tinggi sehingga tahan kelembapan maritim serta beban termal berkelanjutan.',
      },
      {
        title: 'Pengujian Tegangan Tinggi 3.3kV–15kV',
        detail: 'Uji diagnostik kelistrikan di test bench internal mencakup tahanan isolasi, polarization index, surge/hipot, serta verifikasi sebelum unit kembali dikirim ke lokasi pelanggan.',
      },
    ],
    intakeChecklist: [
      'Foto nameplate lengkap yang mencantumkan daya (kW/MW), tegangan (V/kV), RPM, frekuensi, dan frame size.',
      'Kronologi gangguan operasional seperti lonjakan arus, overheat, vibrasi berlebih, atau hasil mega-ohm rendah.',
      'Estimasi dimensi dan berat kotor unit termasuk skid atau kemasan peti untuk penjadwalan crane serta armada angkut.',
      'Kebutuhan witness test bersama tim engineering atau surveyor sebelum unit keluar dari workshop.',
    ],
    workflowNotes: [
      { stage: '1. Penerimaan & Inspeksi Awal', detail: 'Pencatatan nameplate, dokumentasi visual, serta uji listrik dan mekanikal awal setibanya unit di main workshop Jakarta Utara.' },
      { stage: '2. Dismantling & Root-Cause Check', detail: 'Pembongkaran terkontrol untuk memetakan kerusakan isolasi, bearing, jurnal shaft, maupun inti stator sebelum menyusun laporan teknis.' },
      { stage: '3. Rewinding / VPI / Balancing', detail: 'Pelaksanaan perbaikan sesuai standar EASA AR100, IEEE 1068, dan ISO 9001:2015 lengkap dengan dokumentasi proses di tiap tahap.' },
      { stage: '4. Uji Akhir & Dispatch', detail: 'Pengujian di high voltage test bench 3.3kV–15kV, penerbitan laporan hasil uji, serta pengepakan aman untuk pengiriman balik ke site.' },
    ],
    coverageAreas: ['DKI Jakarta', 'Pelabuhan Tanjung Priok', 'Jabodetabek', 'Proyek Nasional & Maritim'],
    targetSectors: ['Pembangkit Listrik (PLTU/PLTG)', 'Maritim & Offshore', 'Petrokimia & Oil & Gas', 'Manufaktur Berat'],
    recommendedServices: ['electro-motor', 'high-speed-balancing', 'generator', 'testing-assessment'],
    recommendedArticles: ['rewinding-overhaul-motor-listrik-high-voltage', 'dynamic-balancing-rotor-impeller-shaft-onsite', 'panduan-overhaul-generator-dan-mesin-kapal-marine'],
    faqs: [
      {
        question: 'Apa fasilitas utama di workshop Jakarta Utara?',
        answer:
          'Workshop Jakarta Utara memiliki total area 25.000 m² dengan fasilitas heavy rewinding HV/LV, dynamic balancing 150 ton (20.000 RPM vacuum chamber), VPI insulation chamber, serta high voltage test bench 3.3kV–15kV.',
      },
      {
        question: 'Apakah workshop Jakarta Utara melayani kebutuhan armada maritim?',
        answer:
          'Ya, lokasi di Jakarta Utara mendukung penanganan generator kapal, motor propulsi, bow thruster, dan equipment rotating lain untuk kebutuhan pelabuhan serta offshore.',
      },
      {
        question: 'Apakah unit dari luar Pulau Jawa bisa dikirim ke main workshop ini?',
        answer:
          'Bisa. Banyak proyek pertambangan, migas, dan pembangkit luar Jawa mengirim rotor atau motor HV ke Jakarta Utara ketika membutuhkan fasilitas balancing 150 ton, VPI besar, atau pengujian 3.3kV–15kV.',
      },
      {
        question: 'Standar kerja apa yang digunakan untuk rewinding dan balancing?',
        answer:
          'Pekerjaan mengacu pada standar EASA AR100, IEEE 1068, IEC, serta sistem manajemen mutu ISO 9001:2015, ISO 14001:2015, dan ISO 45001:2018.',
      },
      {
        question: 'Bagaimana prosedur pengiriman equipment atau pengajuan RFQ?',
        answer:
          'Kirimkan foto nameplate, kapasitas kW/kV, dan kronologi kerusakan melalui halaman Request Quotation atau WhatsApp resmi 0851-8300-2070 agar tim engineering dapat menjadwalkan penerimaan unit atau inspeksi.',
      },
    ],
  },
  'jakarta-timur': {
    cityLabel: 'Jakarta Timur',
    addressLocality: 'Jakarta Timur',
    addressRegion: 'DKI Jakarta',
    seoTitle: 'Workshop Bubut & Machining Jakarta Timur - MESINDO TEKNISIA',
    seoDescription:
      'Branch workshop Jakarta Timur melayani industrial machining berat, horizontal lathe 15 meter, vertical lathe 6.7 meter, dan mechanical repair.',
    heroImage: '/images/facility-lathe-real.webp',
    heroImageAlt: 'Fasilitas mesin bubut horizontal panjang untuk shaft industri di workshop Jakarta Timur',
    summary:
      'Branch workshop Jakarta Timur difokuskan pada pengerjaan pemesinan industri (industrial machining) dan perbaikan mekanikal komponen berukuran besar. Fasilitas ini didukung mesin bubut horizontal 15 meter (diameter 2m) dan vertical lathe 6.7 meter (tinggi 8m) untuk restorasi poros, casing, serta komponen presisi.',
    industrialContext: [
      'Banyak fasilitas manufaktur berat, pembangkit listrik, dan pabrik material di kawasan Pulogadung, Cakung, serta koridor timur Jakarta menghadapi keausan poros panjang, rumah bearing oval, atau distorsi casing berukuran raksasa yang tidak mampu ditangani bengkel bubut umum.',
      'Branch Jakarta Timur hadir khusus untuk menjawab kebutuhan machining dimensi ekstra besar tersebut. Dengan dukungan bubut horizontal hingga 15 meter dan vertical lathe 6.7 meter, perbaikan presisi dapat diselesaikan secara terkontrol sebelum komponen dirakit kembali atau dikirim ke workshop Jakarta Utara untuk balancing dinamis.',
    ],
    typicalJobs: [
      {
        title: 'Bubut Horizontal Poros Panjang hingga 15 Meter',
        detail: 'Machining, straightening check, dan restorasi jurnal shaft panjang seperti propeller shaft kapal, poros generator, maupun roll industri dengan kapasitas diameter hingga 2 meter.',
      },
      {
        title: 'Vertical Turning Lathe Diameter 6.7 Meter',
        detail: 'Pemesinan permukaan, boring, dan facing komponen berdiameter besar serta tinggi hingga 8 meter seperti casing turbin, stator frame, ring gear, dan flange berat.',
      },
      {
        title: 'Rekondisi Housing Bearing & Fit Presisi',
        detail: 'Perbaikan dudukan bearing yang aus atau longgar menggunakan metode machining presisi serta koordinasi metal spray apabila diperlukan pengembalian ukuran standar.',
      },
      {
        title: 'Mechanical Repair Terintegrasi',
        detail: 'Perbaikan mekanikal sub-komponen rotating equipment, penyelarasan toleransi assembly, dan serah terima mulus dengan tim rewinding maupun balancing internal.',
      },
    ],
    intakeChecklist: [
      'Gambar teknik (PDF/CAD) atau sketsa dimensi aktual lengkap dengan toleransi diameter dan run-out.',
      'Spesifikasi material benda kerja (carbon steel, stainless steel, alloy, atau cast iron) bila diketahui.',
      'Foto area keausan, retak, atau goresan pada permukaan jurnal, ulir, maupun flange.',
      'Berat kotor komponen serta rencana akses truk/crane saat serah terima di cabang Jakarta Timur.',
    ],
    workflowNotes: [
      { stage: '1. Verifikasi Dimensi & Run-Out', detail: 'Pengukuran awal micrometer, bore gauge, dan dial indicator untuk memetakan tingkat keausan serta eksentrisitas.' },
      { stage: '2. Setup Mesin Berat', detail: 'Pemasangan dan centering benda kerja pada horizontal lathe 15m atau vertical lathe 6.7m sesuai karakteristik komponen.' },
      { stage: '3. Machining & Restorasi', detail: 'Proses pemotongan, facing, boring, atau finishing jurnal dengan pemantauan toleransi ketat di setiap pass.' },
      { stage: '4. Inspeksi Akhir & Dokumentasi', detail: 'Penyusunan laporan dimensi akhir (final inspection report) sebelum komponen dikirim untuk assembly atau uji balancing.' },
    ],
    coverageAreas: ['Jakarta Timur', 'Kawasan Industri Pulogadung', 'Jabodetabek', 'Pengiriman Komponen Lintas Pulau'],
    targetSectors: ['Manufaktur & Processing', 'Pembangkit Listrik', 'Semen & Steel Mill', 'Industri Alat Berat'],
    recommendedServices: ['industrial-machining', 'mechanical-services', 'high-speed-balancing', 'jasa-overhaul-mesin-alat-berat'],
    recommendedArticles: ['jasa-bubut-cnc-presisi-sparepart-mesin-industri', 'machining-insitu-line-boring-flange-facing-lapangan', 'thermal-spray-hvof-coating-restorasi-poros-aus-pabrik'],
    faqs: [
      {
        question: 'Berapa kapasitas mesin bubut di workshop Jakarta Timur?',
        answer:
          'Branch Jakarta Timur dilengkapi horizontal lathe hingga panjang 15 meter (diameter 2m) dan vertical lathe diameter 6.7 meter (tinggi 8m) untuk komponen mekanikal berat.',
      },
      {
        question: 'Apakah tersedia perbaikan mekanikal di luar bubut?',
        answer:
          'Ya, workshop ini melayani mechanical repair komponen industri dan terintegrasi langsung dengan main workshop Jakarta Utara bila unit memerlukan rewinding atau dynamic balancing.',
      },
      {
        question: 'Apakah bisa memperbaiki shaft yang aus tanpa langsung mengganti baru?',
        answer:
          'Keputusan restorasi atau fabrikasi ulang ditentukan setelah pemeriksaan dimensi, kondisi material, dan tingkat keretakan. Tim engineering akan memberi rekomendasi teknis berdasarkan hasil pengukuran aktual.',
      },
      {
        question: 'Apakah komponen selesai dibubut bisa langsung dibalancing?',
        answer:
          'Bisa. Komponen berputar dapat dilanjutkan ke fasilitas dynamic balancing jaringan Mesindo Teknisia agar perakitan di lapangan bebas getaran berlebih.',
      },
      {
        question: 'Bagaimana cara mengajukan penawaran machining komponen?',
        answer:
          'Siapkan gambar teknik atau ukuran dimensi aktual komponen (panjang, diameter, material, dan toleransi), lalu kirim melalui formulir RFQ atau WhatsApp resmi 0851-8300-2070.',
      },
    ],
  },
  bekasi: {
    cityLabel: 'Bekasi',
    addressLocality: 'Bekasi',
    addressRegion: 'Jawa Barat',
    seoTitle: 'Workshop Machining & Balancing Bekasi - MESINDO TEKNISIA',
    seoDescription:
      'Workshop support Bekasi untuk industrial machining, shaft & component balancing, serta mechanical repair pabrik kawasan industri Jawa Barat.',
    heroImage: '/images/facility-milling-real.webp',
    heroImageAlt: 'Area pengerjaan milling dan machining komponen mesin pabrik di workshop Bekasi',
    summary:
      'Workshop Bekasi berperan sebagai simpul dukungan pemesinan dan perbaikan mekanikal bagi pabrik di koridor timur Jabodetabek. Layanan utama mencakup industrial machining support, balancing shaft dan komponen, serta mechanical repair untuk menekan downtime lini produksi.',
    industrialContext: [
      'Koridor industri Bekasi, Cikarang, Cibitung, hingga Karawang merupakan konsentrasi padat pabrik otomotif, komponen presisi, kemasan, makanan dan minuman, serta fasilitas utilitas. Pada operasi 24 jam, keterlambatan perbaikan shaft, pulley, fan blower, atau bearing housing dapat menghentikan satu lini produksi penuh.',
      'Kehadiran workshop support di Bekasi memangkas jarak logistik dan mempercepat koordinasi teknis antara tim maintenance pabrik dengan engineer kami. Bila sebuah motor atau rotor membutuhkan pekerjaan berat seperti VPI Class H atau balancing 150 ton, unit terintegrasi langsung ke main workshop Jakarta Utara.',
    ],
    typicalJobs: [
      {
        title: 'Industrial Machining Support',
        detail: 'Pengerjaan perbaikan poros, sleeve, bushing, keyway, dan dudukan bearing komponen mesin produksi agar kembali ke toleransi kerja yang presisi.',
      },
      {
        title: 'Shaft & Component Balancing',
        detail: 'Penyeimbangan dinamis poros, pulley, impeller blower, dan komponen berputar lainnya guna menurunkan vibrasi berlebih serta memperpanjang umur bearing.',
      },
      {
        title: 'Mechanical Repair Peralatan Pabrik',
        detail: 'Pembongkaran, penggantian komponen aus, pemeriksaan kelurusan shaft, dan perakitan ulang untuk pompa proses, fan industri, maupun unit penggerak.',
      },
      {
        title: 'Integrasi Overhaul Multi-Cabang',
        detail: 'Koordinasi cepat bila unit membutuhkan rewinding HV/LV di Jakarta Utara atau pemesinan dimensi besar di horizontal lathe 15m Jakarta Timur.',
      },
    ],
    intakeChecklist: [
      'Jenis komponen, fungsi di lini produksi, dan target jam/tanggal selesai (shutdown window).',
      'Foto kondisi aktual shaft, housing, coupling, atau impeller beserta catatan ukuran utama.',
      'Riwayat getaran (mm/s), bunyi bearing, atau indikasi panas bila gangguan terdeteksi lewat CBM.',
      'Status apakah unit akan dikirim ke workshop Bekasi atau memerlukan pengecekan tim di plant.',
    ],
    workflowNotes: [
      { stage: '1. Koordinasi & Pengambilan Data', detail: 'Tinjauan foto kerusakan, ukuran komponen, dan urgensi lini produksi sebelum penerimaan di Bekasi.' },
      { stage: '2. Inspeksi Mekanikal', detail: 'Pengecekan run-out, keretakan visual, kelonggaran fit bearing, serta evaluasi keausan permukaan kerja.' },
      { stage: '3. Machining & Balancing', detail: 'Pelaksanaan perbaikan mekanikal, restorasi dimensi, dan balancing shaft/komponen sesuai spesifikasi operasi.' },
      { stage: '4. Verifikasi & Serah Terima', detail: 'Pengecekan akhir dimensi dan penyusunan catatan hasil kerja agar tim maintenance mudah melakukan pemasangan ulang.' },
    ],
    coverageAreas: ['Kota & Kabupaten Bekasi', 'Cikarang & Cibitung', 'Karawang', 'Koridor Industri Jawa Barat Bagian Barat'],
    targetSectors: ['Manufaktur & Processing', 'Otomotif & Komponen', 'Food & Beverage Industri', 'Utilities Pabrik'],
    recommendedServices: ['industrial-machining', 'mechanical-services', 'high-speed-balancing', 'electro-motor'],
    recommendedArticles: ['jasa-bubut-cnc-presisi-sparepart-mesin-industri', 'dynamic-balancing-rotor-impeller-shaft-onsite', 'service-overhaul-gearbox-industri-pabrik-kelapa-sawit'],
    faqs: [
      {
        question: 'Pekerjaan apa saja yang ditangani di workshop Bekasi?',
        answer:
          'Workshop Bekasi menangani industrial machining support, shaft & component balancing, serta mechanical repair untuk kebutuhan mesin dan utilitas pabrik.',
      },
      {
        question: 'Apakah cabang Bekasi melayani kebutuhan pabrik di Cikarang dan Karawang?',
        answer:
          'Ya, lokasi Bekasi menjadi titik akses strategis bagi koridor industri Cikarang, Cibitung, dan Karawang untuk koordinasi pengiriman komponen maupun inspeksi terjadwal.',
      },
      {
        question: 'Bagaimana jika motor atau rotor perlu kapasitas VPI dan balancing 150 ton?',
        answer:
          'Unit berkapasitas besar akan dikoordinasikan langsung dengan main workshop Jakarta Utara sehingga seluruh standar ISO 9001:2015 dan uji tegangan tinggi tetap terpenuhi.',
      },
      {
        question: 'Bisakah pengerjaan dijadwalkan mengikuti waktu shutdown pabrik?',
        answer:
          'Bisa dikoordinasikan. Sertakan jadwal shutdown dan daftar komponen lebih awal agar tim dapat menyiapkan alokasi mesin serta estimasi lead time yang realistis.',
      },
      {
        question: 'Apakah tim bisa melakukan pengecekan awal di pabrik Bekasi?',
        answer:
          'Koordinasi mobilisasi tim lapangan dapat diajukan melalui Request Quotation atau WhatsApp resmi 0851-8300-2070 dengan menyertakan jenis unit dan jadwal shutdown.',
      },
    ],
  },
  sidoarjo: {
    cityLabel: 'Sidoarjo',
    addressLocality: 'Sidoarjo',
    addressRegion: 'Jawa Timur',
    seoTitle: 'Workshop Rewinding & Overhaul Sidoarjo - MESINDO TEKNISIA',
    seoDescription:
      'Service center Jawa Timur & Indonesia Timur di Sidoarjo: rewinding motor & generator, balancing machine 20 ton, dan on-site overhaul.',
    heroImage: '/images/facility-winding-real.webp',
    heroImageAlt: 'Proses rewinding stator motor listrik industri di service center Sidoarjo Jawa Timur',
    summary:
      'Workshop Sidoarjo menjadi service center utama untuk Jawa Timur sekaligus hub penghubung layanan ke wilayah Indonesia Timur. Fasilitas ini dilengkapi layanan motor dan generator rewinding, mesin dynamic balancing 20 ton, serta dukungan on-site overhaul langsung di lokasi pabrik.',
    industrialContext: [
      'Sidoarjo berada tepat di jantung koridor industri Jawa Timur yang terhubung dengan kawasan SIER/Rungkut Surabaya, Berbek, JIIPE Gresik, PIER Pasuruan, hingga Ngoro Mojokerto. Industri semen, petrokimia, manufaktur berat, pengolahan pangan, dan utilitas pelabuhan di area ini membutuhkan respon cepat untuk perbaikan motor maupun generator.',
      'Dengan status sebagai service center Jawa Timur dan Indonesia Timur, cabang Sidoarjo mengurangi kebutuhan pengiriman lintas pulau ke Jakarta untuk pengerjaan rewinding serta dynamic balancing hingga 20 ton. Unit yang terlalu besar untuk dipindahkan tetap bisa ditangani melalui tim on-site overhaul langsung di pabrik.',
    ],
    typicalJobs: [
      {
        title: 'Rewinding Motor Listrik Industri',
        detail: 'Penggulungan ulang stator dan rotor motor industri dengan material isolasi berkualitas, pemeriksaan bearing, serta pengujian tahanan isolasi sebelum serah terima.',
      },
      {
        title: 'Overhaul & Rewinding Generator',
        detail: 'Perawatan menyeluruh generator industri meliputi pembersihan belitan, re-insulasi, pengecekan exciter, dan verifikasi kondisi mekanikal rotor.',
      },
      {
        title: 'Dynamic Balancing Kapasitas 20 Ton',
        detail: 'Balancing rotor motor, generator, fan blower besar, dan impeller proses di mesin balancing 20 ton untuk menjaga vibrasi tetap di batas aman operasi.',
      },
      {
        title: 'On-Site Overhaul Jawa Timur',
        detail: 'Mobilisasi teknisi berpengalaman ke pabrik atau fasilitas proyek di Sidoarjo, Surabaya, Gresik, Pasuruan, dan Mojokerto untuk pekerjaan di tempat.',
      },
    ],
    intakeChecklist: [
      'Foto nameplate motor atau generator (kW/kVA, voltase, RPM, frekuensi, dan merek unit).',
      'Catatan gangguan seperti trip proteksi, isolasi turun, panas bearing, atau kenaikan vibrasi.',
      'Lokasi pasti plant (Sidoarjo, Surabaya, Gresik, Pasuruan, Mojokerto, atau luar pulau) dan aturan akses HSE.',
      'Pilihan pengerjaan apakah unit dikirim ke workshop Sidoarjo atau membutuhkan tim on-site overhaul.',
    ],
    workflowNotes: [
      { stage: '1. Asesmen Teknis & Intake', detail: 'Tinjauan data nameplate, kondisi elektrikal awal, dan dokumentasi komponen saat unit tiba di Sidoarjo atau saat inspeksi site.' },
      { stage: '2. Dismantling & Pengukuran', detail: 'Pembongkaran unit untuk memeriksa kerusakan gulungan, inti stator, dudukan bearing, serta kelurusan shaft.' },
      { stage: '3. Rewinding / Balancing 20 Ton', detail: 'Pengerjaan ulang belitan, pengeringan terkontrol, dan dynamic balancing rotor hingga mencapai toleransi vibrasi standar.' },
      { stage: '4. Pengujian & Laporan Kerja', detail: 'Uji kelistrikan akhir, dokumentasi foto pengerjaan, dan koordinasi pengiriman balik atau commissioning di pabrik.' },
    ],
    coverageAreas: ['Sidoarjo', 'Surabaya & Gresik', 'Pasuruan & Mojokerto', 'Jawa Timur & Indonesia Timur'],
    targetSectors: ['Manufaktur Jawa Timur', 'Pembangkit Listrik', 'Maritim & Pelabuhan', 'Pengolahan Makanan & Kimia'],
    recommendedServices: ['electro-motor', 'generator', 'high-speed-balancing', 'transformer'],
    recommendedArticles: ['rewinding-overhaul-motor-listrik-high-voltage', 'dynamic-balancing-rotor-impeller-shaft-onsite', 'jual-trafo-baru-rekondisi-panel-cubicle-service-genset'],
    faqs: [
      {
        question: 'Berapa kapasitas mesin balancing di workshop Sidoarjo?',
        answer:
          'Workshop Sidoarjo dilengkapi balancing machine berkapasitas hingga 20 ton untuk kebutuhan rotor motor, fan, impeller blower, dan generator industri.',
      },
      {
        question: 'Apakah workshop Sidoarjo melayani pengerjaan on-site di Surabaya dan Gresik?',
        answer:
          'Ya, sebagai service center Jawa Timur dan Indonesia Timur, tim kami melayani on-site overhaul untuk unit yang sulit dipindahkan dari pabrik atau fasilitas proyek.',
      },
      {
        question: 'Kawasan industri mana saja yang rutin terhubung dengan cabang Sidoarjo?',
        answer:
          'Cabang ini melayani koridor Sidoarjo, Surabaya, Gresik, Pasuruan, dan Mojokerto serta menjadi simpul pengiriman bagi pelanggan dari kawasan Indonesia Timur.',
      },
      {
        question: 'Bagaimana bila rotor melebihi kapasitas 20 ton?',
        answer:
          'Pekerjaan di atas 20 ton akan dikoordinasikan ke main workshop Jakarta Utara yang memiliki fasilitas dynamic balancing hingga 150 ton.',
      },
      {
        question: 'Bagaimana cara meminta jadwal inspeksi atau penawaran resmi?',
        answer:
          'Hubungi tim melalui WhatsApp resmi 0851-8300-2070 atau formulir RFQ dengan menyertakan foto nameplate dan kondisi operasional unit saat ini.',
      },
    ],
  },
  purwakarta: {
    cityLabel: 'Purwakarta',
    addressLocality: 'Purwakarta',
    addressRegion: 'Jawa Barat',
    seoTitle: 'Workshop Overhaul & Repair Purwakarta - MESINDO TEKNISIA',
    seoDescription:
      'Workshop 3.000 m² di Purwakarta (est. 2002): repair pompa, turbocharger, valve, industrial machining, dan overhaul motor industri.',
    heroImage: '/images/service-mechanical.webp',
    heroImageAlt: 'Layanan repair pompa, turbocharger, valve, dan overhaul motor di workshop Purwakarta',
    summary:
      'Berdiri sejak 2002 di atas area seluas 3.000 m², workshop Purwakarta melayani dukungan perawatan menyeluruh bagi pabrik manufaktur di Jawa Barat. Kapabilitasnya mencakup perbaikan pompa, turbocharger, valve, industrial machining, serta overhaul motor listrik industri.',
    industrialContext: [
      'Beroperasi lebih dari dua dekade sejak 2002, workshop Purwakarta memahami karakteristik kebutuhan pemeliharaan pabrik tekstil, serat sintetis, petrokimia, dan manufaktur besar di koridor Purwakarta, Cikampek, Subang, hingga Karawang. Pada industri proses kontinu, keandalan pompa sirkulasi, valve kendali, turbocharger, dan motor penggerak sangat menentukan kestabilan produksi.',
      'Luas area 3.000 m² memungkinkan pemisahan jalur kerja mekanikal, pemesinan, serta overhaul motor industri sehingga pengerjaan terjadwal maupun kebutuhan mendadak dapat ditangani secara terorganisir tanpa mengganggu alur inspeksi kualitas.',
    ],
    typicalJobs: [
      {
        title: 'Repair Pompa Industri & Seal',
        detail: 'Pembongkaran, pemeriksaan impeller, penggantian wearing ring serta mechanical seal, dan perakitan ulang untuk pompa proses maupun utilitas pabrik.',
      },
      {
        title: 'Overhaul Turbocharger & Valve',
        detail: 'Pembersihan, inspeksi keausan komponen presisi, rekondisi dudukan valve, dan penyetelan ulang agar efisiensi serta keamanan aliran terjaga.',
      },
      {
        title: 'Industrial Machining Komponen Pabrik',
        detail: 'Pembuatan ulang dan restorasi dimensi poros, bushing, coupling, dan housing bearing sesuai kebutuhan mesin produksi di Jawa Barat.',
      },
      {
        title: 'Overhaul Motor Listrik Industri',
        detail: 'Inspeksi gulungan, pembersihan, pengeringan, penggantian bearing, serta pengujian kelistrikan untuk menjaga performa motor penggerak utama.',
      },
    ],
    intakeChecklist: [
      'Jenis equipment (pompa, turbocharger, valve, atau motor) beserta foto nameplate lengkap.',
      'Data fluida atau kondisi operasi (suhu, tekanan, dan jam kerja) khusus untuk pompa dan valve.',
      'Daftar gejala kerusakan atau temuan inspeksi internal tim maintenance pabrik.',
      'Target jadwal pengembalian unit dan kebutuhan dokumen laporan pengerjaan.',
    ],
    workflowNotes: [
      { stage: '1. Pendaftaran & Tagging Unit', detail: 'Pendataan nameplate, kondisi fisik awal, dan pemberian label unit saat masuk area kerja 3.000 m² Purwakarta.' },
      { stage: '2. Dismantling & Evaluasi Aus', detail: 'Pengukuran celah, pemeriksaan impeler/valve/shaft, dan penyusunan daftar rekomendasi perbaikan atau penggantian part.' },
      { stage: '3. Repair & Machining', detail: 'Pengerjaan rekondisi mekanikal, pemesinan presisi, atau overhaul motor listrik sesuai ruang lingkup yang disetujui.' },
      { stage: '4. Uji Akhir & Pengiriman', detail: 'Verifikasi hasil perakitan, dokumentasi foto sebelum-sesudah, serta penjadwalan pengantaran kembali ke pabrik.' },
    ],
    coverageAreas: ['Purwakarta', 'Subang & Cikampek', 'Karawang', 'Bandung & Jawa Barat Tengah'],
    targetSectors: ['Manufaktur & Processing', 'Tekstil & Serat Sintetis', 'Petrokimia & Utilities', 'Power Generation'],
    recommendedServices: ['mechanical-services', 'industrial-machining', 'electro-motor', 'coil-manufacturing'],
    recommendedArticles: ['service-overhaul-gearbox-industri-pabrik-kelapa-sawit', 'jasa-bubut-cnc-presisi-sparepart-mesin-industri', 'desain-fabrikasi-tangki-pressure-vessel-asme-industri-kimia'],
    faqs: [
      {
        question: 'Sejak kapan workshop Purwakarta beroperasi dan berapa luasnya?',
        answer:
          'Workshop Purwakarta beroperasi sejak tahun 2002 dengan luas area 3.000 m² untuk mendukung kebutuhan perawatan pabrik manufaktur dan industri proses.',
      },
      {
        question: 'Equipment apa saja yang bisa ditangani di Purwakarta?',
        answer:
          'Layanan mencakup repair pompa, turbocharger, valve, pemesinan industri (industrial machining), serta overhaul motor listrik industri.',
      },
      {
        question: 'Apakah cabang Purwakarta menerima unit dari Subang, Cikampek, dan Bandung?',
        answer:
          'Ya, lokasi Purwakarta strategis untuk menjangkau pabrik di koridor Cikampek, Subang, Karawang, dan Jawa Barat bagian tengah.',
      },
      {
        question: 'Bagaimana bila motor membutuhkan fasilitas VPI atau uji tegangan tinggi 15kV?',
        answer:
          'Unit tersebut akan diteruskan secara terkoordinasi ke main workshop Jakarta Utara agar pengujian dan isolasi memenuhi standar penuh.',
      },
      {
        question: 'Apakah bisa mengajukan kontrak perawatan atau RFQ berkala?',
        answer:
          'Bisa. Kirimkan daftar equipment dan jadwal preventive maintenance Anda melalui email sales@mesindoteknisia.com atau WhatsApp resmi 0851-8300-2070.',
      },
    ],
  },
  demak: {
    cityLabel: 'Demak',
    addressLocality: 'Demak',
    addressRegion: 'Jawa Tengah',
    seoTitle: 'Workshop Rewinding & Trafo Demak Jateng - MESINDO TEKNISIA',
    seoDescription:
      'Workshop Demak melayani rewinding & overhaul motor listrik Jawa Tengah, dynamic balancing, serta transformer maintenance untuk industri.',
    heroImage: '/images/service-transformer.webp',
    heroImageAlt: 'Perawatan transformator dan rewinding motor listrik industri di workshop Demak Jawa Tengah',
    summary:
      'Workshop Demak hadir sebagai basis layanan kelistrikan dan rotating equipment untuk kawasan industri Jawa Tengah dan sekitarnya. Ruang lingkup pengerjaan meliputi rewinding dan overhaul motor industri, dynamic balancing, serta perawatan transformator daya maupun distribusi.',
    industrialContext: [
      'Pertumbuhan kawasan industri di koridor Semarang, Demak, Sayung, Kendal, Kudus, hingga Jepara meningkatkan kebutuhan layanan perawatan motor listrik dan transformator yang responsif tanpa harus mengirim semua unit ke Jakarta atau Jawa Timur.',
      'Melalui workshop Demak, pabrik manufaktur, tekstil, pengolahan makanan, dan fasilitas utilitas di Jawa Tengah memperoleh satu titik koordinasi untuk rewinding, dynamic balancing, dan transformer maintenance dengan dukungan standar teknis dari kantor pusat.',
    ],
    typicalJobs: [
      {
        title: 'Rewinding & Overhaul Motor Jawa Tengah',
        detail: 'Penggulungan ulang belitan, pembersihan stator/rotor, penggantian bearing, dan pengecekan kelistrikan agar motor kembali beroperasi andal.',
      },
      {
        title: 'Transformer Maintenance',
        detail: 'Perawatan rutin maupun korektif transformator distribusi dan daya guna menjaga kondisi isolasi, koneksi terminal, serta keandalan pasokan listrik pabrik.',
      },
      {
        title: 'Dynamic Balancing Komponen Berputar',
        detail: 'Penyeimbangan impeller blower, fan industri, dan rotor motor untuk menurunkan getaran mekanis serta mencegah kerusakan dini pada bearing.',
      },
      {
        title: 'Koordinasi Dukungan Lintas Cabang',
        detail: 'Integrasi teknis ke workshop Sidoarjo atau Jakarta Utara untuk kebutuhan pengujian tegangan tinggi khusus maupun balancing kapasitas ekstra besar.',
      },
    ],
    intakeChecklist: [
      'Foto nameplate motor listrik atau transformator (kVA/kW, voltase primer-sekunder, vector group/RPM).',
      'Laporan uji awal seperti meg-ohm, kebocoran oli trafo, atau gejala trip saat beban masuk.',
      'Lokasi pabrik di Jawa Tengah beserta ketersediaan alat angkat saat proses pickup unit.',
      'Target waktu pengerjaan agar selaras dengan agenda shutdown atau ketersediaan unit cadangan.',
    ],
    workflowNotes: [
      { stage: '1. Verifikasi Data Nameplate', detail: 'Analisis spesifikasi unit motor atau trafo untuk menentukan kebutuhan material dan ruang lingkup pemeriksaan.' },
      { stage: '2. Inspeksi Kelistrikan & Fisik', detail: 'Pemeriksaan kondisi isolasi, sambungan internal, komponen mekanikal, dan indikasi panas berlebih.' },
      { stage: '3. Rewinding / Maintenance', detail: 'Pelaksanaan perbaikan belitan, perawatan trafo, atau balancing sesuai persetujuan teknis tertulis.' },
      { stage: '4. Uji Akhir & Serah Terima', detail: 'Pengujian pasca-perbaikan dan dokumentasi hasil kerja sebelum unit kembali dioperasikan di pabrik.' },
    ],
    coverageAreas: ['Demak', 'Semarang & Kendal', 'Kudus & Jepara', 'Koridor Industri Jawa Tengah'],
    targetSectors: ['Manufaktur Jawa Tengah', 'Pembangkit Listrik', 'Industri Tekstil & Pengolahan', 'Fasilitas Utilitas'],
    recommendedServices: ['electro-motor', 'transformer', 'high-speed-balancing', 'pengadaan-trafo-panel-cubicle-jointing'],
    recommendedArticles: ['rewinding-overhaul-motor-listrik-high-voltage', 'jual-trafo-baru-rekondisi-panel-cubicle-service-genset', 'dynamic-balancing-rotor-impeller-shaft-onsite'],
    faqs: [
      {
        question: 'Apa layanan unggulan workshop Demak untuk wilayah Jawa Tengah?',
        answer:
          'Workshop Demak fokus pada rewinding dan overhaul motor listrik, dynamic balancing komponen berputar, serta transformer maintenance untuk pabrik dan utilitas.',
      },
      {
        question: 'Apakah workshop Demak melayani penanganan transformator industri?',
        answer:
          'Ya, perawatan transformator termasuk bagian dari kapabilitas resmi cabang Demak, didukung standar pengujian kelistrikan IEC dan IEEE dari jaringan Mesindo Teknisia.',
      },
      {
        question: 'Apakah lokasi Demak juga menjangkau kawasan industri Semarang dan Kendal?',
        answer:
          'Ya, cabang Demak berada pada koridor strategis Jawa Tengah yang melayani Semarang, Kendal, Kudus, Jepara, dan wilayah sekitarnya.',
      },
      {
        question: 'Bagaimana bila proyek membutuhkan pengujian lanjutan seperti EL CID atau PD test?',
        answer:
          'Tim pengujian diagnostik pusat dapat dimobilisasi ke lokasi pabrik Anda di Jawa Tengah sesuai jadwal inspeksi yang disepakati.',
      },
      {
        question: 'Bagaimana cara mendapatkan estimasi waktu kerja untuk area Jawa Tengah?',
        answer:
          'Kirimkan foto nameplate motor atau trafo beserta detail gejala gangguan melalui formulir RFQ atau WhatsApp resmi 0851-8300-2070.',
      },
    ],
  },
  pekanbaru: {
    cityLabel: 'Pekanbaru',
    addressLocality: 'Pekanbaru',
    addressRegion: 'Riau',
    seoTitle: 'Workshop Oil & Gas Industri Pekanbaru - MESINDO TEKNISIA',
    seoDescription:
      'Workshop Pekanbaru mendukung oil & gas upstream/downstream, maintenance peralatan petrokimia, field assessment, dan laser alignment.',
    heroImage: '/images/project-petrochem.webp',
    heroImageAlt: 'Dukungan engineering dan assessment peralatan industri oil and gas di wilayah Pekanbaru Riau',
    summary:
      'Workshop Pekanbaru melayani sektor energi, migas, dan petrokimia di wilayah Riau dan Sumatera bagian tengah. Layanan difokuskan pada dukungan oil & gas upstream/downstream, perawatan peralatan petrokimia, serta on-site field assessment dan laser alignment di lokasi operasional.',
    industrialContext: [
      'Wilayah Riau — meliputi Pekanbaru, Duri, Dumai, hingga sentra pengolahan kelapa sawit dan petrokimia di sekitarnya — menuntut standar keselamatan kerja tinggi serta kecepatan diagnostik lapangan. Downtime pompa injeksi, kompresor, atau motor proses pada fasilitas oil & gas berdampak besar terhadap kontinuitas operasi.',
      'Cabang Pekanbaru memprioritaskan kapabilitas on-site field assessment dan laser alignment sehingga akar masalah vibrasi maupun ketidaklurusan poros dapat diidentifikasi langsung di site. Pekerjaan overhaul berat yang memerlukan fasilitas workshop besar tetap terhubung penuh dengan jaringan nasional Mesindo Teknisia.',
    ],
    typicalJobs: [
      {
        title: 'Dukungan Oil & Gas Upstream / Downstream',
        detail: 'Koordinasi inspeksi, perawatan, dan perbaikan rotating equipment untuk fasilitas produksi, pemrosesan, maupun utilitas energi di wilayah Riau.',
      },
      {
        title: 'Maintenance Peralatan Petrokimia',
        detail: 'Pemeliharaan motor industri, pompa proses, serta komponen mekanikal yang bekerja pada lingkungan operasi kontinu dan beban berat.',
      },
      {
        title: 'On-Site Field Assessment',
        detail: 'Pemeriksaan kondisi teknis langsung di lapangan untuk membantu tim reliability menentukan prioritas perbaikan maupun jadwal overhaul.',
      },
      {
        title: 'Laser Alignment Presisi',
        detail: 'Penyelarasan poros motor-pompa atau gearbox menggunakan perangkat laser alignment guna menekan vibrasi, keausan coupling, dan beban bearing.',
      },
    ],
    intakeChecklist: [
      'Lokasi site (Pekanbaru, Duri, Dumai, atau area lain di Riau) serta persyaratan perizinan HSE.',
      'Jenis equipment, foto nameplate, dan data kondisi operasi aktual (beban, suhu, vibrasi).',
      'Ketersediaan jadwal shutdown atau jendela kerja aman untuk tindakan field assessment.',
      'PIC teknis di lapangan untuk memudahkan koordinasi saat mobilisasi tim.',
    ],
    workflowNotes: [
      { stage: '1. Koordinasi Lingkup & HSE', detail: 'Penyelarasan data equipment, rencana inspeksi, dan persyaratan keselamatan kerja sebelum tim bergerak ke site.' },
      { stage: '2. Field Assessment & Pengukuran', detail: 'Pemeriksaan kondisi fisik, kelistrikan, serta pengukuran kelurusan poros di lokasi operasional pelanggan.' },
      { stage: '3. Laser Alignment / Maintenance', detail: 'Koreksi alignment dan tindak lanjut perbaikan sesuai temuan aktual maupun batas toleransi pabrik.' },
      { stage: '4. Rekomendasi & Laporan Teknis', detail: 'Penyampaian laporan hasil pemeriksaan serta rekomendasi tindak lanjut bila unit perlu overhaul di workshop.' },
    ],
    coverageAreas: ['Pekanbaru', 'Duri & Dumai', 'Riau', 'Koridor Industri Sumatera Bagian Tengah'],
    targetSectors: ['Oil & Gas (Upstream & Downstream)', 'Petrokimia & Chemical', 'Pembangkit Listrik', 'Perkebunan & Kelapa Sawit'],
    recommendedServices: ['testing-assessment', 'mechanical-services', 'electro-motor', 'service-pengadaan-genset'],
    recommendedArticles: ['service-overhaul-gearbox-industri-pabrik-kelapa-sawit', 'dynamic-balancing-rotor-impeller-shaft-onsite', 'rewinding-overhaul-motor-listrik-high-voltage'],
    faqs: [
      {
        question: 'Sektor industri apa yang dilayani workshop Pekanbaru?',
        answer:
          'Workshop Pekanbaru mendukung fasilitas oil & gas upstream/downstream, pabrik petrokimia, serta industri pengolahan besar di wilayah Riau dan sekitarnya.',
      },
      {
        question: 'Apakah tersedia layanan on-site seperti laser alignment?',
        answer:
          'Ya, tim lapangan Pekanbaru menyediakan on-site field assessment dan laser alignment untuk menjaga presisi poros mesin serta mencegah getaran berlebih.',
      },
      {
        question: 'Apakah tim melayani wilayah Duri dan Dumai?',
        answer:
          'Ya, mobilisasi tim lapangan dapat dikoordinasikan untuk site industri di koridor Duri, Dumai, dan area lain di Provinsi Riau.',
      },
      {
        question: 'Bagaimana bila hasil inspeksi menunjukkan perlunya rewinding motor HV?',
        answer:
          'Tim akan menyusun laporan teknis dan mengoordinasikan pengiriman unit ke main workshop Jakarta Utara atau cabang terdekat sesuai kapasitas motor.',
      },
      {
        question: 'Bagaimana mengajukan permintaan survei teknis di site?',
        answer:
          'Sampaikan lokasi plant, jenis equipment, dan jadwal akses keselamatan (HSE) melalui halaman Request Quotation atau WhatsApp resmi 0851-8300-2070.',
      },
    ],
  },
  'sumatera-selatan': {
    cityLabel: 'Sumatera Selatan (OKI)',
    addressLocality: 'Ogan Komering Ilir',
    addressRegion: 'Sumatera Selatan',
    seoTitle: 'Workshop Rotating Equipment OKI Sumsel - MESINDO TEKNISIA',
    seoDescription:
      'Workshop Sumatera Selatan (OKI) melayani industri pulp & paper, overhaul heavy rotating equipment, dan dukungan on-site engineering.',
    heroImage: '/images/service-generator.webp',
    heroImageAlt: 'Overhaul heavy rotating equipment untuk industri pulp and paper di Sumatera Selatan',
    summary:
      'Berlokasi di Ogan Komering Ilir (OKI), workshop Sumatera Selatan didedikasikan untuk mendukung keandalan operasional industri proses berat termasuk sektor pulp & paper. Fokus utamanya adalah overhaul heavy rotating equipment dan on-site engineering support terintegrasi.',
    industrialContext: [
      'Sumatera Selatan — khususnya kawasan Ogan Komering Ilir (OKI) serta koridor Palembang dan Muara Enim — memiliki fasilitas industri proses skala besar seperti pulp & paper, pembangkit listrik, dan pengolahan hasil tambang. Peralatan berputar berbeban berat di pabrik ini membutuhkan perawatan terencana selama jendela shutdown.',
      'Kehadiran workshop OKI mendekatkan dukungan engineering langsung ke jantung kawasan operasional sehingga koordinasi overhaul, inspeksi lapangan, dan penanganan gangguan rotating equipment berjalan lebih cepat dan terarah.',
    ],
    typicalJobs: [
      {
        title: 'Pulp & Paper Industrial Service',
        detail: 'Dukungan pemeliharaan motor penggerak, pompa proses, fan, serta peralatan berputar kritis pada lini produksi pulp dan kertas.',
      },
      {
        title: 'Overhaul Heavy Rotating Equipment',
        detail: 'Pembongkaran, pemeriksaan menyeluruh komponen mekanikal dan elektrikal, penggantian bagian aus, serta perakitan ulang sesuai toleransi teknis.',
      },
      {
        title: 'On-Site Engineering Support',
        detail: 'Pendampingan tim engineer langsung di lokasi pabrik selama pemeliharaan rutin, troubleshooting darurat, maupun periode shutdown.',
      },
      {
        title: 'Koordinasi Fasilitas Berat Pusat',
        detail: 'Jalur eskalasi ke workshop Jakarta Utara untuk pekerjaan berkapasitas besar seperti VPI chamber atau dynamic balancing 150 ton.',
      },
    ],
    intakeChecklist: [
      'Jenis heavy rotating equipment dan kapasitas kerja (kW/MW, RPM, atau spesifikasi beban).',
      'Jadwal shutdown pabrik atau target tanggal mobilisasi tim engineering on-site.',
      'Dokumen atau foto kondisi terakhir komponen sebelum pembongkaran dilakukan.',
      'Prosedur keselamatan kerja (HSE) dan akses logistik menuju area plant di OKI atau Sumatera Selatan.',
    ],
    workflowNotes: [
      { stage: '1. Perencanaan Scope Shutdown', detail: 'Penyusunan daftar unit prioritas, kebutuhan tenaga kerja, dan alat uji bersama tim maintenance pabrik.' },
      { stage: '2. Inspeksi & Pembongkaran', detail: 'Pemeriksaan visual, kelistrikan, serta pengukuran mekanikal saat jendela shutdown dimulai.' },
      { stage: '3. Overhaul & Koreksi Teknis', detail: 'Pelaksanaan perbaikan komponen, pembersihan, penggantian part aus, dan koordinasi pekerjaan khusus bila diperlukan.' },
      { stage: '4. Uji Fungsi & Handover', detail: 'Verifikasi kesiapan unit sebelum start-up pabrik beserta penyerahan dokumentasi hasil pekerjaan.' },
    ],
    coverageAreas: ['Ogan Komering Ilir (OKI)', 'Palembang & Muara Enim', 'Sumatera Selatan', 'Industri Sumatera Bagian Selatan'],
    targetSectors: ['Pulp & Paper', 'Power Generation', 'Petrokimia & Pertambangan', 'Manufaktur Berat'],
    recommendedServices: ['generator', 'electro-motor', 'mechanical-services', 'high-speed-balancing'],
    recommendedArticles: ['rewinding-overhaul-motor-listrik-high-voltage', 'service-overhaul-gearbox-industri-pabrik-kelapa-sawit', 'machining-insitu-line-boring-flange-facing-lapangan'],
    faqs: [
      {
        question: 'Apa fokus layanan workshop di Ogan Komering Ilir (OKI)?',
        answer:
          'Cabang OKI melayani pulp & paper industrial service, overhaul heavy rotating equipment, serta dukungan engineering on-site untuk fasilitas industri di Sumatera Selatan.',
      },
      {
        question: 'Apakah workshop OKI terhubung dengan fasilitas berat di Jakarta?',
        answer:
          'Ya, pekerjaan yang membutuhkan kapasitas khusus seperti VPI chamber besar atau high-speed balancing 150 ton dikoordinasikan langsung dengan main workshop Jakarta Utara.',
      },
      {
        question: 'Bisakah tim dijadwalkan khusus untuk periode shutdown tahunan?',
        answer:
          'Bisa. Pengajuan data equipment lebih awal membantu kami menyusun rencana tenaga kerja, peralatan, dan alur pemeriksaan selama jendela shutdown.',
      },
      {
        question: 'Apakah melayani industri di luar OKI seperti Palembang dan Muara Enim?',
        answer:
          'Ya, dukungan on-site engineering dapat dikoordinasikan untuk kawasan industri lain di Sumatera Selatan sesuai ruang lingkup proyek.',
      },
      {
        question: 'Bagaimana alur koordinasi untuk kebutuhan overhaul shutdown?',
        answer:
          'Kirimkan jadwal shutdown dan spesifikasi nameplate equipment via formulir RFQ atau WhatsApp resmi 0851-8300-2070 agar tim dapat menyiapkan ruang lingkup teknis.',
      },
    ],
  },
  makassar: {
    cityLabel: 'Makassar / Maros',
    addressLocality: 'Makassar',
    addressRegion: 'Sulawesi Selatan',
    seoTitle: 'Workshop Motor & Generator Makassar Maros - MESINDO TEKNISIA',
    seoDescription:
      'Hub Indonesia Timur 5.000 m² (est. 2024) di Makassar/Maros: repair traction motor, generator, serta dynamic balancing 5 ton & 20 ton.',
    heroImage: '/images/facility-testbench-real.webp',
    heroImageAlt: 'Area servis traction motor dan generator hub Sulawesi di workshop Makassar Maros',
    summary:
      'Berdiri sejak 2024 dengan luas 5.000 m², workshop Makassar / Maros berfungsi sebagai hub layanan utama untuk Sulawesi dan kawasan Indonesia Timur. Fasilitas ini melayani repair traction motor dan generator serta dilengkapi mesin dynamic balancing berkapasitas 5 ton dan 20 ton.',
    industrialContext: [
      'Selama ini banyak operator pembangkit, industri semen, smelter, pelabuhan, serta sektor perkeretaapian/traksi di Sulawesi dan Indonesia Timur harus mengirim motor berat ke Pulau Jawa sehingga menambah biaya serta waktu tunggu pengiriman. Workshop Makassar / Maros seluas 5.000 m² (est. 2024) dibangun khusus untuk memangkas hambatan tersebut.',
      'Dengan tersedianya dua mesin dynamic balancing (5 ton dan 20 ton) serta kapabilitas repair traction motor dan generator, hub ini mempercepat siklus perbaikan regional sekaligus tetap terhubung dengan dukungan pengujian lanjutan di main workshop Jakarta Utara.',
    ],
    typicalJobs: [
      {
        title: 'Repair Traction Motor & Penggerak Berat',
        detail: 'Pemeriksaan menyeluruh, pembersihan, re-insulasi, dan overhaul traction motor untuk kebutuhan operasional berat serta transportasi.',
      },
      {
        title: 'Overhaul & Repair Generator',
        detail: 'Perawatan stator, rotor, sistem eksitasi, dan komponen mekanikal generator untuk pembangkit industri, pelabuhan, maupun site terpencil.',
      },
      {
        title: 'Dynamic Balancing 5 Ton & 20 Ton',
        detail: 'Dua opsi mesin balancing (5 ton dan 20 ton) untuk mengakomodasi rotor kecil, blower menengah, hingga rotor generator berat secara efisien.',
      },
      {
        title: 'Hub Logistik Perbaikan Indonesia Timur',
        detail: 'Titik penerimaan dan inspeksi teknis awal bagi kiriman unit industri maupun maritim dari Sulawesi, Kalimantan Timur bagian selatan, dan kawasan timur.',
      },
    ],
    intakeChecklist: [
      'Foto nameplate traction motor, generator, atau rotor beserta data berat total untuk penentuan mesin balancing.',
      'Pelabuhan atau kota asal pengiriman unit bila dikirim dari luar Makassar dan Maros.',
      'Ringkasan gangguan teknis atau hasil pengukuran tahanan isolasi/vibrasi sebelumnya.',
      'Kebutuhan koordinasi pengiriman balik atau rencana inspeksi bersama sebelum serah terima.',
    ],
    workflowNotes: [
      { stage: '1. Intake & Verifikasi Berat', detail: 'Pencatatan spesifikasi unit serta pengecekan kapasitas angkat dan pemilihan mesin balancing 5 ton atau 20 ton.' },
      { stage: '2. Dismantling & Diagnosa', detail: 'Pembongkaran dan inspeksi kelistrikan maupun mekanikal guna menentukan kebutuhan perbaikan inti.' },
      { stage: '3. Repair & Balancing', detail: 'Pelaksanaan perbaikan traction motor atau generator serta proses dynamic balancing hingga batas toleransi aman.' },
      { stage: '4. Uji Akhir & Pengiriman', detail: 'Pemeriksaan pasca-perbaikan, pelaporan teknis lengkap, dan penjadwalan dispatch kembali ke lokasi operasional.' },
    ],
    coverageAreas: ['Makassar & Maros', 'Sulawesi Selatan', 'Koridor Sulawesi', 'Indonesia Timur'],
    targetSectors: ['Railway & Traction', 'Power Generation', 'Maritim & Pelabuhan', 'Tambang & Smelter'],
    recommendedServices: ['electro-motor', 'generator', 'high-speed-balancing', 'overhaul-generator-kapal'],
    recommendedArticles: ['rewinding-overhaul-motor-listrik-high-voltage', 'dynamic-balancing-rotor-impeller-shaft-onsite', 'panduan-overhaul-generator-dan-mesin-kapal-marine'],
    faqs: [
      {
        question: 'Apa keunggulan fasilitas di workshop Makassar / Maros?',
        answer:
          'Workshop ini seluas 5.000 m² (est. 2024) yang menjadi hub Sulawesi dan Indonesia Timur untuk repair traction motor, generator, serta dynamic balancing 5 ton dan 20 ton.',
      },
      {
        question: 'Apakah melayani kebutuhan generator dan motor dari luar Sulawesi Selatan?',
        answer:
          'Ya, sebagai hub Indonesia Timur, cabang Makassar / Maros mempermudah logistik pengiriman unit industri dan maritim lintas provinsi.',
      },
      {
        question: 'Mengapa tersedia dua mesin balancing (5 ton dan 20 ton)?',
        answer:
          'Pembagian kapasitas 5 ton dan 20 ton menjaga akurasi serta efisiensi waktu pengerjaan baik untuk rotor berukuran menengah maupun rotor generator berat.',
      },
      {
        question: 'Bagaimana bila unit memerlukan balancing di atas 20 ton?',
        answer:
          'Tim akan membantu koordinasi teknis dan pengiriman ke main workshop Jakarta Utara yang memiliki fasilitas dynamic balancing hingga 150 ton.',
      },
      {
        question: 'Bagaimana cara meminta penawaran teknis dari cabang Makassar?',
        answer:
          'Ajukan data nameplate dan kebutuhan layanan melalui halaman Request Quotation atau WhatsApp resmi 0851-8300-2070.',
      },
    ],
  },
  timika: {
    cityLabel: 'Timika',
    addressLocality: 'Timika',
    addressRegion: 'Papua Tengah',
    seoTitle: 'Workshop Mining & Motor HV Timika Papua - MESINDO TEKNISIA',
    seoDescription:
      'Workshop Timika Papua Tengah mendukung pertambangan & industri berat: overhaul high voltage motor, inspeksi on-site, dan vibration analysis.',
    heroImage: '/images/project-power-plant.webp',
    heroImageAlt: 'Dukungan overhaul high voltage motor dan analisis vibrasi pertambangan di Timika Papua',
    summary:
      'Workshop Timika hadir di Papua Tengah untuk memberikan dukungan teknis jarak dekat bagi industri pertambangan dan operasi berat. Layanan utamanya mencakup overhaul motor listrik tegangan tinggi (high voltage motor), inspeksi on-site, serta vibration analysis preventif maupun korektif.',
    industrialContext: [
      'Operasi pertambangan dan pembangkit energi di wilayah Timika serta Kabupaten Mimika berjalan pada kondisi beban berat dengan tantangan logistik geografis yang tinggi. Mengirim motor tegangan tinggi keluar Papua untuk setiap gangguan kecil tidak efisien dari sisi waktu maupun biaya downtime.',
      'Dengan adanya workshop Timika, tim site mendapatkan akses langsung ke layanan overhaul high voltage motor, inspeksi on-site terjadwal, serta vibration analysis untuk mendeteksi ketidakseimbangan, misalignment, dan gejala kerusakan bearing sebelum menyebabkan kegagalan mendadak.',
    ],
    typicalJobs: [
      {
        title: 'Mining & Heavy Industry Support',
        detail: 'Dukungan pemeliharaan kelistrikan dan rotating equipment yang bekerja pada beban berat serta jam operasi tinggi di lingkungan pertambangan.',
      },
      {
        title: 'Overhaul High Voltage Motor',
        detail: 'Pembongkaran, pembersihan, inspeksi sistem isolasi, penggantian bearing, dan perawatan menyeluruh motor tegangan tinggi operasional site.',
      },
      {
        title: 'On-Site Inspection Terjadwal',
        detail: 'Pemeriksaan visual, elektrikal, dan mekanikal langsung di area plant atau fasilitas pendukung tanpa harus selalu memindahkan unit.',
      },
      {
        title: 'Vibration Analysis',
        detail: 'Pengukuran dan analisis spektrum vibrasi untuk mengidentifikasi unbalance, misalignment, looseness, atau keausan bearing sejak dini.',
      },
    ],
    intakeChecklist: [
      'Foto nameplate high voltage motor (kW, kV, RPM, IP rating, dan merek pabrikan).',
      'Lokasi site di wilayah Timika/Mimika serta persyaratan induksi maupun izin kerja HSE.',
      'Riwayat temuan vibrasi, suhu bearing, atau hasil pengujian isolasi terakhir.',
      'Jadwal shutdown atau jendela waktu terbaik untuk inspeksi on-site maupun penerimaan unit.',
    ],
    workflowNotes: [
      { stage: '1. Briefing Teknis & Izin Site', detail: 'Peninjauan data equipment dan kelengkapan prosedur keselamatan sebelum tim melakukan inspeksi atau pengambilan unit.' },
      { stage: '2. Vibration Analysis & Diagnosa', detail: 'Pengukuran kondisi operasi aktual serta pemeriksaan elektrikal untuk memetakan sumber gangguan secara objektif.' },
      { stage: '3. Overhaul / Koreksi', detail: 'Pelaksanaan overhaul high voltage motor di workshop Timika atau eskalasi terkoordinasi ke hub pusat bila diperlukan.' },
      { stage: '4. Verifikasi & Laporan', detail: 'Penyampaian laporan teknis dan hasil pengukuran akhir sebagai dasar perawatan preventif berikutnya.' },
    ],
    coverageAreas: ['Timika', 'Kabupaten Mimika', 'Papua Tengah', 'Site Pertambangan & Energi Papua'],
    targetSectors: ['Pertambangan & Mineral', 'Power Generation', 'Industri Alat Berat', 'Utilities Site'],
    recommendedServices: ['electro-motor', 'testing-assessment', 'jasa-overhaul-mesin-alat-berat', 'mechanical-services'],
    recommendedArticles: ['rewinding-overhaul-motor-listrik-high-voltage', 'panduan-lengkap-jasa-overhaul-mesin-alat-berat-excavator-loader-crane', 'dynamic-balancing-rotor-impeller-shaft-onsite'],
    faqs: [
      {
        question: 'Layanan apa saja yang tersedia di workshop Timika?',
        answer:
          'Workshop Timika fokus pada mining & heavy industry support, overhaul high voltage motor, on-site inspection, dan vibration analysis untuk menjaga keandalan equipment site.',
      },
      {
        question: 'Apakah tim Timika bisa melakukan analisis vibrasi langsung di site?',
        answer:
          'Ya, layanan vibration analysis dan on-site inspection tersedia untuk mendeteksi indikasi unbalance, misalignment, atau keausan bearing sejak dini.',
      },
      {
        question: 'Apakah mendukung peralatan pembangkit listrik di area pertambangan?',
        answer:
          'Ya, selain motor tegangan tinggi, tim mendukung inspeksi dan koordinasi overhaul equipment rotating pada fasilitas utilitas serta pembangkit.',
      },
      {
        question: 'Bagaimana bila perbaikan membutuhkan fasilitas VPI besar atau balancing 150 ton?',
        answer:
          'Unit tersebut akan dikoordinasikan langsung dengan main workshop Jakarta Utara atau hub Makassar / Maros sesuai jenis dan kapasitas equipment.',
      },
      {
        question: 'Bagaimana prosedur koordinasi pekerjaan dan mobilisasi di Papua?',
        answer:
          'Kirimkan rincian equipment, lokasi site, dan kebutuhan jadwal melalui Request Quotation atau WhatsApp resmi 0851-8300-2070 untuk penyusunan rencana kerja.',
      },
    ],
  },
};
