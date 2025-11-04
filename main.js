// Classe base
function Personagem(nome, raca, poder, coragem) {
    this.nome = nome;
    this.raca = raca;
    this.poder = poder;
    this.coragem = coragem;

    this.status = function () {
        console.log(`${this.nome} | Raça: ${this.raca} | Poder: ${this.poder} | Coragem: ${this.coragem}`);
    };

    this.batalha = function () {
        console.log(`${this.nome} entra em batalha com coragem nível ${this.coragem}.`);
    };
}

// Classe herdeira 1 
function Elfo(nome) {
    Personagem.call(this, nome, 'Elfo', 900, 700);

    this.arma = function () {
        console.log(`${this.nome} dispare flechas com precisão élfica.`);
    };
}

// Classe herdeira 2
function Anao(nome) {
    Personagem.call(this, nome, 'Anão', 700, 850);

    this.arma = function () {
        console.log(`${this.nome} utiliza um machado como arma.`);
    };
}

// Classe herdeira 3 
function Humano(nome) {
    Personagem.call(this, nome, 'Humano', 650, 900);

    this.arma = function () {
        console.log(`${this.nome} mantem o controle emocional da companhia.`);
    };
}

// Instâncias
const legolas = new Elfo('Legolas');
const gimli = new Anao('Gimli');
const aragorn = new Humano('Aragorn');

// Métodos
legolas.status();
legolas.batalha();
legolas.arma();

console.log('----------------');

gimli.status();
gimli.batalha();
gimli.arma();

console.log('----------------');

aragorn.status();
aragorn.batalha();
aragorn.arma();

