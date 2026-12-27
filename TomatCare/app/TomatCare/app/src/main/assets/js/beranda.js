const sessionBeranda = JSON.parse(localStorage.getItem("tomato_session") || "null");

if(!sessionBeranda){
    window.location.replace("index.html");
}else{
    const namaPengguna = document.getElementById("userName");
    if(namaPengguna && sessionBeranda.nama){
        namaPengguna.textContent = sessionBeranda.nama;
    }
}

function goDiagnosis(){
    checkPage("diagnosis.html");
}

function goPenyakit(){
    checkPage("penyakit.html");
}

function goRiwayat(){
    checkPage("riwayat.html");
}

function goTentang(){
    checkPage("tentang.html");
}

