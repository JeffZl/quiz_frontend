document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault()

    const P = 2000000

    const birthdate = new Date(document.getElementById("birthdate").value)
    const today = new Date()
    let age = today.getFullYear() - birthdate.getFullYear()
    const monthDifference = today.getMonth() - birthdate.getMonth()
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthdate.getDate())) {
        age--
    }

    let m = 0
    if (age <= 20) {
        m = 0.1
    } else if (age <= 35) {
        m = 0.2
    } else if (age <= 50) {
        m = 0.25
    } else {
        m = 0.4
    }

    const smoking = document.querySelector("input[name='smoking']:checked")
    const hipertensi = document.querySelector("input[name='hipertensi']:checked")
    const diabetes = document.querySelector("input[name='diabetes']:checked")

    let resultBox = document.getElementById("result")
    if (!resultBox) {
        resultBox = document.createElement("div")
        resultBox.id = "result"
        resultBox.classList.remove("result-box-failed")
        resultBox.classList.remove("result-box")
        document.querySelector(".form-section").appendChild(resultBox)
    }
    resultBox.style.display = "block"

    if (!smoking || !hipertensi || !diabetes) {
        resultBox.classList.add("result-box-failed")
        resultBox.innerHTML = `
            <p style="color:white;font-weight:bold;">Tolong diisi semua pertanyaan resiko (Merokok, Hipertensi, Diabetes)</p>
        `
        return
    }

    const k1 = smoking.value === "yes" ? 1 : 0
    const k2 = hipertensi.value === "yes" ? 1 : 0
    const k3 = diabetes.value === "yes" ? 1 : 0

    const premi = P + (m * P) + (k1 * 0.5 * P) + (k2 * 0.4 * P) + (k3 * 0.5 * P)

    resultBox.classList.remove("result-box-failed")

    resultBox.classList.add("result-box")
    resultBox.innerHTML = `
        <p>Usia Anda: <strong>${age} tahun</strong></p>
        <p>Premi Dasar: <strong>Rp${P.toLocaleString("id-ID")}</strong></p>
        <p>Faktor Usia (m): <strong>${m}</strong></p>
        <p>Merokok: <strong>${k1 ? "Ya (+50%)" : "Tidak"}</strong></p>
        <p>Hipertensi: <strong>${k2 ? "Ya (+40%)" : "Tidak"}</strong></p>
        <p>Diabetes: <strong>${k3 ? "Ya (+50%)" : "Tidak"}</strong></p>
        <hr>
        <p>Total Premi per tahun: <br><strong>Rp${premi.toLocaleString("id-ID")}</strong></p>
        <a href="/checkout/index.html?product=kesehatan&price=${premi}" class="btn">
            Lanjut ke Pembayaran
        </a>
    `
});
