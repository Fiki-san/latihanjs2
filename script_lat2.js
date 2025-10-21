const submitButton = document.getElementById('submitButton');
const logArea = document.getElementById('log-area');

function hitungNilaiHuruf(nilai) {
    const nilaiFloat = parseFloat(nilai);

    if (isNaN(nilaiFloat) || nilaiFloat < 0 || nilaiFloat > 100) {
        return "N/A (Nilai Angka tidak valid)";
    }

    if (nilaiFloat >= 85) {
        return "A";
    } else if (nilaiFloat >= 80) {
        return "A-";
    } else if (nilaiFloat >= 75) {
        return "B+";
    } else if (nilaiFloat >= 70) {
        return "B";
    } else if (nilaiFloat >= 65) {
        return "B-";
    } else if (nilaiFloat >= 60) {
        return "C+";
    } else if (nilaiFloat >= 55) {
        return "C";
    } else if (nilaiFloat >= 40) {
        return "D";
    } else {
        return "E";
    }
}

function tampilkanLog() {
    const namaDepan = document.getElementById('namaDepan').value.trim();
    const namaBelakang = document.getElementById('namaBelakang').value.trim();
    const nilaiAngkaInput = document.getElementById('nilaiAngka').value;

    if (namaDepan === "" || nilaiAngkaInput === "") {
        logArea.textContent = "Nama Depan dan Nilai Angka harus diisi!";
        return;
    }

    const namaLengkap = `${namaDepan} ${namaBelakang}`.trim();
    
    const nilaiHuruf = hitungNilaiHuruf(nilaiAngkaInput);

    const logOutput = 
`Nama Lengkap : [${namaLengkap}]
Nilai Angka  : [${nilaiAngkaInput}]
Nilai Huruf  : [${nilaiHuruf}]`;

    logArea.textContent = logOutput;
    
    console.log(logOutput);
}

submitButton.addEventListener('click', tampilkanLog);