const form = document.getElementById("formulario");

const successMessage = document.getElementById("successMessage");
const errorMessage = document.getElementById("errorMessage");

// ==========================
// FUNÇÕES DE VALIDAÇÃO
// ==========================

// ✅ Validação de e-mail
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// ✅ Validação de telefone (somente números, 10 ou 11 dígitos)
function validarTelefone(telefone) {
    telefone = telefone.replace(/\D/g, "");
    return telefone.length === 10 || telefone.length === 11;
}

// ✅ Validação de CPF (REAL)
function validarCPF(cpf) {
    cpf = cpf.replace(/[^\d]+/g, "");

    if (cpf.length !== 11) return false;
    if (/^(\d)\1+$/.test(cpf)) return false;

    let soma = 0;
    let resto;

    for (let i = 1; i <= 9; i++) {
        soma += parseInt(cpf.substring(i - 1, i)) * (11 - i);
    }

    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.substring(9, 10))) return false;

    soma = 0;
    for (let i = 1; i <= 10; i++) {
        soma += parseInt(cpf.substring(i - 1, i)) * (12 - i);
    }

    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.substring(10, 11))) return false;

    return true;
}

// ✅ Verifica se está vazio
function campoVazio(valor) {
    return valor.trim() === "";
}

// ==========================
// ENVIO DO FORMULÁRIO
// ==========================

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    successMessage.textContent = "";
    errorMessage.textContent = "";

    // ==========================
    // PEGAR VALORES
    // ==========================
    const dados = {
        nome: nome.value,
        cpf: cpf.value,
        nascimento: nascimento.value,
        sexo: sexo.value,
        telefone: telefone.value,
        email: email.value,
        endereco: endereco.value,
        cidade: cidade.value,
        estado: estado.value,
        escolaridade: escolaridade.value,
        curso: curso.value,
        turno: turno.value,
        observacoes: observacoes.value,
        senha: senha.value
    };

    // ==========================
    // VALIDAÇÕES
    // ==========================

    if (
        campoVazio(dados.nome) ||
        campoVazio(dados.cpf) ||
        campoVazio(dados.nascimento) ||
        campoVazio(dados.telefone) ||
        campoVazio(dados.email) ||
        campoVazio(dados.endereco) ||
        campoVazio(dados.cidade) ||
        campoVazio(dados.estado)
    ) {
        errorMessage.textContent = "Preencha todos os campos obrigatórios!";
        return;
    }

    if (!validarEmail(dados.email)) {
        errorMessage.textContent = "E-mail inválido!";
        return;
    }

    if (!validarTelefone(dados.telefone)) {
        errorMessage.textContent = "Telefone inválido!";
        return;
    }

    if (!validarCPF(dados.cpf)) {
        errorMessage.textContent = "CPF inválido!";
        return;
    }

    if (senha.value !== confirmarSenha.value) {
        errorMessage.textContent = "As senhas não coincidem!";
        return;
    }

    // ==========================
    // ENVIO AO BACKEND
    // ==========================

    try {
        const resposta = await fetch("http://127.0.0.1:3000/matricula", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dados)
        });

        const resultado = await resposta.json();

        if (resultado.sucesso) {
            successMessage.textContent = resultado.mensagem;
            errorMessage.textContent = "";
            form.reset();
        } else {
            errorMessage.textContent = "Erro ao enviar matrícula!";
        }

    } catch (erro) {
        errorMessage.textContent = "Erro ao conectar com o servidor!";
    }
});