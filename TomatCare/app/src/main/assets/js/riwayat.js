
const daftar = document.getElementById("daftarRiwayat");
const kosong = document.getElementById("kosong");
const jumlah = document.getElementById("jumlahRiwayat");
const hapus = document.getElementById("hapus");

const sessionRiwayat = JSON.parse(localStorage.getItem("tomato_session") || "null");
if(!sessionRiwayat){
    window.location.replace("index.html");
}else{

function tampilkanRiwayat(){
    let data;
    try{
        data = JSON.parse(localStorage.getItem("riwayat_diagnosis") || "[]");
    }catch(error){
        daftar.textContent = t("history.readError");
        jumlah.textContent = t("history.dataProblem");
        kosong.hidden = true;
        hapus.hidden = true;
        return;
    }

    if(!Array.isArray(data)){
        daftar.textContent = t("history.formatError");
        jumlah.textContent = t("history.dataProblem");
        kosong.hidden = true;
        hapus.hidden = true;
        return;
    }

    const locale = getLanguage() === "en" ? "en-US" : "id-ID";
    const opsiTanggal = {
        day:"numeric",
        month:"long",
        year:"numeric"
    };
    const opsiWaktu = {
        hour:"2-digit",
        minute:"2-digit",
        second:"2-digit"
    };

    const riwayatValid = data.filter(r =>
        r && Array.isArray(r.gejala) && Array.isArray(r.hasil) && r.hasil[0]
    );

    daftar.innerHTML = "";
    jumlah.dataset.i18nCount = riwayatValid.length;
    jumlah.textContent = t(
        riwayatValid.length === 1 ? "history.countOne" : "history.count",
        {count:riwayatValid.length}
    );
    kosong.hidden = riwayatValid.length !== 0;
    hapus.hidden = data.length === 0;

    if(riwayatValid.length !== data.length){
        const peringatan = document.createElement("p");
        peringatan.textContent = t("history.invalid");
        daftar.appendChild(peringatan);
    }

    riwayatValid.forEach((r,index)=>{

        const card = document.createElement("div");
        card.className = "history-card";

        const top = document.createElement("div");
        top.className = "history-top";

        const title = document.createElement("h3");
        title.textContent = t("history.item",{count:index+1});

        const status = document.createElement("span");
        status.textContent = t("history.deleteStatus");

        top.append(title,status);

        const tanggal = document.createElement("p");
        const tanggalDiagnosis = r.timestamp ? new Date(r.timestamp) : null;
        const tanggalTersimpan = tanggalDiagnosis &&
            !Number.isNaN(tanggalDiagnosis.getTime())
            ? tanggalDiagnosis.toLocaleDateString(locale,opsiTanggal) + ", " +
              tanggalDiagnosis.toLocaleTimeString(locale,opsiWaktu)
            : (r.tanggal || t("history.noDate"));
        tanggal.textContent = t("history.date",{
            date:tanggalTersimpan
        });

        const gejala = document.createElement("p");
        gejala.textContent = t("history.symptoms",{
            symptoms:r.gejala.map(code => t("symptom." + code)).join(", ")
        });

        const hasil = document.createElement("p");
        hasil.className = "result";

        const terbaik = r.hasil[0];

        const namaPenyakit = terbaik.kode
            ? t("disease." + terbaik.kode + ".name")
            : (terbaik.nama || t("history.unknown"));
        hasil.textContent = t("history.result",{
            name:namaPenyakit,
            value:Number(terbaik.persentase || 0).toLocaleString(
                getLanguage() === "en" ? "en-US" : "id-ID",
                {minimumFractionDigits:2,maximumFractionDigits:2}
            )
        });

        card.append(top,tanggal,gejala,hasil);

        daftar.appendChild(card);
    });
}

hapus.addEventListener("click",function(){

    if(confirm(t("history.deleteConfirm"))){

        localStorage.removeItem("riwayat_diagnosis");

        tampilkanRiwayat();
        window.addEventListener("tomato-language-changed",tampilkanRiwayat);
    }
});

    tampilkanRiwayat();
}
