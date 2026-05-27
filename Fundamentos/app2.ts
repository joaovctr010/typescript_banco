interface Pessoa {
    nome: string,
    idade: number,
    profissao?: string
}

const pessoa: Pessoa = {
    nome: 'João',
    idade: 25
}

const outraPessoa: Pessoa = {
    nome: 'Kianey',
    idade: 34,
    profissao: 'Tecnico'
}

const arreyPessoa: Array<Pessoa> = [
    pessoa,
    outraPessoa
]

const arrayNum: number[] = [
    1 ,2 ,3
]

const arrayString: Array<string> = [
    '1', '2', '3'
]