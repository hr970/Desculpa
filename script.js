let etapa = 0;

function proxima() {
  etapa++;

  if (etapa === 1) {
    texto.innerHTML = "E eu sei que isso foi vacilo meu...";
  }

  else if (etapa === 2) {
    texto.innerHTML = "Você é muito importante pra mim ❤️";
  }

  else if (etapa === 3) {
    texto.innerHTML = "Eu prometo te avisar da próxima vez...";
  }

  else if (etapa === 4) {
    texto.innerHTML = "Você me perdoa? 😔";

    botoes.innerHTML = `
      <br>
      <button id="sim" onclick="resposta('sim')">❤️ Sim</button>
      <button id="nao" onmouseover="fugir()">😡 Não</button>
    `;
  }
}

function resposta(resp) {
  document.body.innerHTML = `
    <div style="text-align:center; margin-top:50px;">
      <h1>Eu te amo ❤️</h1>
      <p>Obrigado por me perdoar 🥺</p>
    </div>
  `;
}

function fugir() {
  let btn = document.getElementById("nao");

  btn.style.position = "absolute";
  btn.style.top = Math.random() * (window.innerHeight - 50) + "px";
  btn.style.left = Math.random() * (window.innerWidth - 100) + "px";
}

/* corações caindo */
setInterval(() => {
  let coracao = document.createElement("div");
  coracao.innerHTML = "❤️";
  coracao.classList.add("coracao");

  coracao.style.left = Math.random() * 100 + "vw";
  coracao.style.animationDuration = (Math.random() * 3 + 2) + "s";

  document.body.appendChild(coracao);

  setTimeout(() => {
    coracao.remove();
  }, 5000);

}, 300);