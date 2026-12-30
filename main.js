let form = document.querySelector("form")
let nameInput = document.querySelector("#name")
let email = document.querySelector("#email")
let password = document.querySelector("#password")
let check = document.querySelector("#check")
let error = document.querySelector("#error")

form.onsubmit = (event) => {

    if (nameInput.value == "" || email.value == "" || password.value == "") {
        event.preventDefault()
        error.innerHTML = "Заполните все поля"
    }
    else if (password.value.length < 8) {
        event.preventDefault()
        error.innerHTML = "Пароль — минимум 8 символов"
    }
    else if (check.checked == false) {
        event.preventDefault()
        error.innerHTML = "Примите условия использования"
    }

}