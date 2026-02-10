// criando uma função de validação de e-mail

function validarEmail(email) {
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regexEmail.test(email);
}

// exemplos 
console.log(validarEmail("teste@email.com")); // recebe true
console.log(validarEmail("email_invalido"));  // recebe falso