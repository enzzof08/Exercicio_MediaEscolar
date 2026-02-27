const validarDados = function(nt1, nt2, nt3, nt4, sexoA, sexoP){
    let nota1 = nt1
    let nota2 = nt2
    let nota3 = nt3
    let nota4 = nt4
    let sexoAluno = sexoA.toUpperCase()
    let sexoProfessor = sexoP.toUpperCase()

    if(isNaN(nota1) && isNaN(nota2) && isNaN(nota3) && isNaN(nota4)){
        return false

    }else if (nota1 < 0 || nota1 > 100 || nota2 < 0 || nota2 > 100 || nota3 < 0 || nota3 > 100 || nota4 < 0 || nota4 > 100){
        return false

    }else if(nota1 == '' || nota1 == '' || nota2 == '' || nota2 == '' || nota3 == '' || nota3 == '' || nota4 == '' || nota4 == ''){
        return false
    }else if (sexoAluno != 'MASCULINO' || sexoAluno != 'FEMININO' || sexoProfessor != 'MASCULINO' || sexoProfessor != 'FEMININO'){
        return false
    }
    else{
        return true
    }
}

const calcularMedia = function(nt1, nt2, nt3, nt4){
    let nota1 = Number(nt1)
    let nota2 = Number(nt2)
    let nota3 = Number(nt3)
    let nota4 = Number(nt4)

    let resultado
    resultado = (nota1 + nota2 + nota3 + nota4) / 4
    return resultado


}

const identificarStatus = function(media){
    let mediaNotas = media    

    if(mediaNotas > 70){
        mediaNotas = 'APROVADO'
        return mediaNotas
        
    }else if(mediaNotas < 50){
        mediaNotas = 'REPROVADO'
        return mediaNotas
        
    }else if(mediaNotas >= 50 && mediaNotas <= 69){
        mediaNotas = 'EXAME'
        return mediaNotas
        
    }
      
}

const calcularResultadoExame = function(media, ntExame){
    let mediaNotas = Number(media)
    let notaExame = Number(ntExame)
    let resultado = (mediaNotas + notaExame)/2
    console.log(resultado)
    if(resultado > 60){
        return true
    }else{
        return false
    }
    
}
const validarGeneroAluno = function(sexo){
    let sexoAluno  
    let sexoAlunoReal

    if (sexoAluno === 'MASCULINO'){
        sexoAlunoReal = 'Aluno'
    }else{
        sexoAlunoReal = 'Aluna'
    }

}
const validarGeneroProfessor = function(sexo){
    let sexoProfessor
    let sexoProfessorReal

    if (sexoProfessor === 'MASCULINO'){
        sexoProfessorReal = 'Professor'
    }else{
        sexoProfessorReal = 'Professora'
    }




}

module.exports = {
    validarDados,
    calcularMedia, 
    identificarStatus,
    calcularMedia,
    calcularResultadoExame,
    validarGeneroAluno,
    validarGeneroProfessor
}
