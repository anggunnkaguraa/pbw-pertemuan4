// Arrow function + spread operator
const operasi = (op, ...angka) => {
    // Destructuring untuk ambil 2 angka
    let [a, b] = angka;

    // Cek operator yang dipilih
    switch(op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': 
            return b !== 0 ? a / b : "Tidak bisa dibagi 0"; // validasi biar ga error
        case '%': return a % b;
        default: return "Operator tidak valid";
    }
};

// Fungsi untuk ambil input dan tampilkan hasil
function hitung(operator) {
    // Ambil nilai dari input
    let a = parseFloat(document.getElementById("angka1").value);
    let b = parseFloat(document.getElementById("angka2").value);

    // Panggil fungsi operasi
    let hasil = operasi(operator, a, b);

    // Tampilkan hasil ke halaman
    document.getElementById("hasil").innerHTML = "Hasil: " + hasil;
}