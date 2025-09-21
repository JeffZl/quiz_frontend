const inputForm = document.getElementById("form-input")
const warning = document.getElementById("warning")

inputForm.addEventListener('submit', function(e) {
    e.preventDefault()
    console.log("test")

    const nama = document.getElementById('name-input').value.trim()
    const noTelp = document.getElementById('number-input').value.trim()
    const email = document.getElementById('email-input').value.trim()
    const password = document.getElementById('password-input').value
    const confirmPassword = document.getElementById('confirm-password-input').value

    warning.innerHTML = ''

    if (!nama || !noTelp || !email || !password || !confirmPassword) {
        warning.style.display = "block"
        warning.innerHTML = 'Semua kolom harus diisi!'
        warning.style.color = "red"
        return
    }

    if (password.length < 8) {
        warning.style.display = "block"
        warning.innerHTML = 'Kata sandi minimal 8 karakter!'
        warning.style.color = "red"
        return
    }

    if (password !== confirmPassword) {
        warning.style.display = "block"
        warning.innerHTML = 'Kata sandi dan konfirmasi tidak sama!'
        warning.style.color = "red"
        return
    }

    if (nama.length < 3 || nama.length > 32 || /\d/.test(nama)) {
        warning.style.display = "block"
        warning.innerHTML = 'Nama lengkap harus 3-32 karakter dan tidak boleh mengandung angka!'
        warning.style.color = "red"
        return
    }

    if (!/^08\d{8,14}$/.test(noTelp)) {
        warning.style.display = "block"
        warning.innerHTML = 'Nomor handphone harus diawali 08 dan panjang 10-16 digit!'
        warning.style.color = "red"
        return
    }
    
    warning.style.display = "block"
    warning.style.color = 'green';
    warning.innerHTML = 'Registrasi berhasil!';
});
