let alunos = []

function Adicionar(nome, nota) {
    alunos.push({
        nome: nome,
        nota: nota
    })
}

Adicionar('luis', 10)
Adicionar('Carlos', 4)
Adicionar('Beatriz', 8)
Adicionar('Roberto', 5)
Adicionar('Bruno', 5)
Adicionar('Michael', 7)

function filtrarAprovados(lista) {
    return lista.filter(aluno => aluno.nota >= 6)
}

const aprovados = filtrarAprovados(alunos)

console.log('\nLista dos alunos do ano 2025')
console.log(alunos)
console.log('\nLista dos aprovados de 2025')
console.log(aprovados)