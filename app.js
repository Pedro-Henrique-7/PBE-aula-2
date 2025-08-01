// Objetivo: Criar um sistema que realiza calculos de Médias escolares 
//           (Variaveis, Condicional, Funções)
// 01/08/2025 
// Autor : Pedro Henrique Oliveira da Silva
// Versão 1.0

// import biblioteca readline (Input Data)
var readline = require('readline')

// Criando um objeto de entrada e saida de dados no terminal
var entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// Solicitar entrada de dados

entradaDeDados.question('Digite o Nome do Aluno: ', function(nome){

    // Recebe o Argumento da function e guarda em uma variavel local
    let nomeAluno = String(nome).toUpperCase()
    
    //Entrada de dados nota1 
    entradaDeDados.question('Digite a Nota 1: ', function(valor1){
        let nota1 = valor1

        //Entrada de dados nota2
        entradaDeDados.question('Digite a Nota 2: ', function(valor2){
            let nota2 = valor2
            
            // Entrada de Dados nota3
            entradaDeDados.question('Digite a Nota 3: ', function(valor3){
                let nota3 = valor3
                
                // entrada de dados nota4
                entradaDeDados.question('Digite a Nota 4: ', function(valor4){
                    let nota4 = valor4

                    if(nomeAluno == '' || nota1 == '' || nota2 == '' || nota3 == '' || nota4 == ''){
                        console.log('ERRO: É OBRIGATORIO O PREENCHIMENTO DE TODAS AS INFORMAÇÕES')
                    }else if(!isNaN(nomeAluno)){
                        console.log("ERRO: SÓ PODE COLOCAR LETRAS NO NOME SEU BURRO")
                    }else if(isNaN(nota1)  || isNaN(nota2)  || isNaN(nota3)  || isNaN(nota4) ) {
                        console.log("ERRO: TODOS OS CAMPOS DE NOTA DEVEM SER PREENCHIDOS COM NUMEROS.")    
                    }else if(Number(nota1) < 0 || Number(nota1) > 10 || Number(nota2) < 0 || Number(nota2) > 10 || Number(nota3) < 0 || Number(nota3) > 10 || Number(nota4) < 0 || Number(nota4) > 10){   
                        console.log("ERRO DADOS INVÁLIDOS. VOCÊ DEVE ENTRAR COM VALORES ENTRE 0 E 10.")
                        }else{
                            let media = (Number(nota1) + Number(nota2) + Number(nota3) + Number(nota4)) /4
                            let statusAluno
                            if(media >= 7 && media <= 10){
                                statusAluno = 'Aprovado'
                            }else if(media < 7 && media >= 5){
                                statusAluno="Exame"
                            }else if (media < 5 && media >= 0){
                                statusAluno = "Reprovado"
                            }
                            console.log (`O aluno(a)${nomeAluno} teve a média ${media.toFixed(1)} como sua média final e está ${statusAluno}`)
                        }
                })

            })
        })
    })
})