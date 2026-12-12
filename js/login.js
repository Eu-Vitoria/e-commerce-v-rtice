
const form = document.getElementById("formLogin");
const linkEsqueciSenha = document.getElementById("esqueciSenha");

function mostrarAviso(mensagem, tipo = "sucesso") {
    let container = document.getElementById("vertice-notifications");

    if (!container) {
        container = document.createElement("div");
        container.id = "vertice-notifications";
        document.body.appendChild(container);
    }

    const aviso = document.createElement("div");
    aviso.className = "vertice-toast " + tipo;

    const icone = document.createElement("span");
    icone.textContent = tipo === "erro" ? "!" : "✓";

    const texto = document.createElement("span");
    texto.textContent = mensagem;

    aviso.append(icone, texto);
    container.appendChild(aviso);

    setTimeout(() => {
        aviso.classList.add("saindo");
        setTimeout(() => aviso.remove(), 300);
    }, 3500);
}

// Estilo das notificações
const estilo = document.createElement("style");

estilo.textContent = `
    #vertice-notifications {
        position: fixed;
        top: 25px;
        right: 25px;
        z-index: 999999;
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .vertice-toast {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 290px;
        padding: 17px 22px;
        background: #181818;
        color: white;
        border: 1px solid #383838;
        border-left: 4px solid #d5ff00;
        border-radius: 9px;
        box-shadow: 0 10px 35px #0008;
        font-family: 'DM Sans', sans-serif;
        font-size: 14px;
        font-weight: 600;
        animation: verticeEntrada .3s ease;
    }

    .vertice-toast span:first-child {
        color: #d5ff00;
        font-size: 21px;
        font-weight: 900;
    }

    .vertice-toast.erro {
        border-left-color: #ff5555;
    }

    .vertice-toast.erro span:first-child {
        color: #ff5555;
    }

    .vertice-toast.saindo {
        opacity: 0;
        transform: translateX(20px);
        transition: .3s;
    }

    @keyframes verticeEntrada {
        from {
            opacity: 0;
            transform: translateX(20px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @media(max-width: 480px) {
        #vertice-notifications {
            top: 15px;
            right: 15px;
            left: 15px;
        }

        .vertice-toast {
            min-width: 0;
        }
    }
`;

document.head.appendChild(estilo);

// Recuperação de senha
if (linkEsqueciSenha) {
    linkEsqueciSenha.addEventListener("click", async function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();

        if (!email) {
            mostrarAviso("Digite seu e-mail antes de recuperar a senha.", "erro");
            document.getElementById("email").focus();
            return;
        }

        linkEsqueciSenha.style.pointerEvents = "none";
        linkEsqueciSenha.style.opacity = ".5";

        try {
            const paginaRedefinicao = new URL(
                "redefinir-senha.html",
                window.location.href
            ).href;

            const { error } = await supabaseClient.auth.resetPasswordForEmail(
                email,
                {
                    redirectTo: paginaRedefinicao
                }
            );

            if (error) {
                console.error("Erro na recuperação:", error);
                mostrarAviso("Não foi possível enviar o e-mail. Tente novamente.", "erro");
                return;
            }

            mostrarAviso(
                "Se o e-mail estiver cadastrado, você receberá um link para redefinir sua senha."
            );

        } catch (error) {
            console.error("Erro inesperado:", error);
            mostrarAviso("Erro ao solicitar recuperação de senha.", "erro");

        } finally {
            linkEsqueciSenha.style.pointerEvents = "auto";
            linkEsqueciSenha.style.opacity = "1";
        }
    });
}

// Login
if (!form) {
    console.error("Formulário formLogin não encontrado.");
} else {
    form.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value;
        const botao = form.querySelector(".btn-login");

        botao.disabled = true;
        botao.textContent = "Entrando...";

        try {
            const { error } = await supabaseClient.auth.signInWithPassword({
                email: email,
                password: senha
            });

            if (error) {
                mostrarAviso("Não foi possível entrar: " + error.message, "erro");
                return;
            }

            mostrarAviso("Login realizado com sucesso!");

            setTimeout(() => {
                window.location.href = "index.html";
            }, 2000);

        } catch (error) {
            console.error("Erro no login:", error);
            mostrarAviso("Erro inesperado. Verifique sua conexão.", "erro");

        } finally {
            botao.disabled = false;
            botao.textContent = "Entrar na conta";
        }
    });
}
