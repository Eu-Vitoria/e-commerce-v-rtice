
const form = document.getElementById("formCadastro");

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

if (!form) {
    console.error("Formulário formCadastro não encontrado.");
} else {
    form.addEventListener("submit", async function(event) {
        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value;
        const confirmar = document.getElementById("confirmar").value;

        const botao = form.querySelector(".btn-cadastro");

        if (senha !== confirmar) {
            mostrarAviso("As senhas não coincidem!", "erro");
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
        },
        emailRedirectTo: window.location.origin + "https://e-commerce-vertice.vercel.app/login.html"
    }
});

            if (error) {
                throw error;
            }

            mostrarAviso(
                "Conta criada com sucesso! Verifique o Spam do seu e-mail para confirmar o cadastro, caso solicitado."
            );

            setTimeout(() => {
                window.location.href = "login.html";
            }, 2500);

        } catch (error) {
            console.error("Erro no cadastro:", error);

            mostrarAviso(
                "Erro ao criar conta: " + error.message,
                "erro"
            );

        } finally {
            botao.disabled = false;
            botao.textContent = "Criar minha conta";
        }
    });
}
