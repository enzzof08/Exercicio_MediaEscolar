const readline = require('readline')
const entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})



entradaDeDados.question('Digite o nome do(a) aluno(a): ', function (nomeA) {
    let nomeAluno = nomeA

    entradaDeDados.question('Digite o sexo do(a) aluno(a): ', function(sexoA){
        let sexoAluno = sexoA

        entradaDeDados.question('Digite o nome do(a) professor(a): ', function(nomeP){
            let nomeProfessor = nomeP

            entradaDeDados.question('Digite o sexo do(a) professor(a): ', function(sexoP){
                let sexoProfessor  = sexoP

                entradaDeDados.question('Digite o curso: ', function(curso){
                    let cursoFeito = curso

                    entradaDeDados.question('Digite a disciplina: ', function(disciplina){
                        let disciplinaFeita = disciplina

                        entradaDeDados.question('Digite a nota 1 (0 á 100): ', function(nt1){
                            let nota1 = nt1

                            entradaDeDados.question('Digite a nota 2 (0 á 100): ', function(nt2){

                                let nota2 = nt2

                                entradaDeDados.question('Digite a nota 3 (0 á 100): ', function(nt3){

                                    let nota3 = nt3

                                    entradaDeDados.question('Digite a nota 4 (0 á 100): ', function(nt4){

                                        let nota4 = nt4
    
                                        let calculos = require('./model/calculo')

                                        let validacao = calculos.validarDados(nota1, nota2, nota3, nota4, sexoAluno, sexoProfessor)

                                        if(validacao){
                                            let media = calculos.calcularMedia(nota1, nota2, nota3, nota4)
                                            let sexoAlunoReal = calculos.validarGeneroAluno(sexoAluno)
                                            let sexoProfessorReal = calculos.validarGeneroProfessor(sexoProfessor)

                                            
                                            let classificacao = calculos.identificarStatus(media)
                                            
                                            if(classificacao === 'EXAME'){
                                                console.log('Você está de EXAME')
                                                entradaDeDados.question('Digite a nota do exame: ', function(ntExame){
                                                    let notaExame = ntExame
                                                    let resultadoExame = calculos.calcularResultadoExame(media, notaExame)
                                                    if(resultadoExame > 60){
                                                        console.log('\nO(A) ' + sexoAlunoReal + ': ' + nomeAluno + ' foi APROVADO(A) na disciplina: ' + disciplinaFeita + '\n'
                                                            + 'Curso: ' + cursoFeito + '\n'
                                                            + sexoProfessorReal + ': ' + nomeProfessor +'\n'
                                                            +'Notas do aluno: ' + nota1 + ', ' + nota2 + ', ' + nota3 +  ', ' + nota4 + ', ' + notaExame + '\n'
                                                            +'Média Final: ' + media + '\n'
                                                            +'Média Final do Exame: ' + resultadoExame
                                                            
                                                        )
                                                    }else{
                                                        console.log('\nO(A) ' + sexoAlunoReal + ': '+ nomeAluno + ' foi REPROVADO(A) na disciplina: ' + disciplinaFeita + '\n'
                                                            + 'Curso: ' + cursoFeito + '\n'
                                                            + sexoProfessorReal + ': ' + nomeProfessor +'\n'
                                                            +'Notas do aluno: ' + nota1 + ', ' + nota2 + ', ' + nota3 +  ', ' + nota4 + ', ' + notaExame + '\n'
                                                            +'Média Final: ' + media + '\n'
                                                            +'Média Final do Exame: ' + resultadoExame
                                                            
                                                        )
                                                    }
                                                })

                                            }else{
                                                console.log('\nO(A) ' + sexoAlunoReal + ': ' + nomeAluno +' foi '+ classificacao + '(A) na disciplina: ' + disciplinaFeita + '\n'
                                                    + 'Curso: ' + cursoFeito + '\n'
                                                    + sexoProfessorReal + ': ' + nomeProfessor +'\n'
                                                    +'Notas do aluno: ' + nota1 + ', ' + nota2 + ', ' + nota3 +  ', ' + nota4 + '\n'
                                                    +'Média Final: ' + media 
                                                    
                                                )
                                            }

                                        }else{
                                            console.log ('ERRO: Dados não digitados corretamente')
                                            entradaDeDados.close()
                                        }


                                    })

                                })
                            })
                        })
                    })
                })
            })
        })
    })
})

