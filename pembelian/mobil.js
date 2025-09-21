document.getElementById("mobilForm").addEventListener("submit", function(e) {
    e.preventDefault()

    const tahun = parseInt(document.getElementById("tahun").value)
    const harga = parseFloat(document.getElementById("harga").value)

    let resultBox = document.getElementById("result")
    if (!resultBox) {
        resultBox = document.createElement("div")
        resultBox.id = "result"
        resultBox.classList.remove("result-box-failed")
        resultBox.classList.remove("result-box")
        document.querySelector(".form-section").appendChild(resultBox)
    }
    resultBox.style.display = "block"

    if (isNaN(tahun) || isNaN(harga)) {
        resultBox.classList.add("result-box-failed")
        resultBox.innerHTML = `
            <p style="color:white;font-weight:bold;">Tolong diisi tahun mobil dan harga mobil anda!</p>
        `
        return
    }

    const currentYear = new Date().getFullYear()
    const umurMobil = currentYear - tahun

    let premi = 0

    if (umurMobil <= 3) {
        premi = 0.025 * harga
    } else if (umurMobil > 3 && umurMobil <= 5 && harga < 200000000) {
        premi = 0.04 * harga
    } else if (umurMobil > 3 && umurMobil <= 5 && harga >= 200000000) {
        premi = 0.03 * harga
    } else if (umurMobil > 5) {
        premi = 0.05 * harga
    }

    resultBox.classList.remove("result-box-failed")
    resultBox.classList.add("result-box")
    resultBox.innerHTML = `
        <p>Usia Mobil: <strong>${umurMobil} tahun</strong></p>
        <p>Harga Mobil: <strong>Rp${harga.toLocaleString("id-ID")}</strong></p>
        <hr>
        <p>Total Premi per tahun: <br><strong>Rp${premi.toLocaleString("id-ID")}</strong></p>
        <a href="/checkout/index.html?product=mobil&price=${premi}" class="btn">
            Lanjut ke Pembayaran
        </a>
    `
})
