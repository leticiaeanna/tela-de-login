const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const senhaInput = document.getElementById('senha');
const emailError = document.getElementById('emailError');
const mostrarSenhaCheckbox = document.getElementById('mostrarSenha');


mostrarSenhaCheckbox.addEventListener('change', function() {
    if (this.checked) {
        senhaInput.type = 'text';
    } else {
        senhaInput.type = 'password';
    }
});


function validarEmail(email) {
    
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}


emailInput.addEventListener('input', function() {
    if (validarEmail(emailInput.value)) {
        emailError.textContent = '';
        emailInput.style.borderColor = '#28a745'; 
    } else {
        emailError.textContent = 'Digite um e-mail válido (ex: nome@dominio.com)';
        emailInput.style.borderColor = '#dc3545'; 
    }
});


form.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const emailValor = emailInput.value.trim();

    if (!validarEmail(emailValor)) {
        emailError.textContent = 'Por favor, insira um e-mail válido antes de entrar.';
        emailInput.style.borderColor = '#dc3545';
        emailInput.focus();
        return
    }

    
    emailError.textContent = '';
    emailInput.style.borderColor = '#28a745';
    
    alert('E-mail validado com sucesso! Login efetuado.');
    
});