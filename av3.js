const fs = require("fs");

// ==============================
// "BANCO DE DADOS" (10 LIVROS)
// ==============================
const livros = [
  {
    titulo: "Alice no País das Maravilhas",
    autor: "Lewis Carroll",
    ano: 1865,
    paginas: 200,
    sinopse: "Uma garota cai em um mundo fantástico cheio de criaturas curiosas.",
    preco: 39.9
  },
  {
    titulo: "Peter Pan",
    autor: "J.M. Barrie",
    ano: 1911,
    paginas: 240,
    sinopse: "O menino que nunca cresce vive aventuras na Terra do Nunca.",
    preco: 34.9
  },
  {
    titulo: "O Pequeno Príncipe",
    autor: "Antoine de Saint-Exupéry",
    ano: 1943,
    paginas: 96,
    sinopse: "Uma história sobre amizade e amor.",
    preco: 29.9
  },
  {
    titulo: "Rapunzel",
    autor: "Irmãos Grimm",
    ano: 1812,
    paginas: 150,
    sinopse: "Uma jovem vive presa em uma torre.",
    preco: 27.9
  },
  {
    titulo: "A Pequena Sereia",
    autor: "Hans Christian Andersen",
    ano: 1837,
    paginas: 180,
    sinopse: "Uma sereia sonha em viver entre humanos.",
    preco: 29.9
  },
  {
    titulo: "Pai Rico, Pai Pobre",
    autor: "Robert Kiyosaki",
    ano: 1997,
    paginas: 336,
    sinopse: "Lições sobre educação financeira.",
    preco: 59.9
  },
  {
    titulo: "O Príncipe",
    autor: "Maquiavel",
    ano: 1532,
    paginas: 160,
    sinopse: "Estratégias políticas e de poder.",
    preco: 39.9
  },
  {
    titulo: "As 48 Leis do Poder",
    autor: "Robert Greene",
    ano: 1998,
    paginas: 480,
    sinopse: "Leis para alcançar poder.",
    preco: 69.9
  },
  {
    titulo: "O Poder do Hábito",
    autor: "Charles Duhigg",
    ano: 2012,
    paginas: 408,
    sinopse: "Como os hábitos funcionam.",
    preco: 54.9
  },
  {
    titulo: "Café com Deus Pai",
    autor: "Júnior Rostirola",
    ano: 2022,
    paginas: 424,
    sinopse: "Reflexões sobre fé.",
    preco: 49.9
  }
];

// ==============================
// 1. SALVAR JSON
// ==============================
function salvarJSON(lista) {
  fs.writeFileSync("livros.json", JSON.stringify(lista, null, 2));
}

// ==============================
// 2. LER JSON
// ==============================
function lerJSON() {
  const dados = fs.readFileSync("livros.json", "utf-8");
  return JSON.parse(dados);
}

// ==============================
// 3. MOSTRAR ORGANIZADO
// ==============================
function mostrarLivros(lista) {
  console.log("\n LIVROS:");
  lista.forEach(livro => {
    console.log("------------------");
    console.log("Título:", livro.titulo);
    console.log("Autor:", livro.autor);
    console.log("Preço: R$", livro.preco);
  });
}

// ==============================
// 4. ADICIONAR LIVRO
// ==============================
function adicionarLivro(lista, novoLivro) {
  lista.push(novoLivro);
  return lista;
}

// ==============================
// 5. FILTRAR POR PREÇO
// ==============================
function filtrarPorPreco(lista, valor) {
  return lista.filter(livro => livro.preco < valor);
}

// ==============================
// 6. APLICAR DESCONTO
// ==============================
function aplicarDesconto(lista, percentual) {
  return lista.map(livro => {
    return {
      ...livro,
      preco: Number((livro.preco * (1 - percentual / 100)).toFixed(2))
    };
  });
}

// ==============================
// EXECUÇÃO
// ==============================

// salva banco inicial
salvarJSON(livros);

// lê
let dados = lerJSON();

// mostra
mostrarLivros(dados);

// adiciona novo
dados = adicionarLivro(dados, {
  titulo: "Novo Livro",
  autor: "Autor Teste",
  ano: 2024,
  paginas: 100,
  sinopse: "Teste",
  preco: 25.0
});

// SALVA DE NOVO 
salvarJSON(dados);

// filtra
let baratos = filtrarPorPreco(dados, 50);
console.log("\n Baratos:");
mostrarLivros(baratos);

// desconto
let desconto = aplicarDesconto(dados, 10);
console.log("\n Com desconto:");
mostrarLivros(desconto);