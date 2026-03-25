const prompt = require("prompt-sync")();
///////////////////exempro :////////////////////////////

// const pessoa = {
//     nome: "João",
//     idade: 16,
//     falar: function () {
//         console.log("Ola, meu nome é " + this.nome + "e minha idade ?  tenho " + this.idade + " anos");
//     }
// }
// pessoa.falar()

////////////////exercicio 1 : Crie um objeto pessoa com nome e idade e mostre os valores no console.

// const pessoa = {
//     nome: "João",
//     idade: 16,
//     falar: function () {
//         console.log("Ola, meu nome é " + this.nome + "e minha idade ?  tenho " + this.idade + " anos");
//     }
// }
// let Nome2 = prompt("\nentre com o seu nome :")
// let IdadeOf = prompt("\nentre com a sua idade :")
// pessoa.nome = Nome2;
// pessoa.idade = IdadeOf;
// pessoa.falar()

////////////////exercicio 2: Crie um objeto carro com marca, modelo e ano e mostre a frase "Carro: Ford Ka - 2015".
// const carro = {
//     marca: "Ford",
//     modelo: "Ka",
//     anoDf: 2015,
//     Carro: function () {
//         console.log("\nCarro : " + this.marca + " " + this.modelo + " - "+this.anoDf );
//     }
// }

// let marcaC = prompt("Entre com a marca do carro :")
// let modeloC = prompt("Entre com o modelo do carro:")
// let anoDF = prompt("Entre com o ano de fabricação :")
// carro.marca = marcaC;
// carro.modelo = modeloC;
// carro.anoDf = anoDF;

// carro.Carro()
////////////////exercicio 3:  Altere o valor da propriedade preço no objeto produto de 50 para 80.

// const preco = {
//     precoProduto: 50,
//     nomeProduto: "assasin´s creed IV black flag",
//     Resultado: function () {
//         console.log("\nO preço da propriedade é de " + this.precoProduto + ", e o nome é " + this.nomeProduto);
//     }
// }
// preco.precoPropriedade = 80;
// preco.Resultado()
////////////////exercicio 4:  Adicione a propriedade nota no objeto aluno que possui apenas o nome.

// const nota = {
//     nomeAluno: "josé",
//     notaAluno: 0,
//     Resultado: function () {
//         console.log("\no nome do aluno é  " + this.nomeAluno + ", e a nota é " + this.notaAluno);
//     }
// }
// nota.precoPropriedade = 10;
// nota.Resultado()

////////////////exercicio 5:  Acesse as propriedades de um objeto usando notação ponto e colchetes.

// const nota = {
//     nomeAluno: "josé",
//     notaAluno: 0,
//     Resultado: function () {
//         console.log("\n" + this.nomeAluno + ", e a nota é " + this.notaAluno);
//     }
// }
// console.log(nota["notaAluno"])

////////////////exercicio 6:                 Crie um objeto pessoa com um método falar() que mostre "Olá!".

// const pessoa2 = {
//     falar: function() {
//         console.log("Olá!");
//     }
// };
// pessoa2.falar();
////////////////exercicio 7:

// const pessoa3 = {
//     nome: "João",
//     falar: function() {
//         console.log("Meu nome é " + this.nome);
//     }
// };

// pessoa3.falar();

////////////////exercicio 8:

// const produto2 = {
//     nome: "Celular",
//     preco: 1000,
//     desconto: function(porcentagem) {
//         this.preco -= this.preco * (porcentagem / 100);
//     }
// };

// produto2.desconto(10);
// console.log(produto2.preco);

////////////////exercicio 9:

// const aluno2 = {
//     nome: "Lucas",
//     notas: [7, 8, 9]
// };

// console.log(aluno2.notas);

////////////////exercicio 10:

// for (let chave in aluno2) {
//     console.log(chave, aluno2[chave]);
// }

////////////////exercicio 11:

// const aluno3 = {
//     nome: "Ana",
//     notas: [8, 9, 10],
//     media: function() {
//         let soma = this.notas.reduce((a, b) => a + b, 0);
//         return soma / this.notas.length;
//     }
// };

// console.log(aluno3.media());

////////////////exercicio 12:

// const alunos = [
//     { nome: "A", nota: 8 },
//     { nome: "B", nota: 5 },
//     { nome: "C", nota: 7 }
// ];

// const aprovados = alunos.filter(a => a.nota >= 7);
// console.log(aprovados);

////////////////exercicio 13:

// const contaBancaria = {
//     saldo: 1000,
//     depositar(valor) {
//         this.saldo += valor;
//     },
//     sacar(valor) {
//         this.saldo -= valor;
//     }
// };
////////////////exercicio 14:

// const usuario = {
//     nome: "Pedro",
//     logado: false,
//     login() {
//         this.logado = true;
//     },
//     logout() {
//         this.logado = false;
//     }
// };
////////////////exercicio 15:

// const pessoa4 = {
//     nome: "Carlos",
//     endereco: {
//         cidade: "Porto Alegre",
//         estado: "RS"
//     }
// };

// console.log(pessoa4.endereco.cidade);

////////////////exercicio 16:

// const produtos = [
//     { nome: "TV", preco: 200 },
//     { nome: "Mouse", preco: 50 }
// ];

// const caros = produtos.filter(p => p.preco > 100);
// console.log(caros);

////////////////exercicio 17:

// const sistema = {
//     usuarios: [],

//     adicionarUsuario(nome) {
//         if (!this.usuarios.includes(nome)) {
//             this.usuarios.push(nome);
//         }
//     },

//     listarUsuarios() {
//         console.log(this.usuarios);
//     }
// };

////////////////exercicio 18:

// const carrinho = {
//     produtos: [],

//     adicionar(produto) {
//         this.produtos.push(produto);
//     },

//     remover(nome) {
//         this.produtos = this.produtos.filter(p => p.nome !== nome);
//     },

//     total() {
//         return this.produtos.reduce((soma, p) => soma + p.preco, 0);
//     }
// };
////////////////exercicio 19:

// const escola = {
//     alunos: [],

//     adicionar(nome, notas) {
//         this.alunos.push({ nome, notas });
//     },

//     media(aluno) {
//         let soma = aluno.notas.reduce((a, b) => a + b, 0);
//         return soma / aluno.notas.length;
//     },

//     aprovados() {
//         return this.alunos.filter(a => this.media(a) >= 7);
//     }
// };
////////////////exercicio 20:

// const banco = {
//     contas: [],

//     criarConta(nome, saldo) {
//         this.contas.push({ nome, saldo });
//     },

//     transferir(de, para, valor) {
//         const origem = this.contas.find(c => c.nome === de);
//         const destino = this.contas.find(c => c.nome === para);

//         if (origem && destino && origem.saldo >= valor) {
//             origem.saldo -= valor;
//             destino.saldo += valor;
//         }
//     }
// };

