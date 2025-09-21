const inputForm = document.getElementById("form-input")
const warning = document.getElementById("warning")

inputForm.addEventListener("submit", function(e) {
    e.preventDefault()

    const userEmail = document.getElementById("email-input").value.trim()
    const userPassword = document.getElementById("password-input").value.trim()

    warning.innerHTML = ""
    
    if(!userEmail) {
        warning.style.display = "block"
        warning.innerHTML = "Tolong Masukkan Email Anda!"
        return
    }
    if(!userPassword) {
        warning.style.display = "block"
        warning.innerHTML = "Tolong Masukkan Password Anda!"
        return
    }

    if(userEmail === "test@test.com" && userPassword === "123") {
        warning.style.display = "block"
        warning.style.color = "#90EE90"
        warning.innerHTML = "Sign In Berhasil!"
        return
    } else {
        warning.style.display = "block"
        warning.style.color = "red"
        warning.innerHTML = "Email Atau Password Anda Salah, Mohon Coba Lagi"
        return
    }
})