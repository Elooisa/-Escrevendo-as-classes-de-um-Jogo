class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo.toLowerCase(); 
  }

  atacar() {
    let ataque;

    switch (this.tipo) {
      case "mago":
        ataque = "magia";
        break;
      case "guerreiro":
        ataque = "espada";
        break;
      case "monge":
        ataque = "artes marciais";
        break;
      case "ninja":
        ataque = "shuriken";
        break;
      default:
        ataque = "um ataque desconhecido";
    }

    console.log(`o ${this.tipo} atacou usando ${ataque}`);
  }
}


const heroi1 = new Heroi("Khalisse", 1000, "mago");
heroi1.atacar(); 

const heroi2 = new Heroi("Aragorn", 87, "guerreiro");
heroi2.atacar(); 

const heroi3 = new Heroi("Lee", 30, "monge");
heroi3.atacar();