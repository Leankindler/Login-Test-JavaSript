document.addEventListener("DOMContentLoaded", function() {

    const loginForm = document.getElementById("loginForm");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    const emailError = document.getElementById("emailerror");
    const passwordError = document.getElementById("passworderror");
    const confirmPasswordError = document.getElementById("confirmPassworderror");
    const showHideButton = document.getElementById("show-hide");

    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();
        validateForm();
    });

    emailInput.addEventListener("input", function() {
        validateEmail();
    });

    emailInput.addEventListener("change", function(){
        clearError(emailError);
    }) 

    passwordInput.addEventListener("change", function() {
        clearError(passwordError);
    })

    confirmPasswordInput.addEventListener("change", function() {
        clearError(confirmPasswordError);
    })

    showHideButton.addEventListener("click", function() {
        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            confirmPasswordInput.type = "text";
            showHideButton.textContent = "Ocultar Contraseña";
        } else {
            passwordInput.type = "password";
            confirmPasswordInput.type = "password";
            showHideButton.textContent = "Mostrar Contraseña";
        }
    });

    function validateForm() {
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();
        const isPasswordMatch = validatePasswordMatch();

        if (isEmailValid && isPasswordValid && isPasswordMatch) {
            saveToLocalStorage();
            alert("Has ingresado correctamente.");
        }
    }

    function validateEmail() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const emailValue = emailInput.value.trim();

        if (!emailRegex.test(emailValue)) {
            showError(emailError, "Por favor ingresa un mail valido.");
            return false;    
        }
        return true;
    }

    function validatePassword() {
        const passwordValue = passwordInput.value.trim();

        if (passwordValue.length < 6) {
            showError(passwordError, "La contraseña debe tener al menos 6 caracteres.");
            return false;
        }
        return true;
    }

    function validatePasswordMatch() {
        const passwordValue = passwordInput.value.trim();
        const confirmPasswordValue = confirmPasswordInput.value.trim();

        if (passwordValue !== confirmPasswordValue) {
            showError(confirmPasswordError, "Las contraseñas no coinciden.");
            return false;
        }
        return true;
    }

    function showError(errorElement, message) {
        errorElement.textContent = message;
        errorElement.style.display = "block";
    }

    function clearError(errorElement) {
        errorElement.textContent = ""; 
        errorElement.style.display = "none"; 
    }

    function saveToLocalStorage() {
        const emailValue = emailInput.value.trim();
        localStorage.setItem("email", emailValue);
        const body = bodyBuilderJSON();
        console.log(body);
    }

    function bodyBuilderJSON() {
        return {    
            "email": emailInput.value,
            "password": passwordInput.value
        }
    }

});