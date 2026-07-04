/* =====================================
   SCRIPT.JS
   TREATMENT 2
===================================== */

// ==============================
// LOCAL STORAGE
// ==============================

function getData() {

    const data = localStorage.getItem("dataLayanan");

    return data ? JSON.parse(data) : [];

}

function saveData(data) {

    localStorage.setItem("dataLayanan", JSON.stringify(data));

}

// ==============================
// FORM
// ==============================

function initForm() {

    const form = document.getElementById("formLayanan");

    if (!form) {

        return;

    }

    form.addEventListener("submit", function(e){

        e.preventDefault();

        const nama = document.getElementById("nama").value.trim();

        const nim = document.getElementById("nim").value.trim();

        const prodi = document.getElementById("prodi").value;

        const layanan = document.getElementById("layanan").value;

        const tanggal = document.getElementById("tanggal").value;

        const keterangan = document.getElementById("keterangan").value.trim();

        const error = document.getElementById("formError");

        error.innerHTML = "";

        // ==========================
        // VALIDASI
        // ==========================

        if(
            nama==="" ||
            nim==="" ||
            prodi==="" ||
            layanan==="" ||
            tanggal===""

        ){

            error.innerHTML="Semua data wajib diisi.";

            return;

        }

        if(isNaN(nim) || nim.length!=8){

            error.innerHTML="NIM harus 8 digit angka.";

            return;

        }

        let data = getData();

        data.push({

            nama : nama,

            nim : nim,

            prodi : prodi,

            layanan : layanan,

            tanggal : tanggal,

            keterangan : keterangan

        });

        saveData(data);

        alert("Data berhasil disimpan.");

        form.reset();

        window.location.href="riwayat.html";

    });

}

// ==============================
// RIWAYAT
// ==============================

function tampilData(){

    const tbody = document.getElementById("tableBody");

    if(!tbody){

        return;

    }

    const data = getData();

    const jumlahData = document.getElementById("jumlahData");

    const emptyState = document.getElementById("emptyState");

    jumlahData.innerHTML = "Total Data : " + data.length;

    if(data.length===0){

        tbody.innerHTML="";

        emptyState.style.display="block";

        return;

    }

    emptyState.style.display="none";

    let baris="";

    for(let i=0;i<data.length;i++){

        baris +=

        "<tr>"+

        "<td>"+(i+1)+"</td>"+

        "<td>"+data[i].nama+"</td>"+

        "<td>"+data[i].nim+"</td>"+

        "<td>"+data[i].prodi+"</td>"+

        "<td>"+data[i].layanan+"</td>"+

        "<td>"+data[i].tanggal+"</td>"+

        "<td>"+data[i].keterangan+"</td>"+

        "</tr>";

    }

    tbody.innerHTML = baris;

}

// ==============================
// LOAD
// ==============================

document.addEventListener("DOMContentLoaded",function(){

    initForm();

    tampilData();

});