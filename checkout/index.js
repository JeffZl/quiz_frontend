const params = new URLSearchParams(window.location.search)
const product = params.get("product")
const price = params.get("price")

document.getElementById("checkout-summary").innerHTML = `
    <h2>Ringkasan Pembelian</h2>
    <p>Produk: <strong>Asuransi ${product.charAt(0).toUpperCase() + product.slice(1)}</strong></p>
    <p>Total Premi: <strong>Rp${Number(price).toLocaleString("id-ID")}</strong></p>
`

document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault()

    let resultBox = document.getElementById("result")
    if (!resultBox) {
        resultBox = document.createElement("div")
        resultBox.id = "result"
        resultBox.classList.add("result-box")
        document.querySelector(".checkout").appendChild(resultBox)
    }

    resultBox.style.display = "block"

    resultBox.innerHTML = "Terima Kasih Atas Transaksi Anda!<br>Anda Akan Dipindahkan Ke Halaman Histori Pembelian Dalam 2 Detik!"

    setTimeout(() => {
        window.location.href = "/history/index.html";
    }, 2000)
})