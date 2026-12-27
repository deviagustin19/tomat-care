
// ==================================
// DATA PENYAKIT TOMAT - TOMATOCARE
// ==================================

const GAMBAR_PENYAKIT = {
    H1: "images/bercak-kering.png",
    H2: "images/busuk-daun.png",
    H3: "images/kapang-daun.png",
    H4: "images/bercak-septoria.png",
    H5: "images/virus-mosaik.png",
    H6: "images/virus-keriting-daun-kuning.png"
};

const CARE_GUIDES = {
    H1: {
        id: [
            "Buang daun yang bergejala, terutama daun tua atau bagian bawah, lalu keluarkan dari kebun.",
            "Siram tanah pada pagi hari dan gunakan mulsa untuk mengurangi percikan tanah ke daun.",
            "Beri jarak cukup, gunakan ajir, dan pangkas secukupnya agar daun cepat kering.",
            "Lakukan rotasi 2–3 tahun dengan tanaman selain tomat dan kerabatnya.",
            "Jika serangan berat, tanyakan fungisida yang terdaftar untuk tomat kepada penyuluh dan ikuti label serta masa pra-panen."
        ],
        en: [
            "Remove symptomatic leaves, especially older or lower leaves, and take them out of the garden.",
            "Water the soil in the morning and use mulch to reduce soil splash onto leaves.",
            "Space plants well, stake them, and prune lightly so foliage dries quickly.",
            "Rotate for 2–3 years with crops other than tomatoes and their relatives.",
            "For severe cases, ask a local adviser about fungicides registered for tomatoes and follow the label and pre-harvest interval."
        ]
    },
    H2: {
        id: [
            "Segera singkirkan tanaman yang terinfeksi berat; masukkan ke kantong tertutup dan jangan dijadikan kompos.",
            "Periksa tanaman setiap hari, terutama saat cuaca sejuk dan lembap karena penyakit dapat menyebar cepat.",
            "Siram pangkal tanaman pada pagi hari, tingkatkan sirkulasi udara, dan hindari membasahi daun.",
            "Fungisida terdaftar mungkin membantu melindungi tanaman sehat, tetapi tidak memulihkan jaringan yang sudah rusak; ikuti label."
        ],
        en: [
            "Promptly remove severely infected plants; seal them in a bag and do not compost them.",
            "Inspect plants daily, especially in cool, humid weather when the disease can spread quickly.",
            "Water at the base in the morning, improve airflow, and keep foliage dry.",
            "A registered fungicide may help protect healthy plants but will not repair damaged tissue; follow its label."
        ]
    },
    H3: {
        id: [
            "Buang daun yang terinfeksi dan keluarkan sisa tanaman dari kebun.",
            "Hindari penyiraman dari atas; siram media atau tanah agar daun tetap kering.",
            "Jaga jarak tanam dan ventilasi, terutama di rumah tanam; hindari kelembapan berlebih.",
            "Pilih varietas yang lebih tahan dan bersihkan alat serta sisa tanaman setelah panen.",
            "Jika penyakit meluas, minta saran penyuluh tentang produk yang terdaftar untuk tomat dan ikuti labelnya."
        ],
        en: [
            "Remove infected leaves and take plant debris out of the garden.",
            "Avoid overhead watering; water the soil so foliage stays dry.",
            "Maintain plant spacing and ventilation, especially in greenhouses, and avoid excess humidity.",
            "Choose more resistant varieties and clean tools and crop debris after harvest.",
            "If the disease spreads, ask a local adviser about products registered for tomatoes and follow the label."
        ]
    },
    H4: {
        id: [
            "Buang daun bagian bawah yang bergejala dan keluarkan dari kebun.",
            "Gunakan mulsa, siram tanah bukan daun, dan hindari bekerja pada tanaman saat basah.",
            "Rotasi 2–3 tahun dengan tanaman selain tomat dan kerabatnya; bersihkan sisa tanaman setelah panen.",
            "Bila serangan berat, konsultasikan produk yang terdaftar untuk tomat kepada penyuluh dan ikuti label serta masa pra-panen."
        ],
        en: [
            "Remove symptomatic lower leaves and take them out of the garden.",
            "Use mulch, water the soil rather than the leaves, and avoid handling wet plants.",
            "Rotate for 2–3 years with crops other than tomatoes and their relatives; clear crop debris after harvest.",
            "For severe cases, consult a local adviser about products registered for tomatoes and follow the label and pre-harvest interval."
        ]
    },
    H5: {
        id: [
            "Virus mosaik tidak dapat disembuhkan; cabut tanaman yang terinfeksi dan jangan dijadikan kompos.",
            "Cuci tangan dan bersihkan alat sebelum berpindah dari tanaman sakit ke tanaman sehat.",
            "Gunakan benih atau bibit sehat dari sumber tepercaya; jangan menyimpan benih dari buah tanaman sakit.",
            "Bersihkan gulma dan tanaman tomat liar di sekitar kebun yang dapat menjadi sumber infeksi."
        ],
        en: [
            "Mosaic virus has no cure; remove infected plants and do not compost them.",
            "Wash hands and clean tools before moving from infected plants to healthy ones.",
            "Use healthy seed or transplants from a trusted source; do not save seed from fruit on diseased plants.",
            "Remove weeds and volunteer tomato plants around the garden that may harbor infection."
        ]
    },
    H6: {
        id: [
            "Virus keriting daun kuning tidak dapat disembuhkan; singkirkan tanaman yang terinfeksi agar sumber virus berkurang.",
            "Pilih varietas tahan dan gunakan jaring serangga atau mulsa reflektif untuk membantu mengurangi kutu kebul.",
            "Kendalikan gulma dan tanaman inang di sekitar kebun, serta pantau kutu kebul secara rutin.",
            "Jangan mengandalkan insektisida untuk menyembuhkan tanaman; bila diperlukan, gunakan hanya produk terdaftar sesuai label dan saran setempat."
        ],
        en: [
            "Yellow leaf curl virus has no cure; remove infected plants to reduce sources of the virus.",
            "Choose resistant varieties and use insect netting or reflective mulch to help reduce whiteflies.",
            "Manage weeds and host plants around the garden, and monitor whiteflies regularly.",
            "Do not rely on insecticides to cure plants; if needed, use only registered products according to the label and local advice."
        ]
    }
};

const DATA_PENYAKIT = [
    {
        kode: "H1",
        nama: "Early Blight",
        namaIndonesia: "Bercak Kering",
        prior: 1 / 6,
        deskripsi: "Penyakit tanaman tomat yang termasuk dalam kelompok penyakit bercak daun."
    },
    {
        kode: "H2",
        nama: "Late Blight",
        namaIndonesia: "Busuk Daun",
        prior: 1 / 6,
        deskripsi: "Penyakit tanaman tomat yang berkaitan dengan bercak berair dan kerusakan jaringan tanaman."
    },
    {
        kode: "H3",
        nama: "Leaf Mold",
        namaIndonesia: "Kapang Daun",
        prior: 1 / 6,
        deskripsi: "Penyakit yang berkaitan dengan pertumbuhan lapisan jamur pada bagian daun."
    },
    {
        kode: "H4",
        nama: "Septoria",
        namaIndonesia: "Bercak Septoria",
        prior: 1 / 6,
        deskripsi: "Penyakit bercak daun dengan ciri bercak kecil berwarna abu-abu dan titik hitam."
    },
    {
        kode: "H5",
        nama: "Mosaic Virus",
        namaIndonesia: "Virus Mosaik",
        prior: 1 / 6,
        deskripsi: "Penyakit virus yang ditandai dengan perubahan pola warna hijau pada daun."
    },
    {
        kode: "H6",
        nama: "Yellow Leaf Curl Virus",
        namaIndonesia: "Virus Keriting Daun Kuning",
        prior: 1 / 6,
        deskripsi: "Penyakit virus yang berkaitan dengan daun menguning dan menggulung."
    }
];

const DATA_GEJALA = [
    { kode: "G01", nama: "Daun bagian bawah menguning", nilai: [0.72, 0.31, 0.62, 0.75, 0.2, 0.28] },
    { kode: "G02", nama: "Bercak cokelat kering pada daun", nilai: [0.82, 0.18, 0.22, 0.76, 0.12, 0.1] },
    { kode: "G03", nama: "Bercak daun membentuk lingkaran konsentris", nilai: [0.94, 0.08, 0.08, 0.12, 0.03, 0.03] },
    { kode: "G04", nama: "Bercak daun disertai lingkaran kuning", nilai: [0.88, 0.12, 0.15, 0.2, 0.08, 0.06] },
    { kode: "G05", nama: "Bercak basah berwarna cokelat kehitaman", nilai: [0.1, 0.94, 0.08, 0.08, 0.04, 0.06] },
    { kode: "G06", nama: "Lapisan putih seperti tepung di bawah daun", nilai: [0.05, 0.78, 0.52, 0.06, 0.04, 0.04] },
    { kode: "G07", nama: "Bagian daun menghitam dan cepat membusuk", nilai: [0.12, 0.91, 0.13, 0.1, 0.05, 0.04] },
    { kode: "G08", nama: "Permukaan atas daun tampak kekuningan", nilai: [0.3, 0.2, 0.77, 0.3, 0.62, 0.82] },
    { kode: "G09", nama: "Lapisan beludru zaitun di bawah daun", nilai: [0.03, 0.08, 0.96, 0.04, 0.03, 0.03] },
    { kode: "G10", nama: "Daun menggulung ke atas", nilai: [0.08, 0.12, 0.15, 0.05, 0.56, 0.94] },
    { kode: "G11", nama: "Bercak kecil abu-abu dengan titik hitam", nilai: [0.18, 0.09, 0.11, 0.96, 0.04, 0.04] },
    { kode: "G12", nama: "Daun tua mengering dan rontok lebih awal", nilai: [0.82, 0.41, 0.54, 0.79, 0.13, 0.15] },
    { kode: "G13", nama: "Pola belang hijau muda dan hijau tua pada daun", nilai: [0.04, 0.03, 0.08, 0.03, 0.97, 0.12] },
    { kode: "G14", nama: "Daun muda mengecil dan melengkung", nilai: [0.06, 0.05, 0.1, 0.04, 0.55, 0.92] },
    { kode: "G15", nama: "Pertumbuhan tanaman terhambat", nilai: [0.22, 0.3, 0.25, 0.2, 0.61, 0.87] },
    { kode: "G16", nama: "Buah memiliki bercak gelap dan keras", nilai: [0.1, 0.91, 0.03, 0.04, 0.03, 0.02] }
];

// Fungsi mengambil data penyakit
function getDataPenyakit(){
    return DATA_PENYAKIT;
}

function getDataGejala(){
    return DATA_GEJALA;
}

// Fungsi mencari penyakit berdasarkan kode
function cariPenyakit(kode){
    return DATA_PENYAKIT.find(
        penyakit => penyakit.kode === kode
    );
}

function hitungDiagnosis(kodeDipilih){
    const gejalaDipilih = DATA_GEJALA.filter(gejala =>
        kodeDipilih.includes(gejala.kode)
    );

    if(gejalaDipilih.length === 0){
        return [];
    }

    const hasil = DATA_PENYAKIT.map((penyakit, index) => {
        const logProbabilitas = gejalaDipilih.reduce(
            (total, gejala) => total + Math.log(gejala.nilai[index]),
            Math.log(penyakit.prior)
        );

        return {
            kode:penyakit.kode,
            nama:penyakit.nama,
            namaIndonesia:penyakit.namaIndonesia,
            logProbabilitas:logProbabilitas
        };
    });

    const nilaiMaksimum = Math.max(...hasil.map(penyakit => penyakit.logProbabilitas));
    const total = hasil.reduce(
        (sum, penyakit) => sum + Math.exp(penyakit.logProbabilitas - nilaiMaksimum),
        0
    );

    return hasil
        .map(penyakit => {
            const probabilitas = Math.exp(penyakit.logProbabilitas - nilaiMaksimum) / total;
            return {
                kode:penyakit.kode,
                nama:penyakit.nama,
                namaIndonesia:penyakit.namaIndonesia,
                probabilitas:probabilitas,
                persentase:probabilitas * 100
            };
        })
        .sort((a,b) => b.persentase - a.persentase);
}
