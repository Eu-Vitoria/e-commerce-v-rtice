const form = document.getElementById("formCadastro");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmar = document.getElementById("confirmar").value;

    const botao = form.querySelector(".btn-cadastro");

    if (senha !== confirmar) {
        alert("As senhas não coincidem!");
        return;
    }

    botao.disabled = true;
    botao.textContent = "Criando conta...";

    try {
        const { data, error } = await supabaseClient.auth.signUp({
            email: email,
            password: senha,
            options: {
                data: {
                    full_name: nome
                }
            }
        });

        if (error) {
            throw error;
        }

        alert("Conta criada com sucesso! Verifique seu e-mail para confirmar o cadastro, caso solicitado.");

        window.location.href = "login.html";

    } catch (error) {
        alert("Erro ao criar conta: " + error.message);

    } finally {
        botao.disabled = false;
        botao.textContent = "Criar minha conta";
    }
});