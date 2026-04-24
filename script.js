// NAVEGAÇÃO
function mostrar(id) {
    document.querySelectorAll('.card').forEach(c => c.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}

// COPIAR CÓDIGO
function copiar(id) {
    const texto = document.getElementById(id).innerText;
    navigator.clipboard.writeText(texto);
    alert("Código copiado!");
}

// CONTADOR EXECUTÁVEL
let count = 0;
function executarContador() {
    count++;
    document.getElementById("resultado1").innerText = "Valor: " + count;
}

// TROCAR COR
function trocarCor() {
    const cores = ["#ef4444", "#22c55e", "#3b82f6", "#a855f7"];
    const cor = cores[Math.floor(Math.random() * cores.length)];
    document.body.style.background = cor;
}

// HORA
function mostrarHora() {
    const hora = new Date().toLocaleTimeString();
    document.getElementById("resultadoHora").innerText = hora;
}

function verificarIdade() {
    const idade = document.getElementById("idade").value;

    if (idade >= 18) {
        alert("Maior de idade");
    } else {
        alert("Menor de idade");
    }
}

function toggleSenha() {
    const input = document.getElementById("senha");

    if (input.type === "password") {
        input.type = "text";
    } else {
        input.type = "password";
    }
}

function validarEmail() {
    const email = document.getElementById("email").value;

    if (email.includes("@") && email.includes(".")) {
        alert("Email válido");
    } else {
        alert("Email inválido");
    }
}

function toggleTema() {
    document.body.classList.toggle("dark");
}

function relogio() {
    setInterval(() => {
        const agora = new Date();
        document.getElementById("relogio").innerText =
            agora.toLocaleTimeString();
    }, 1000);
}

function voltarTopo() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// INICIAL
mostrar('contador');