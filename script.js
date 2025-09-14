// Preços dos produtos
const precos = {
  '08': 8,
  '10': 10,
  '12': 12,
  '15': 15,
  '20': 20,
  '23': 23,
  '25': 25,
  '28': 28,
  '38': 38,
  '40': 40,
};

// Objeto para armazenar as quantidades de cada produto
const quantidades = {
  '08': 0,
  '10': 0,
  '12': 0,
  '15': 0,
  '20': 0,
  '23': 0,
  '25': 0,
  '28': 0,
  '38': 0,
  '40': 0,
};

const inputTotalPlaceholder = document.getElementById('totalPlaceholder');
const h1Total = document.getElementById('h1Total');

// Função que atualiza o placeholder com a fórmula do cálculo
function atualizarPlaceholder() {
  let expressao = '';
  for (const valor in quantidades) {
    if (quantidades[valor] > 0) {
      if (expressao !== '') {
        expressao += ' + ';
      }
      expressao += `(${precos[valor]} * ${quantidades[valor]})`;
    }
  }
  inputTotalPlaceholder.value = expressao;
}

// Aumenta a quantidade de um produto
function mais(valor) {
  let labelValor = valor.toString();
  if (valor < 10) {
    labelValor = `0${valor}`; // Adiciona o '0' para os números de 1 a 9
  }
  quantidades[labelValor]++;
  document.getElementById(`label-${labelValor}`).innerText = quantidades[labelValor];
  atualizarPlaceholder();
}

function menos(valor) {
  let labelValor = valor.toString();
  if (valor < 10) {
    labelValor = `0${valor}`;
  }
  if (quantidades[labelValor] > 0) {
    quantidades[labelValor]--;
    document.getElementById(`label-${labelValor}`).innerText = quantidades[labelValor];
    atualizarPlaceholder();
  }
}

// Calcula o valor total e atualiza o h1
function calcular() {
  let total = 0;
  for (const valor in quantidades) {
    total += precos[valor] * quantidades[valor];
  }
  h1Total.innerText = total;
}

function limpar() {
    window.location.reload();
}

// Inicializa o placeholder
window.onload = atualizarPlaceholder;