class hero{
    constructor(nome, idade, tipo){
        this.nome = nome
        this.idade = idade
        this.tipo = tipo
    }

    atacar(){
        let ataque = ""
        if(this.tipo === "guerreiro"){
            ataque = "espada"
        } else if(this.tipo === "mago"){
            ataque = "magia"
        } else if(this.tipo === "monge"){
            ataque = "artes marciais"
        } else if(this.tipo === "ninja"){
            ataque = "shuriken"
        } else{
            ataque = "não identificado"
        }
        console.log(`o ${this.tipo} atacou usando ${ataque}`)
    }
}

let heroi = new hero("Azargad", 66, "mago")
heroi.atacar()
heroi = new hero("Odin", 33, "monge")
heroi.atacar()
heroi = new hero("Thor", 25, "guerreiro")
heroi.atacar()
heroi = new hero("Chan", 29, "ninja")
heroi.atacar()