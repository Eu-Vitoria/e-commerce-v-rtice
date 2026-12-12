
const form = document.getElementById("formLogin");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;

    const botao = form.querySelector(".btn-login");

    botao.disabled = true;
    botao.textContent = "Entrando...";

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: senha
    });

    botao.disabled = false;
    botao.textContent = "Entrar na conta";

    if (error) {
        alert("Erro ao entrar: " + error.message);
        return;
    }

    alert("Login realizado com sucesso!");

    window.location.href = "index.html";
});
