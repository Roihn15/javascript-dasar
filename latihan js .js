// latihan js.js

console.log("Script Praktikum Dijalankan!");

// 1. Variabel untuk menampung elemen dari HTML (Output Elements)
const elNama = document.getElementById("nama-mhs");
const elNilai = document.getElementById("nilai-mhs");
const elStatus = document.getElementById("status-kelulusan");

// 2. Mengambil input elemen (Input Elements)
const inputNama = document.getElementById("input-nama");
const inputNilai = document.getElementById("input-nilai");

// 3. Menanggapi klik tombol submit
document.getElementById("submit-btn").addEventListener("click", function() {
    
    // Mendapatkan nilai input dari pengguna
    const namaMahasiswa = inputNama.value;
    const nilai = parseFloat(inputNilai.value);

    // Variabel untuk logika
    let pesanStatus = "";
    let isLulus = false;

    // 4. Logika kelulusan (if...else)
    if (nilai >= 75) {
        pesanStatus = "Selamat, Anda Dinyatakan LULUS!";
        isLulus = true;
    } else {
        pesanStatus = "Tetap Semangat, Anda HARUS Mengulang.";
        isLulus = false;
    }

    // 5. Menampilkan Nama dan Nilai
    elNama.textContent = namaMahasiswa;
    elNilai.textContent = nilai;

    // 6. Menampilkan status kelulusan
    elStatus.textContent = pesanStatus;

    // 7. Mengubah gaya berdasarkan status kelulusan
    if (isLulus === true) {
        elStatus.style.color = 'green';
        elStatus.style.fontWeight = 'bold';
    } else {
        elStatus.style.color = 'red';
        elStatus.style.fontWeight = 'bold';
    }
    
}); // Tutup event listener