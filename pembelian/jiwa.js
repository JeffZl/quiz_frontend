document.querySelector(".form").addEventListener("submit", function(e) {
    e.preventDefault()

    const birthdate = new Date(document.getElementById("birthdate").value)
    const today = new Date()
    let age = today.getFullYear() - birthdate.getFullYear()
    const monthDifference = today.getMonth() - birthdate.getMonth()
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthdate.getDate())) {
        age--
    }

    let resultBox = document.getElementById("result")
    if (!resultBox) {
        resultBox = document.createElement("div")
        resultBox.id = "result"
        resultBox.classList.remove("result-box-failed")
        resultBox.classList.remove("result-box")
        document.querySelector(".form-section").appendChild(resultBox)
    }
    resultBox.style.display = "block"


    const tanggungan = document.querySelector("input[name='tanggungan']:checked")
    if (!tanggungan) {
        resultBox.classList.add("result-box-failed")
        resultBox.innerHTML = "Silahkan Pilih Besaran Tanggungan!"
        return;
    }

    let t = 0;
    switch (tanggungan.value) {
        case "1m":
            t = 1000000000
            break
        case "2m":
            t = 2000000000
            break
        case "3m":
            t = 3500000000
            break
        case "5m":
            t = 5000000000
            break
        case "10m":
            t = 10000000000
            break
    }

    let m = 0
    if (age <= 30) {
        m = 0.002
    } else if (age > 30 && age <= 50) {
        m = 0.004
    } else {
        m = 0.01
    }

    const premi = m * t

    resultBox.classList.remove("result-box-failed")


    resultBox.classList.add("result-box")
    resultBox.innerHTML = `
        <p>Usia Anda: <strong>${age} tahun</strong></p>
        <p>Besaran Tanggungan: <strong>Rp${t.toLocaleString("id-ID")}</strong></p>
        <p>Tarif Premi: <strong>${(m * 100).toFixed(1)}%</strong></p>
        <p>Premi per bulan: <br><strong>Rp${premi.toLocaleString("id-ID")}</strong></p>
        <a href="/checkout/index.html?product=Jiwa&price=${premi}" class="btn">
            Lanjut ke Pembayaran
        </a>
    `;
});
