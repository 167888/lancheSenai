const selectLanche = document.getElementById('select-lanche')
const selectBebida = document.getElementById('select-bebida')
const CEP = document.getElementById('cep-input')
const total = document.getElementById('total')

class Lanche {
  constructor(nome, preco, index) {
    this.nome = nome;
    this.preco = preco;
    this.index = index;
  }
}

const lanches = [
  new Lanche('Combo Pastel', 16, 1),
  new Lanche('Pastel', 7, 2),
  new Lanche('Pizza P', 29.99, 3),
  new Lanche('Pizza M', 49.99, 4),
  new Lanche('Pizza G', 59.99, 5),
  new Lanche('Pizza XG', 69.99, 6),
  new Lanche('Porção Batata', 22.5, 7),
  new Lanche('Xis', 18, 8),
  new Lanche('Hamburguer', 39.99, 9),
  new Lanche('Coca-Cola Lata 350ml', 6, 14),
  new Lanche('Coca-Cola 600ml', 7, 15),
  new Lanche('Coca-Cola 2L', 10, 16),
  new Lanche('Pepsi 600ml', 6.5, 17),
  new Lanche('Petit Gateau', 20, 12),
  new Lanche('Pizza doce', 27.99, 10),
  new Lanche('Ala minuta', 24.90, 13),
  new Lanche('Morango do amor', 6, 11),
  new Lanche('Água 500ml', 3, 18)
]

function gerarQRCode() {
  const numPedido = Math.ceil(Math.random() * 1000);
  const lancheIndex = Number(selectLanche.value);
  const bebidaIndex = Number(selectBebida.value);

  const lancheSelecionado = lanches.find(l => l.index === lancheIndex);
  const bebidaSelecionada = lanches.find(l => l.index === bebidaIndex);

  const precoLanche = lancheSelecionado ? lancheSelecionado.preco : 0;
  const precoBebida = bebidaSelecionada ? bebidaSelecionada.preco : 0;

  const totalFinal = precoLanche + precoBebida;

  const qrcode = document.getElementById('qrcode');
  const data = encodeURIComponent(`Pedido n° ${numPedido} \nValor Total: R$ ${totalFinal.toFixed(2).replace('.', ',')} \nPix: 03999052007`);
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${data}`;

  qrcode.setAttribute('src', qrUrl);
}

function pedir() {
  const msgPedido = document.getElementById('msg-pedido');
  const cepInput = document.getElementById('cep-input');
  cepInput.value = '';

  const lancheIndex = Number(selectLanche.value);
  const bebidaIndex = Number(selectBebida.value);

  const lancheSelecionado = lanches.find(l => l.index === lancheIndex);
  const bebidaSelecionada = lanches.find(l => l.index === bebidaIndex);

  if (lancheSelecionado && bebidaSelecionada) {
    setTimeout(() => {
      msgPedido.classList.remove('d-none');
    }, 1000);

    gerarQRCode();

    selectLanche.selectedIndex = 0;
    selectBebida.selectedIndex = 0;

    atualizarTotal();
  }
}

CEP.addEventListener('focusout', () => {
  const cep = CEP.value;
  const localidade = document.getElementById('localidade');
  const bairro = document.getElementById('bairro');
  const logradouro = document.getElementById('logradouro');
  const local = document.getElementById('local');

  fetch(`https://viacep.com.br/ws/${cep}/json/`)
    .then(response => response.json())
    .then(data => {
      if (data.erro) {
        alert('CEP não encontrado.');
        return;
      }

      localidade.textContent = data.localidade;
      bairro.textContent = data.bairro;
      logradouro.textContent = data.logradouro;

      local.classList.remove('d-none');
    });
});

function atualizarTotal() {
  const lancheIndex = Number(selectLanche.value);
  const bebidaIndex = Number(selectBebida.value);

  const lancheSelecionado = lanches.find(l => l.index === lancheIndex);
  const bebidaSelecionada = lanches.find(l => l.index === bebidaIndex);

  const precoLanche = lancheSelecionado ? lancheSelecionado.preco : 0;
  const precoBebida = bebidaSelecionada ? bebidaSelecionada.preco : 0;

  const totalFinal = precoLanche + precoBebida;

  total.textContent = `R$ ${totalFinal.toFixed(2).replace('.', ',')}`;
}

selectLanche.addEventListener('change', atualizarTotal);
selectBebida.addEventListener('change', atualizarTotal);

document.getElementById('searchInput').addEventListener('input', function () {
  const query = this.value.toLowerCase();
  const items = document.querySelectorAll('#itemList li');

  items.forEach(item => {
    const text = item.textContent.toLowerCase();
    item.style.display = text.includes(query) ? '' : 'none';
  });
});
