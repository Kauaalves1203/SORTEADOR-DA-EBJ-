const minInput = document.getElementById("min");
const maxInput = document.getElementById("max");
const btnSortear = document.getElementById("sortear");
const resultadoEl = document.getElementById("resultado");
const erroEl = document.getElementById("erro");

function sortearNumero(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function validar() {
  const min = parseInt(minInput.value, 10);
  const max = parseInt(maxInput.value, 10);

  if (isNaN(min) || isNaN(max)) {
    return { erro: "Informe valores numéricos válidos." };
  }

  if (min > max) {
    return { erro: "O mínimo não pode ser maior que o máximo." };
  }

  if (max - min > 1_000_000) {
    return { erro: "Intervalo muito grande. Use no máximo 1.000.001 números." };
  }

  return { min, max };
}

function animarSorteio(min, max, callback) {
  const DURACAO_MS = 3000;
  const INTERVALO_MS = 50;

  const intervalo = setInterval(() => {
    resultadoEl.textContent = sortearNumero(min, max);
  }, INTERVALO_MS);

  setTimeout(() => {
    clearInterval(intervalo);
    callback();
  }, DURACAO_MS);
}

btnSortear.addEventListener("click", () => {
  const validacao = validar();

  if (validacao.erro) {
    erroEl.textContent = validacao.erro;
    erroEl.hidden = false;
    return;
  }

  erroEl.hidden = true;
  btnSortear.disabled = true;
  resultadoEl.classList.add("animando");

  const { min, max } = validacao;

  animarSorteio(min, max, () => {
    const numero = sortearNumero(min, max);
    resultadoEl.textContent = numero;
    resultadoEl.classList.remove("animando");
    btnSortear.disabled = false;
  });
});

minInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") btnSortear.click();
});

maxInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") btnSortear.click();
});
