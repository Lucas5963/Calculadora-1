// CALCULADORA DE PORCENTAGEM
const valorEl = document.getElementById("valor");
const resultadoEl = document.getElementById("resultado");
const valueEl = resultadoEl.querySelector(".value");
const descEl = resultadoEl.querySelector(".desc");
const chipEl = resultadoEl.querySelector(".result-chip");

function mostrarResultado(container, texto, valor, tipo = "moeda") {
  const descricao = container.querySelector(".desc");
  const valorResultado = container.querySelector(".value");
  const chip = container.querySelector(".result-chip");

  descricao.textContent = texto;

  if (tipo === "moeda") {
    valorResultado.textContent = `R$ ${valor.toFixed(2).replace(".", ",")}`;
  } else if (tipo === "giro") {
    // Preserva o formato original: três casas decimais, com ponto.
    valorResultado.textContent = valor.toFixed(3);
  } else {
    valorResultado.textContent = valor;
  }

  chip.textContent = "Calculado";
  container.classList.remove("show", "error");
  void container.offsetWidth;
  container.classList.add("show");
}

function mostrarErro(container, texto) {
  const descricao = container.querySelector(".desc");
  const valorResultado = container.querySelector(".value");
  const chip = container.querySelector(".result-chip");

  descricao.textContent = texto;
  valorResultado.textContent = "Valor inválido";
  chip.textContent = "Verifique o valor";
  container.classList.remove("show", "error");
  void container.offsetWidth;
  container.classList.add("show", "error");
}

function calcularPorcentagem(percentual) {
  const valor = Number.parseFloat(valorEl.value);

  if (!Number.isFinite(valor) || valor <= 0) {
    mostrarErro(resultadoEl, "Insira um valor válido maior que zero.");
    valorEl.focus();
    return;
  }

  let final;

  if (percentual === 30) {
    final = valor * 0.7;
    mostrarResultado(resultadoEl, `Desconto de 30% — valor final sobre R$ ${valor.toFixed(2).replace(".", ",")}`, final);
  } else if (percentual === 50) {
    final = valor * 0.5;
    mostrarResultado(resultadoEl, `50% de R$ ${valor.toFixed(2).replace(".", ",")}`, final);
  }
}

document.getElementById("btn50").addEventListener("click", () => calcularPorcentagem(50));
document.getElementById("btn30").addEventListener("click", () => calcularPorcentagem(30));

// Enter calcula 50% por padrão, como no código original.
valorEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter") calcularPorcentagem(50);
});


// CALCULADORA DE GIRO
const valorGiroEl = document.getElementById("valorGiro");
const resultadoGiroEl = document.getElementById("resultadoGiro");

function calcularGiro() {
  const valor = Number.parseFloat(valorGiroEl.value);

  if (!Number.isFinite(valor) || valor <= 0) {
    mostrarErro(resultadoGiroEl, "Insira um valor válido maior que zero.");
    valorGiroEl.focus();
    return;
  }

  // Regra original preservada: giro = valor informado × 30.
  const resultado = valor * 30;
  mostrarResultado(resultadoGiroEl, "O giro desse produto é", resultado, "giro");
}

document.getElementById("btnGiro").addEventListener("click", calcularGiro);

// Enter calcula o giro automaticamente.
valorGiroEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter") calcularGiro();
});


// TEMA CLARO / ESCURO
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

function aplicarTema(tema) {
  root.dataset.theme = tema;
  const temaClaro = tema === "light";
  themeToggle.setAttribute("aria-label", temaClaro ? "Ativar tema escuro" : "Ativar tema claro");
  document.querySelector('meta[name="theme-color"]').content = temaClaro ? "#f3f7fc" : "#0b1220";
}

let temaSalvo = "dark";
try {
  temaSalvo = localStorage.getItem("calculadoras-pro-theme") || "dark";
} catch (erro) {
  // Se o armazenamento estiver bloqueado, o tema escuro padrão continua funcionando.
}
aplicarTema(temaSalvo);

themeToggle.addEventListener("click", () => {
  const novoTema = root.dataset.theme === "dark" ? "light" : "dark";
  aplicarTema(novoTema);
  try {
    localStorage.setItem("calculadoras-pro-theme", novoTema);
  } catch (erro) {
    // A alternância funciona mesmo sem salvar a preferência.
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
