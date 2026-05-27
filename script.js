let introducao = prompt("Olá aventureiro! Antes de começar essa jornada preciso que você me diga seu nome")
alert("Bem-vindo " + introducao + "! Agora vamos começar a aventura!")

alert("Aventureiro você é um grande guerreiro vinking que precisa derrotar os inimigos para proteger sua vila, mas para isso vc precisa escolher sua arma e sua armadura, escolha sabiamente para não morrer na primeira batalha! (você tem 10 pontos para gastar entre armas e armaduras)");

// ESCOLHAS
let pontos = 10

// ARMA ESCOLHIDA 
let armaEscolhida = ""
let dano = 0

// LISTA DE ARMAS 

let armas = { 
    1: { nome: "Espada", custo: 5, dano: 8},
    2: { nome: "Arco", custo: 7, dano: 16},
    3: { nome: "Adaga", custo: 3, dano: 4}
}

// FUNCA ESCOLHER ARMA 
function escolhaArma() {
    while (true) {
        let opcao = prompt(
            introducao + ", você começa essa aventura com uma arma nível 1, qual deseja escolher?\n" +
            "1- Espada--5 pontos (dano:8)\n" +
            "2- Arco--7 pontos (dano: 16)\n" +
            "3- Adaga--3 pontos (dano: 4)\n" +
            "pontos disponíveis" + pontos
        )

        let escolha = armas[opcao]

        if (escolha && pontos >= escolha.custo) {
            armaEscolhida = escolha.nome 
            dano = escolha.dano
            pontos -= escolha.custo
            break
        } else {
            alert("Opção inválida ou pontos insuficientes, por favor escolha uma opção válida.")
        }
    }
}

escolhaArma()

alert("Você escolheu: " + armaEscolhida + "\nPontos restantes: " + pontos)


// ARMADURA 
let armaduraEscolhida = ""
let defesa = 0

// LISTA DE ARMADURAS 

let armaduras = {
    1: {nome: "Armadura de couro", custo: 2, defesa: 2},
    2: {nome: "Armadura de ferro", custo: 4, defesa: 4},
    3: {nome: "Armadura de aço", custo: 6, defesa: 6}

}

// FUNÇÃO ESCOLHA ARMADURA 
function escolhaArmadura () {
    while (true) {
        let outraOpcao = prompt (
              introducao + ", você também começará com uma armadura nível 1, qual deseja escolher?\n" +
            "1- Armadura de couro--2 pontos (defesa: 2)\n" +
            "2- Armadura de ferro--4 pontos (defesa: 4)\n" +
            "3- Armadura de aço--6 pontos (defesa: 6)\n" +
            "pontos disponíveis" + pontos
        
        )

        let outraEscolha = armaduras[outraOpcao]

        if (outraEscolha && pontos >= outraEscolha.custo) {

            armaduraEscolhida = outraEscolha.nome
            defesa = outraEscolha.defesa
            pontos -= outraEscolha.custo
            break
        } else {
             alert("Opção inválida ou pontos insuficientes, por favor escolha uma opção válida.")
        }
    }
}


escolhaArmadura()

alert("Você escolheu: " + armaduraEscolhida + "\nPontos restantes:" + pontos)


// PRIMEIRA FASE 

let vida = 100
let vidaInimigo = 30
let danoInimigo = 10
let defesaInimigo = 2

alert("Muito bem " + introducao + ", você escolheu a arma " + armaEscolhida + " e a armadura " + armaduraEscolhida + ". Agora vamos para a primeira batalha!") 
alert("Antes de começar saiba que você é um guerreiro nível 1 e tem 100 pontos de vida, caso durate a jornada esse pontos de vida zerarem a jornada sera encerrada")
alert("Mas " + introducao + ", não se preocupe durante sua aventura seu nível e sua vida irão aumentar dependendo de suas escolhas e vitórias, porém cuidado pois os inimigos também ficarão mais fortes a cada batalha, então escolha sabiamente suas ações para sobreviver e proteger sua vila!")
alert("Agora vamos começar, prepare-se para enfrentar os inimigos e proteger sua vila! Boa sorte, aventureiro " + introducao + "!")
alert("Você está caminhando pela floresta quando de repente é atacado por um grupo de bandidos! Eles estão armados e prontos para lutar. O que você faz?")


// BATALHA FASE 1 

let defesaInimigoTurno = 0

function batalhaUm () {

    while (vida > 0 && vidaInimigo > 0) {
        
        let defesaJogadorTurno = 0

        let acao = prompt(
            "Sua vida:" + vida +
            "\nVida Inimigo:" + vidaInimigo +
            "\n1- Atacar\n2- Fugir\n3- Defender"
        )
// ACAO JOGADOR 

        if (acao == "1") {

        let danoFinal = dano - (defesaInimigo + defesaInimigoTurno) 
        if (danoFinal < 0) danoFinal = 0

            vidaInimigo -= danoFinal

        alert("Você ataca o inimigo com sua " + armaEscolhida + " e causa " + danoFinal + " de dano! O inimigo tem " + vidaInimigo + " pontos de vida restantes.")

    } else if (acao == "2") {

        let rolagemFuga = Math.floor(Math.random() * 10)

        alert("Você tentou fugir... (número sorteado: " + rolagemFuga + ")")
        
        if (rolagemFuga % 2 == 0) {
            alert("Você conseguiu fugir com sucesso!")
            break;
        } else {
            alert("Você falhou em fugir! O inimigo aproveita a oportunidade para atacar!")
        }
    } else if (acao == "3") {

        alert("Você levanta a sua guarda para se preparar para receber o próximo golpe, aumentando sua defesa em 2 pontos por um turno!")
        defesaJogadorTurno = 2

       
    } else {
        alert("Opção inválida, por favor escolha uma ação válida.")
        continue
    }

    // AÇÃO INIMIGO 

    if (vidaInimigo > 0) {

        defesaInimigoTurno = 0
        
        let rolagemInimigo = Math.floor(Math.random() * 100)
        alert("Rolagem do inimigo: " + rolagemInimigo)

        if (rolagemInimigo <= 30) {

            alert("O inimigo erra o ataque!")

        } else if (rolagemInimigo <= 70) {
            alert("O inimigo acerta o ataque!")

            let danoRecebido = danoInimigo - (defesa + defesaJogadorTurno)

            if (danoRecebido < 0) danoRecebido = 0

            vida -= danoRecebido

            alert("O inimigo te ataca e causa " + danoRecebido + " de dano! Você tem " + vida + " pontos de vida restante.")

        } else {
            alert("O inimigo prepara para se defender, aumentando sua defesa em 2 pontos por um turno!")
            defesaInimigoTurno = 2
        }

    }

     if (vida <= 0) {
        alert("Você foi derrotado pelos bandidos... A vila está em perigo! Fim de jogo.");
    } else if (vidaInimigo <= 0) {
        alert("Parabéns " + introducao + "! Você derrotou os bandidos e protegeu sua vila! Agora vamos continuar a aventura (você ganhou 24 pontos).");
        pontos += 24
    }

    }
}

batalhaUm ()




 alert("Ótimo! Mas antes da próxima batalha você precisa fazer melhorias nos seus equipamentos e/ou melhorar a sua vida para enfrentar inimigos mais fortes! Você tem " + pontos + " pontos para gastar entre melhorias de arma, armadura e vida. Escolha sabiamente!");


//  UP

function upgrade () {
    // MELHORAR VIDA 

     let melhorarVida = prompt(
            "Você quer aumentar sua vida?\n" +
            "1- Sim (custa 10 pontos, aumenta 20 pontos de vida)\n" +
            "2- Não"
        );

        if (melhorarVida == "1" && pontos >= 10) {
            vida += 20;
            pontos -= 10;
            alert("Sua vida aumentou para " + vida + " pontos! Pontos restantes: " + pontos);
        } else if (melhorarVida == "1") {
            alert("Pontos insuficientes")
        }
        
        // MELHORAR ARMA 

        let melhorarArma = prompt(
            "Você quer melhorar sua arma?\n" +
            "1- Sim (custa 12 pontos, aumenta o dano em 5 pontos)\n" +
            "2- Não"
        );
         if (melhorarArma == "1" && pontos >= 12) {

            dano += 5;
            pontos -= 12;
            alert("dano agora:" + dano)
        } else if (melhorarArma == "1") {
            alert("Pontos insuficientes!");
        }

        // MELHORAR ARMADURA 

        let melhorarArmadura = prompt(
            "Você quer melhorar sua armadura?\n" +
            "1- Sim (custa 12 pontos, aumenta a defesa em 3 pontos)\n" +
            "2- Não"
        );
        if (melhorarArmadura == "1" && pontos >= 12) {
            defesa += 3;
            pontos -= 12;
            alert("Sua armadura melhorou! Defesa aumentada em 3 pontos. Pontos restantes: " + pontos);
        }

}

 upgrade () 

 function batalhaDois() {
    let vidaInimigo = 60
    let danoInimigo = 12
    let defesaInimigo = 4
   let defesaInimigoTurno = 0
   
   alert(" Durante sua vigia na floresta, você escuta barulhos estranhos até que se encontra com um guerreiro espião de outra vila! Prepare-se para a batalha!");
    
    alert(" Você avista o espiâo antes que ele te veja, assim, tendo uma vantagem em ataques furtivos e de fugir, o que deseja fazer " + introducao + "?")

   while (vida > 0 && vidaInimigo > 0) {

       let defesaJogadorTurno = 0


         let acao = prompt( 
            "Sua vida: " + vida +
            "\nVida do espião: " + vidaInimigo +
"\n1- Atacar furtivamente (mais dois pontos de dano)\n" +
"2- Fugir(caso não consiga você pode tentar outra vez)\n" +
"3- Defender"
     )


     if (acao == "1") {

        let bonusFurtivo = Math.floor(dano * 0.3)
        let danoFinal = (dano + bonusFurtivo) - (defesaInimigo + defesaInimigoTurno)
        if (danoFinal < 0) danoFinal = 0

        vidaInimigo -= danoFinal

        alert("Você ataca furtivamente o espião com sua " + armaEscolhida + " e causa " + danoFinal + " de dano! O espião tem " + vidaInimigo + " pontos de vida restantes.")
    
    } else if (acao == "2") {

        let rolagemFuga = Math.floor(Math.random() * 10)

         alert("Você tentou fugir... (número sorteado: " + rolagemFuga + ")")

         if (rolagemFuga % 2 == 0) {
              alert("Você conseguiu fugir com sucesso!")
              break
         } else {

            let segundaRolagem = Math.floor(Math.random() * 10)

              alert("Você tentou fugir, mas quase falhou! como você estava furtivo, guerreiro " + introducao + ", você tem uma segunda chance de fugir! (número sorteado: " + segundaRolagem + ")");
           
              if (segundaRolagem % 2 == 0) {

                alert("Você conseguiu fugir com sucesso!");
                break;
            } else {
                alert("Você falhou em fugir novamente! Prepare-se!");
            }
         }
     } else if (acao == "3") {

         alert("Você levanta a sua guarda para se preparar para receber o próximo golpe, aumentando sua defesa em 2 pontos por um turno!")
         defesaJogadorTurno = 2
     } else {
         alert("Opção inválida, por favor escolha uma ação válida.");
         continue;
     }

    
    // ACAO INIMIGO 
    if (vidaInimigo > 0) {

        defesaInimigoTurno = 0
        
        let rolagemInimigo = Math.floor(Math.random() * 100);
        alert("Rolagem do Inimigo: " + rolagemInimigo);

        if (rolagemInimigo <= 30) {

            alert("O espião erra o ataque!");

        } else if (rolagemInimigo <= 70) {

            alert("O espião acerta o ataque!");
            let danoRecebido = danoInimigo - (defesa + defesaJogadorTurno);
            if (danoRecebido < 0) danoRecebido = 0;

            vida -= danoRecebido;

            if (vida < 0) vida = 0;

            alert("O espião te ataca e causa " + danoRecebido + " de dano! Você tem " + vida + " pontos de vida restantes.");

        } else {

            alert("O espião prepara para se defender, aumentando sua defesa em 2 pontos por um turno!");
            defesaInimigoTurno = 2;
        }
    }
}

    if (vida <= 0) {
        alert("Você foi derrotado!")
    } else if (vidaInimigo <= 0) {
         alert("Parabéns " + introducao + "! Você derrotou o espião e protegeu sua vila! Agora vamos continuar a aventura (você ganhou 30 pontos).")
         pontos += 30
    }
 }


 batalhaDois() 

 upgrade ()

//  FASE 3 

function batalhaTres() {
    let vidaInimigo = 120
    let danoInimigo = 18
    let defesaInimigo = 6
    let defesaInimigoTurno = 0

    alert(" Um CHEFE surge diante de você!")
    alert("É o comandante inimigo, o mais forte guerreiro que você já enfrentou!")

    while (vida > 0 && vidaInimigo > 0) {

        let defesaJogadorTurno = 0

        let acao = prompt(
            "Sua vida: " + vida +
            "\nVida do BOSS: " + vidaInimigo +
            "\n1- Atacar\n2- Fugir (muito difícil)\n3- Defender"
        )

        // JOGADOR
        if (acao == "1") {

            let danoFinal = dano - (defesaInimigo + defesaInimigoTurno)
            if (danoFinal < 0) danoFinal = 0

            vidaInimigo -= danoFinal

            alert("Você causou " + danoFinal + " de dano!")

        } else if (acao == "2") {

            let fuga = Math.floor(Math.random() * 10)

            if (fuga == 0) {
                alert(" Você conseguiu fugir do BOSS!")
                break
            } else {
                alert(" Falhou! O BOSS te pune!")
            }

        } else if (acao == "3") {

            defesaJogadorTurno = 3
            alert(" Defesa aumentada!")

        } else {
            alert("Opção inválida!")
            continue
        }

        // INIMIGO (BOSS)
        if (vidaInimigo > 0) {

            defesaInimigoTurno = 0

            let rolagem = Math.floor(Math.random() * 100)

            if (rolagem <= 40) {

                // ATAQUE NORMAL
                let danoRecebido = danoInimigo - (defesa + defesaJogadorTurno)
                if (danoRecebido < 0) danoRecebido = 0

                vida -= danoRecebido

                alert("O BOSS te ataca e causa " + danoRecebido)

            } else if (rolagem <= 75) {

                // DEFESA
                defesaInimigoTurno = 3
                alert("O BOSS aumentou a defesa!")

            } else {

                // ATAQUE ESPECIAL
                let danoCritico = (danoInimigo * 2) - (defesa + defesaJogadorTurno)
                if (danoCritico < 0) danoCritico = 0

                vida -= danoCritico

                alert(" ATAQUE CRÍTICO! Você sofreu " + danoCritico + " de dano!")
            }
        }
    }

    if (vida <= 0) {
        alert(" Você foi derrotado pelo CHEFE... Fim de jogo.")
    } else if (vidaInimigo <= 0) {
        alert("VOCÊ , " + introducao + " , DERROTOU O BOSS! Sua vila está salva!")
    }
}

batalhaTres()