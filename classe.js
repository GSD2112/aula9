//criando class

class Pessoas {
    constructor(nomePessoa, idadePessoa, alturaPessoa, sexoPessoa, corPessoa, ) {
        this.nome = nomePessoa
        this.idade = idadePessoa
        this.altura = alturaPessoa
        this.sexo = sexoPessoa
        this.cor = corPessoa
    }
    quemSouEu() {
        return `OI, eu sou ${this.nome} tenho ${this.idade} de idade, tenho ${this.altura} de altura, meu sexo é ${this.sexo}, e sou ${this.cor}`
    }
    atualizarNome (novoNome){
        
        if (novoNome == "") {
            console.log("informe um nome valido");
            return false
        }      
          this.nome = novoNome

    }

    aualizarEndereço(lougradouro, nCasa){
        if(lougradouro != "" && nCasa >= 0){
            this.lougradouro = lougradouro
            this.nCasa = nCasa
        }else{
            console.log("endereço nao cadastrado, por obrigação revise");
            
        }   
    }
    ondeMoro(){
        return (`eu moro na rua ${this.lougradouro} no numero ${this.nCasa}`)
    }
}

let pessoa1 = new Pessoas("Guilherme", 18, 1.78, "Masculino", "Branco")
let pessoa2 = new Pessoas("Ana", 23, 1.65, "feminino", "negra")

console.log(pessoa2.quemSouEu());

pessoa1.atualizarNome ("Marcos")
console.log(pessoa1.quemSouEu());


pessoa1.aualizarEndereço("Inferno", 67)

console.log(pessoa1.ondeMoro());

