// let nomepokemon1 = "charizard"
// let nomepokemon2 = "gengar"
// let nomepokemon3 = "alakazan"
// let nomepokemon4 = "gyarados"
// let nomepokemon5 = "nidoquen"
// let nomepokemon6 = "snorlox"


// let tipopokemon1 = "fogo"
// let tipopokemon2 = "fantasma"
// let tipopokemon3 = "psiquico"
// let tipopokemon4 = "aquatico"
// let tipopokemon5 = "normal"
// let tipopokemon6 = "normal"

// console.log (`meu pokemon favorito é ${nomepokemon2} ele é do tipo ${tipopokemon2}`)

let pokemon2 ={
    nome: "gengar",
    tipo: "fantasma",
    habilidade: "shadow ball",

    apresentacao: () =>{
        return `meu pokemon é o: ${pokemon2.nome} \n ele é do tipo: ${pokemon2.tipo} \n e a habilidade fodastica dele é o: ${pokemon2.habilidade}`
    }
}

console.log(pokemon2.apresentacao ());
