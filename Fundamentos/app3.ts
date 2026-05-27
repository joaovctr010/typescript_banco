const num: number = 15

if(num > 15){
    console.log('Num maior que 15')
}else if(num === 15) {
    console.log('num igual 15')
}else{
    console.log('num menor que 15')
}

const typeUser = {
    admin: 'Seja bem vindo admin',
    student: 'Você é um estudante',
    viewer: 'Você pode visualizar'
}

function validadeUser(user: string){
    console.log(typeUser[user as keyof typeof typeUser])
}

const usuario = 'admin'

validadeUser(usuario)
validadeUser('student')
validadeUser('viewer')