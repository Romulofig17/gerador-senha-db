document.addEventListener("DOMContentLoaded", function () {
  const tamanhoInput = document.getElementById("tamanho");
  const valorTamanho = document.getElementById("valor-tamanho");
  const displaySenha = document.getElementById("display-senha");
  const incluirMaiusculas = document.getElementById("incluir-maiusculas");
  const incluirMinusculas = document.getElementById("incluir-minusculas");
  const incluirNumeros = document.getElementById("incluir-numeros");
  const incluirEspeciais = document.getElementById("incluir-especiais");
  const botaoGerarSenha = document.getElementById("botao-gerar-senha");
  const botaoCopiarSenha = document.getElementById("botao-copiar-senha");

  tamanhoInput.oninput = function () {
    valorTamanho.textContent = this.value;
    gerarSenha();
  };

  [incluirMaiusculas, incluirMinusculas, incluirNumeros, incluirEspeciais].forEach(function (checkbox) {
    checkbox.onchange = gerarSenha;
  });

  botaoGerarSenha.onclick = function () {
    gerarSenha();
  };

  botaoCopiarSenha.onclick = function () {
    copiarSenha();
  };

  function gerarSenha() {
    const tamanho = parseInt(tamanhoInput.value);
    const maiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const minusculas = "abcdefghijklmnopqrstuvwxyz";
    const numeros = "0123456789";
    const especiais = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

    let caracteres = "";
    if (incluirMaiusculas.checked) caracteres += maiusculas;
    if (incluirMinusculas.checked) caracteres += minusculas;
    if (incluirNumeros.checked) caracteres += numeros;
    if (incluirEspeciais.checked) caracteres += especiais;

    if (caracteres === "") {
      displaySenha.value = "";
      return;
    }

    let senha = "";
    for (let i = 0; i < tamanho; i++) {
      const indiceAleatorio = Math.floor(Math.random() * caracteres.length);
      senha += caracteres.charAt(indiceAleatorio);
    }
    displaySenha.value = senha;

    salvarSenhaNoServidor(senha);
  }

  function copiarSenha() {
    displaySenha.select();
    document.execCommand("copy");
    alert("Senha copiada para a área de transferência!");
  }

  function salvarSenhaNoServidor(senha) {
    fetch("http://localhost:3000/senhas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ senha }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Senha salva no servidor:", data);
        carregarSenhas();
      })
      .catch((err) => console.error("Erro ao salvar senha:", err));
  }

  function carregarSenhas() {
    fetch("http://localhost:3000/senhas")
      .then((res) => res.json())
      .then((senhas) => {
        const lista = document.getElementById("lista-senhas");
        lista.innerHTML = "";
        senhas.forEach((s) => {
          const li = document.createElement("li");
          li.textContent = `${s.senha} (criada em ${s.data})`;
          lista.appendChild(li);
        });
      })
      .catch((err) => console.error("Erro ao carregar senhas:", err));
  }

  carregarSenhas();
});