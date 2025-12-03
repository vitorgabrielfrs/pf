const form = document.getElementById("formulario");

const successMessage = document.getElementById("successMessage");
const errorMessage = document.getElementById("errorMessage");

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    // Validação da senha
    if (senha.value !== confirmarSenha.value) {
        errorMessage.textContent = "As senhas não coincidem!";
        successMessage.textContent = "";
        return;
    }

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
            errorMessage.textContent = "Erro ao enviar matrícula.";
            successMessage.textContent = "";
        }

    } catch (erro) {
        errorMessage.textContent = "Erro ao conectar com o servidor!";
        successMessage.textContent = "";
    }
});
