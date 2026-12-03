// class Livros {
//     constructor(titulo,autor,ano,genero) {
//         this.titulo=titulo
//         this.autor=autor
//         this.ano=ano
//         this.genero=genero
//     }
//     apresentarLivro(){
//         return `nome do livro ${this.titulo} o autor é o ${this.autor} foi publicado no ano ${this.ano} e é do genero ${this.genero}`
//     }
// }

// let aArteDaGuerra = new Livros("a arte da guerra", "sun tzu", "1080.a.c", "Estratégia militar")
// console.log(aArteDaGuerra.apresentarLivro());



// let infernoDeDante = new Livros("inferno de dante", "Dante Alighieri", "1304 a 1305", "poema épico")
// //etapa4
// infernoDeDante.genero= "inferno"
// console.log(infernoDeDante.apresentarLivro());

// let aOdisseia = new Livros("A odisseia", "Homero", "VIII ou VII D.C", "Poema épico")
// console.log(aOdisseia.apresentarLivro())


//    Atividade 2


// class Funcionaro {
//     constructor(nome,cargo,salario,horasTrabalhadas) {
        
//         this.nome = nome
//         this.cargo = cargo
//         this.salario = salario
//         this.horasTrabalhadas = horasTrabalhadas

//     }
//     mostrarDados(){
//         return `nome do funcionario ${this.nome} o cargo dele é ${this.cargo} e ele recebe ${this.salario} ele trabaio ${this.horasTrabalhadas} horas`
//     }
//     aumentarSalario(){
//         if (this.salario <= 2000) {
//             this.salario = this.salario + (this.salario*0.10)
//         } if (this.salario > 3000){
//             this.salario = this.salario + (this.salario*0.15)

//         }
//     }
// }

// let funcionario1 = new Funcionaro("zé pequeno","informante da boca",2000,8)
// console.log(funcionario1.mostrarDados());

// funcionario1.aumentarSalario()
// funcionario1.cargo = "traficante pleno"
// console.log(funcionario1.mostrarDados());
// let funcionario2 = new Funcionaro("zé grandap","chefe da boca",4000,8)
// console.log(funcionario2.mostrarDados());

// funcionario2.aumentarSalario()

// console.log(funcionario2.mostrarDados());



//    ATIVIDADE 3


class Jogo {
    constructor(nome,genero,plataforma,horasJogadas,nota) {
        this.nome =nome 
        this.genero = genero
        this.plataforma = plataforma
        this.horasJogadas = horasJogadas
        this.nota = nota
    }
    mostrarJogo(){
        return `nome: ${this.nome}\n genero: ${this.genero}\n plataforma: ${this.plataforma}\n horas jogadas: ${this.horasJogadas}\n nota: ${this.nota} `
    }
    registarHoras(horasrecebidas){
        this.horasJogadas = this.horasJogadas+horasrecebidas

    }
    avaliarJogo(novaNota){
        if (novaNota< 0 || novaNota> 10) {
            console.log("invalida");
            return false
            
            
        }else{ 
            this.nota=novaNota

        }

    }
}

// jogo = new Jogo ("Mario", "plataforma", "nintendo", 2, 1)

// console.log(jogo.mostrarJogo());

// jogo.registarHoras(3)

// console.log(jogo.mostrarJogo());

// jogo.avaliarJogo(10)

// console.log(jogo.mostrarJogo());

//        etapa 5 e 6

jogo1 = new Jogo ("CS2", "fps", "pc", 3000, 8)
jogo2 = new Jogo ("undertale", "rpg", "pc", 202, 10)
jogo3 = new Jogo ("the witcher", "fantasia/rpg", "pc", 1500, 8)
console.log(jogo1.mostrarJogo());
console.log(jogo2.mostrarJogo());
console.log(jogo3.mostrarJogo());

jogo1.registarHoras(5)
jogo2.registarHoras(12)

console.log(jogo1.mostrarJogo());
console.log(jogo2.mostrarJogo());
console.log(jogo3.mostrarJogo());

jogo1.avaliarJogo(9)
jogo2.avaliarJogo(11)

console.log(jogo1.mostrarJogo());
console.log(jogo2.mostrarJogo());
console.log(jogo3.mostrarJogo());

jogo3.horasJogadas = 2
console.log(jogo3.mostrarJogo());
