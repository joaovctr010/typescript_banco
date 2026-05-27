// const user = {
//     name: 'João',
//     age: 25, 
//     showName(){
//         console.log(this.name)
//     }
// }



class User{
    name: string = 'João'
    age: number = 25

    constructor(name: string, age: number){
        this.name = name
        this.age = age
    }

    showName = () => {
        console.log(`nome: ${this.name}`)
    }
    showAge = () => {
        console.log(`idade: ${this.age}`)
    }

}

// console.log(user.name)
// user.showName()

const user: User = new User('João', 25)
user.showName()
user.showAge()

const otherUser = new User('Ysadora', 22)
otherUser.showName()
otherUser.showAge()

