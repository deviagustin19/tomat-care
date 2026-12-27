
// PERIKSA STATUS LOGIN
const session = JSON.parse(
    localStorage.getItem("tomato_session") || "null"
);

if(!session){
    window.location.replace("index.html");
}else{

const daftar = document.getElementById("daftarPenyakit");
const search = document.getElementById("searchPenyakit");
const jumlah = document.getElementById("jumlahPenyakit");
const kosong = document.getElementById("kosong");

function createCareGuide(code){
    const guide = document.createElement("details");
    guide.className = "disease-care";

    const title = document.createElement("summary");
    title.textContent = t("diseases.careTitle");

    const list = document.createElement("ul");
    list.className = "disease-care-list";
    CARE_GUIDES[code][getLanguage()].forEach(function(recommendation){
        const item = document.createElement("li");
        item.textContent = recommendation;
        list.appendChild(item);
    });

    const caution = document.createElement("p");
    caution.className = "disease-care-note";
    caution.textContent = t("diseases.careCaution");

    guide.append(title, list, caution);
    return guide;
}

function tampilkanPenyakit(data){

    daftar.innerHTML = "";

    jumlah.dataset.i18nCount = data.length;
    jumlah.textContent = t(data.length === 1 ? "diseases.countOne" : "diseases.count",{
        count:data.length
    });

    if(data.length === 0){
        kosong.classList.remove("hidden");
        return;
    }

    kosong.classList.add("hidden");

    data.forEach(p => {

        const card = document.createElement("div");
        card.className = "disease-card";

        const top = document.createElement("div");
        top.className = "disease-top";

        const icon = document.createElement("div");
        icon.className = "disease-icon";
        const imageSource = GAMBAR_PENYAKIT[p.kode];
        if(imageSource){
            icon.classList.add("disease-icon-photo");
            const image = document.createElement("img");
            image.src = imageSource;
            image.alt = "";
            image.setAttribute("aria-hidden","true");
            icon.append(image);
        }else{
            icon.textContent = "🌱";
        }

        const title = document.createElement("div");
        title.className = "disease-title";

        const nama = document.createElement("h3");
        nama.textContent = t("disease." + p.kode + ".name");

        const namaLokal = t("disease." + p.kode + ".localName");
        const indonesia = document.createElement("p");
        indonesia.textContent = namaLokal;

        title.append(nama);
        if(nama.textContent !== namaLokal){
            title.append(indonesia);
        }

        const kode = document.createElement("span");
        kode.className = "code";
        kode.textContent = p.kode;

        top.append(icon, title, kode);

        const deskripsi = document.createElement("p");
        deskripsi.className = "disease-description";
        deskripsi.textContent = t("disease." + p.kode + ".description");

        const perawatan = createCareGuide(p.kode);

        const footer = document.createElement("div");
        footer.className = "disease-footer";

        const label = document.createElement("small");
        label.textContent = t("diseases.priorLabel");

        const prior = document.createElement("span");
        prior.className = "prior";
        const pemisahDesimal = getLanguage() === "en" ? "." : ",";
        prior.textContent =
            p.prior.toFixed(4).replace(".", pemisahDesimal) +
            " (" + (p.prior * 100).toFixed(2).replace(".", pemisahDesimal) + "%)";

        footer.append(label, prior);

        card.append(top, deskripsi, perawatan, footer);

        daftar.appendChild(card);
    });
}

function cariPenyakitTampilan(){
    const keyword = search.value.trim().toLocaleLowerCase();

    const hasil = DATA_PENYAKIT.filter(p =>
        p.nama.toLocaleLowerCase().includes(keyword) ||
        p.namaIndonesia.toLocaleLowerCase().includes(keyword) ||
        p.kode.toLocaleLowerCase().includes(keyword) ||
        t("disease." + p.kode + ".name").toLocaleLowerCase().includes(keyword) ||
        t("disease." + p.kode + ".localName").toLocaleLowerCase().includes(keyword)
    );

    tampilkanPenyakit(hasil);
}

search.addEventListener("input",cariPenyakitTampilan);
window.addEventListener("tomato-language-changed",cariPenyakitTampilan);

tampilkanPenyakit(getDataPenyakit());
}
